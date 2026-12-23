import { PrimeReactProvider } from "primereact/api";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { paths } from "./constants/paths";
import { getRequest } from "./helpers/api";
import { routers } from "./routers";
import { stores } from "./stores";

jest.mock("./layouts/default", () => ({
  DefaultLayout: () => {
    const { Outlet } =
      jest.requireActual<typeof import("react-router-dom")>("react-router-dom");
    return <Outlet />;
  },
}));

jest.mock("./helpers/api", () => ({
  getRequest: jest.fn(),
}));

const mockedGetRequest = getRequest as jest.MockedFunction<typeof getRequest>;

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

beforeEach(() => {
  jest.clearAllMocks();
  mockedGetRequest.mockResolvedValue({
    status: 200,
    data: [],
  } as Awaited<ReturnType<typeof getRequest>>);
});

const listRoutes = [
  paths.bankAccount,
  paths.bankType,
  paths.case,
  paths.caseCategory,
  paths.catalog,
  paths.cmsContent,
  paths.cmsCategory,
  paths.familyMember,
  paths.resident,
  paths.user,
  paths.billingTemplate,
  paths.billingItem,
  paths.promotionBanner,
  paths.residentBilling,
  paths.residentInvoice,
];

test.each(listRoutes)(
  "renders one breadcrumb and preserves navigation for %s",
  async (path) => {
    const testQueryClient = createTestQueryClient();
    const router = createMemoryRouter(routers.routes, {
      initialEntries: [path],
    });

    const { unmount } = render(
      <Provider store={stores}>
        <QueryClientProvider client={testQueryClient}>
          <PrimeReactProvider>
            <RouterProvider router={router} />
          </PrimeReactProvider>
        </QueryClientProvider>
      </Provider>,
    );

    const breadcrumbs = await screen.findAllByRole("navigation", {
      name: /breadcrumb/i,
    });
    expect(breadcrumbs).toHaveLength(1);

    const breadcrumb = breadcrumbs[0];
    const ancestor = breadcrumb.querySelector("a");
    expect(ancestor).not.toBeNull();

    const items = breadcrumb.querySelectorAll(
      ".breadcrumb-item, .p-breadcrumb-item",
    );
    expect(items.length).toBeGreaterThan(0);

    fireEvent.click(ancestor as HTMLAnchorElement);

    const expectedPath =
      path === paths.caseCategory || path === paths.case
        ? paths.case
        : paths.dashboard;

    await waitFor(() => {
      expect(router.state.location.pathname).toBe(expectedPath);
    });

    unmount();
    testQueryClient.clear();
    router.dispose();
  },
);
