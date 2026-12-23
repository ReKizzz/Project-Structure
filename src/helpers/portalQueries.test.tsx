import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import http from "../constants/axios";
import { endpoints } from "../constants/endpoints";
import { putRequest } from "./api";
import { clearPortalQueries, queryClient } from "./queryClient";
import { getLookup, getLookupOptions, usePortalRecords, usePortalTable } from "./portalQueries";

jest.mock("../constants/axios", () => ({
    __esModule: true,
    default: { get: jest.fn(), put: jest.fn() },
}));

const get = jest.mocked(http.get);
const put = jest.mocked(http.put);

beforeEach(() => {
    queryClient.clear();
    jest.resetAllMocks();
});

afterEach(() => queryClient.clear());

function Table({ endpoint = endpoints.properties, page = 1, search = "" }) {
    const { rows, loading, failed, refresh } = usePortalTable(endpoint, { page, per_page: 10, search });
    return <>
        {loading && <span>Loading</span>}
        {failed && <span>Unable to load records.</span>}
        {rows.map((row) => <span key={row.id}>{row.name}</span>)}
        <button onClick={() => void refresh()}>Refresh</button>
    </>;
}

function portalTable(props: Parameters<typeof Table>[0]) {
    return <QueryClientProvider client={queryClient}><Table {...props} /></QueryClientProvider>;
}

function listResponse(name: string) {
    return { status: 200, data: { data: { data: [{ id: "record", name }], meta: { total: 1 } } } };
}

test("reuses fresh pages and fetches each search separately", async () => {
    get.mockResolvedValueOnce(listResponse("Page one"))
        .mockResolvedValueOnce(listResponse("Page two"))
        .mockResolvedValueOnce(listResponse("Filtered"));
    const view = render(portalTable({}));
    expect(await screen.findByText("Page one")).toBeInTheDocument();

    view.rerender(portalTable({ page: 2 }));
    expect(await screen.findByText("Page two")).toBeInTheDocument();

    view.rerender(portalTable({}));
    expect(await screen.findByText("Page one")).toBeInTheDocument();
    expect(get).toHaveBeenCalledTimes(2);

    view.rerender(portalTable({ search: "East & West" }));
    expect(await screen.findByText("Filtered")).toBeInTheDocument();
    expect(get.mock.calls[2][0]).toContain("search=East+%26+West");
});

test("a superseded page request is aborted", async () => {
    get.mockImplementationOnce(() => new Promise(() => {}))
        .mockResolvedValueOnce(listResponse("Page two"));
    const view = render(portalTable({}));
    await waitFor(() => expect(get).toHaveBeenCalledTimes(1));
    const signal = get.mock.calls[0][1]?.signal;

    view.rerender(portalTable({ page: 2 }));
    expect(await screen.findByText("Page two")).toBeInTheDocument();
    expect(signal?.aborted).toBe(true);
});

test("refresh retries a failed request and a successful write updates the list", async () => {
    get.mockRejectedValueOnce(new Error("Temporary failure"))
        .mockResolvedValueOnce(listResponse("Before saving"))
        .mockResolvedValueOnce(listResponse("After saving"));
    put.mockResolvedValue({ status: 200, data: { data: { id: "record" } } });

    render(portalTable({}));
    expect(await screen.findByText("Unable to load records.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Refresh" }));
    expect(await screen.findByText("Before saving")).toBeInTheDocument();

    await putRequest(`${endpoints.properties}/record`, { name: "After saving" });
    expect(await screen.findByText("After saving")).toBeInTheDocument();
});

test("dropdown pages are cached by parent and session cleanup removes them", async () => {
    get.mockResolvedValueOnce(listResponse("Parent one"))
        .mockResolvedValueOnce(listResponse("Parent two"))
        .mockResolvedValueOnce(listResponse("New session"));

    const parentOne = { filter: "housing_projects_id", value: "one" };
    const parentTwo = { filter: "housing_projects_id", value: "two" };
    await getLookup(endpoints.zones, parentOne);
    await getLookup(endpoints.zones, parentTwo);
    await expect(getLookup(endpoints.zones, parentOne)).resolves.toMatchObject({
        data: { data: [{ name: "Parent one" }] },
    });
    expect(get).toHaveBeenCalledTimes(2);

    clearPortalQueries();
    await expect(getLookup(endpoints.zones, parentOne)).resolves.toMatchObject({
        data: { data: [{ name: "New session" }] },
    });
});

test("a dropdown caches the combined results when it loads all pages", async () => {
    get.mockResolvedValueOnce({ status: 200, data: { data: { data: [{ id: "1", name: "First" }], last_page: 2 } } })
        .mockResolvedValueOnce({ status: 200, data: { data: { data: [{ id: "2", name: "Second" }], last_page: 2 } } });

    const result = await getLookupOptions(endpoints.residents);
    expect(result).toEqual({ options: [{ value: "1", label: "First" }, { value: "2", label: "Second" }], error: false });
    await expect(getLookupOptions(endpoints.residents)).resolves.toEqual(result);
    expect(get).toHaveBeenCalledTimes(2);
});

test("full dropdown records keep their parent fields across pages and separate query filters", async () => {
    function Choices({ filtered }: { filtered: boolean }) {
        const { data } = usePortalRecords(endpoints.residents, filtered ? { case_options: 1 } : {});
        return <>{data?.map(row => <span key={row.id}>{row.property?.unit_number ?? row.name}</span>)}</>;
    }
    get.mockResolvedValueOnce({ status: 200, data: { data: { data: [{ id: "1", property: { unit_number: 101 } }], meta: { last_page: 2 } } } })
        .mockResolvedValueOnce({ status: 200, data: { data: { data: [{ id: "2", property: { unit_number: 102 } }], meta: { last_page: 2 } } } })
        .mockResolvedValueOnce(listResponse("All residents"));
    const view = render(<QueryClientProvider client={queryClient}><Choices filtered /></QueryClientProvider>);
    expect(await screen.findByText("102")).toBeInTheDocument();
    expect(screen.getByText("101")).toBeInTheDocument();
    expect(get.mock.calls[1][0]).toContain("case_options=1");
    expect(get.mock.calls[1][0]).toContain("page=2");

    view.rerender(<QueryClientProvider client={queryClient}><Choices filtered={false} /></QueryClientProvider>);
    expect(await screen.findByText("All residents")).toBeInTheDocument();
    expect(get.mock.calls[2][0]).not.toContain("case_options");
});
