import type { PageParams } from "./api";
import type { ApiResponse } from "./handler";

export interface OptionRecord {
    id: string;
    fullname?: string | null;
    name?: string | null;
    title?: string | null;
    label?: string | null;
}

export type LookupPage<T extends OptionRecord = OptionRecord> = T[] | {
    data: T[];
    last_page?: number;
    meta?: { last_page?: number };
};

export interface LookupOption {
    label: string;
    value: string;
}

export const optionLabel = (record?: OptionRecord | null) =>
    record?.fullname || record?.name || record?.title || record?.label || record?.id;

export const locationLabel = (row: OptionRecord & {
    project_code?: string;
    zone_code?: string;
    building_code?: string;
    floor_code?: string;
    resident_no?: string;
    floor_number?: number;
}) => {
    const code = row.project_code || row.zone_code || row.building_code || row.floor_code || row.resident_no;
    const name = row.name || row.fullname || row.title || row.floor_number;
    return [code, name].filter(value => value != null && value !== "").join(" / ") || row.id;
};

export const listRecords = async <T extends OptionRecord>(
    getPage: (params: PageParams) => Promise<ApiResponse<LookupPage<T>>>,
) => {
    const rows: T[] = [];
    let page = 1;
    let lastPage = 1;

    do {
        const response = await getPage({ page, per_page: 100 });
        if (response.status !== 200) {
            return { rows, error: true };
        }

        const data = response.data;
        const records = Array.isArray(data) ? data : data?.data ?? [];
        rows.push(...records);
        lastPage = Array.isArray(data) ? 1 : Number(data?.meta?.last_page ?? data?.last_page ?? 1);
        page += 1;
    } while (page <= lastPage);

    return { rows, error: false };
};

export const listOptions = async (
    getPage: (params: PageParams) => Promise<ApiResponse<LookupPage>>,
) => {
    const { rows, error } = await listRecords(getPage);
    const options: LookupOption[] = rows.map(row => ({ label: optionLabel(row) ?? row.id, value: row.id }));
    return { options, error };
};

export interface NamedOption {
    name?: string;
    label?: string;
    value: string;
}

export interface LocationOption {
    name: string;
    pcode: string;
}

export interface LookupRow {
    id: string;
    name: string;
    title?: string;
    code?: string;
    setting_name?: string;
    project_prefix?: string;
    housing_projects_id?: string;
    project_code?: string;
    building_code?: string;
    floor_code?: string;
    floor_number?: number;
    unit_number?: string;
}

export type LookupPageBody = LookupRow[] | { data: LookupRow[] };
