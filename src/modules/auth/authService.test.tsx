import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { keys } from "../../constants/config";
import { endpoints } from "../../constants/endpoints";
import { getRequest, postRequest } from "../../helpers/api";
import { getData, setData } from "../../helpers/localstorage";
import { DefaultLayout } from "../../layouts/default";
import shareReducer from "../../shares/shareSlice";
import profileReducer from "../profile/profileSlice";
import { useAppSelector } from "../../shares/storeHooks";
import { queryClient } from "../../helpers/queryClient";
import { Login } from "./entry/Login";
import { authService } from "./authService";

jest.mock("../../helpers/api", () => ({
  getRequest: jest.fn(),
  postRequest: jest.fn(),
}));
jest.mock("../../layouts/default/components/AppToolbar", () => ({ AppToolbar: () => null }));
jest.mock("../../layouts/default/components/AppSidebar", () => ({ AppSidebar: () => null }));
jest.mock("../../shares/Notification", () => ({ Notification: () => null }));

const cachedProfile = { id: "owner-1", fullname: "Demo Owner", email: "owner@example.test" };
const ownership = { ...cachedProfile, registration_no: "DEMO-REG" };
const accessToken = "test-access-token";

function createStore() {
  return configureStore({ reducer: { profile: profileReducer, share: shareReducer } });
}

beforeEach(() => {
  jest.clearAllMocks();
  queryClient.clear();
  localStorage.clear();
});

test("saves the ownership from login as a JSON object and loads it in a new store", async () => {
  const store = createStore();
  jest.mocked(postRequest).mockResolvedValue({
    status: 200,
    data: { data: { accessToken, ownership }, message: "Signed in" },
  });

  const previousSession = ["portal", endpoints.bankAccounts, "table"];
  queryClient.setQueryData(previousSession, [{ id: "old-account" }]);
  await authService.login({ email: ownership.email, password: "demo-password" }, store.dispatch);

  expect(queryClient.getQueryData(previousSession)).toBeUndefined();
  expect(getData(keys.API_TOKEN)).toBe(accessToken);
  expect(JSON.parse(localStorage.getItem(keys.USER) ?? "null")).toEqual(cachedProfile);
  expect(store.getState().profile.profile).toEqual(ownership);
  expect(createStore().getState().profile.profile).toEqual(cachedProfile);
});

test("does not save a partial session when a successful response lacks the owner", async () => {
  const store = createStore();
  jest.mocked(postRequest).mockResolvedValue({ status: 200, data: { data: { accessToken } } });

  await expect(authService.login({ email: ownership.email, password: "demo-password" }, store.dispatch)).resolves.toBeUndefined();

  expect(localStorage.getItem(keys.USER)).toBeNull();
  expect(localStorage.getItem(keys.API_TOKEN)).toBeNull();
  expect(store.getState().share.notification.summary).toBe("Sign-in failed");
});

test("loads a legacy profile that was encoded twice", () => {
  setData(keys.USER, JSON.stringify(cachedProfile));

  expect(createStore().getState().profile.profile).toEqual(cachedProfile);
});

test.each(["undefined", "[object Object]", '"undefined"'])("ignores a malformed profile cache of %s", value => {
  localStorage.setItem(keys.USER, value);

  expect(createStore().getState().profile.profile).toBeNull();
});

test("renders a reloaded dashboard and restores its malformed cache using the existing token", async () => {
  setData(keys.API_TOKEN, accessToken);
  localStorage.setItem(keys.USER, "undefined");
  jest.mocked(getRequest).mockResolvedValue({ status: 200, data: { ownership } });

  function Dashboard() {
    const profile = useAppSelector(state => state.profile.profile);
    return <h1>{profile ? `Welcome, ${profile.fullname}` : "Dashboard"}</h1>;
  }

  render(
    <Provider store={createStore()}>
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </Provider>,
  );

  expect(screen.getByRole("heading", { name: "Dashboard" })).toBeInTheDocument();
  expect(await screen.findByRole("heading", { name: "Welcome, Demo Owner" })).toBeInTheDocument();
  expect(getRequest).toHaveBeenCalledTimes(1);
  expect(getRequest).toHaveBeenCalledWith(endpoints.me);
  expect(getData(keys.USER)).toEqual(cachedProfile);
  expect(getData(keys.API_TOKEN)).toBe(accessToken);
});

test("discards a profile response if the session token changed while it was loading", async () => {
  const store = createStore();
  setData(keys.API_TOKEN, accessToken);
  jest.mocked(getRequest).mockResolvedValue({ status: 200, data: { ownership } });

  const pending = authService.restoreProfile(accessToken, store.dispatch);
  setData(keys.API_TOKEN, "different-token");
  await pending;

  expect(getData(keys.USER)).toBeNull();
  expect(store.getState().profile.profile).toBeNull();
});

test("blocks invalid login and shows server field errors after a valid submission", async () => {
  jest.mocked(postRequest).mockResolvedValue({
    status: 422,
    data: { errors: { email: ["The provided credentials are invalid."] } },
  });
  render(
    <Provider store={createStore()}>
      <MemoryRouter><Login /></MemoryRouter>
    </Provider>,
  );

  const submit = screen.getByRole("button", { name: "Sign In" });
  fireEvent.click(submit);
  expect(screen.getAllByRole("alert")).toHaveLength(2);
  expect(postRequest).not.toHaveBeenCalled();

  const password = "a password with a trailing space ";
  fireEvent.change(screen.getByPlaceholderText("Enter email address"), { target: { value: ownership.email } });
  expect(screen.getAllByRole("alert")).toHaveLength(1);
  fireEvent.change(screen.getByPlaceholderText("Enter password"), { target: { value: password } });
  fireEvent.click(submit);

  expect(await screen.findByRole("alert")).toHaveTextContent("The provided credentials are invalid.");
  expect(postRequest).toHaveBeenCalledWith(endpoints.login, { email: ownership.email, password });
});
