import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import profileReducer, { update } from "../../profile/profileSlice";
import { DashboardList } from "./DashboardList";

function renderDashboard(
  profile: Record<string, string> | null = { fullname: "Sarah Jenkins" },
) {
  const store = configureStore({ reducer: { profile: profileReducer } });
  store.dispatch(update(profile));
  return render(
    <Provider store={store}>
      <DashboardList />
    </Provider>,
  );
}

test("renders the executive dashboard metrics and all portfolio chart points", () => {
  renderDashboard();

  expect(
    screen.getByRole("heading", {
      name: "Portfolio Operations & Financial Pulse",
    }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(
      "Welcome back, Sarah Jenkins. Monitor your properties, residents, and daily operations.",
    ),
  ).toBeInTheDocument();
  expect(screen.getByText("1,240")).toBeInTheDocument();
  expect(screen.getByText("MMK 482,950")).toBeInTheDocument();
  expect(screen.getByText("Grand Horizon")).toBeInTheDocument();
  expect(screen.getByText("Serenity Bay")).toBeInTheDocument();
  expect(screen.getByText("Emerald Heights")).toBeInTheDocument();
  expect(screen.getByText("Skyline Residences")).toBeInTheDocument();
});

test("renders a safe welcome message when the profile is unavailable", () => {
  renderDashboard(null);

  expect(
    screen.getByText(
      "Welcome back to your ownership portfolio. Monitor your properties, residents, and daily operations.",
    ),
  ).toBeInTheDocument();
});
