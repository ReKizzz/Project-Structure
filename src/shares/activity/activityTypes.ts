export interface ActivityChange {
    field: string;
    label: string;
    old: unknown;
    new: unknown;
}

export interface ActivityEvent {
    event_uuid: string;
    occurred_at: string;
    actor: {
        type: string;
        user_id: string | null;
        name: string | null;
    };
    outcome: string;
    action: {
        code: string;
        label: string;
    };
    entity: {
        type: string;
        id: string;
        label: string | null;
    };
    changes: ActivityChange[];
    created_at: string | null;
    updated_at: string | null;
}

export interface ActivityPage {
    data: ActivityEvent[];
    per_page: number;
    next_cursor: string | null;
    prev_cursor: string | null;
    [key: string]: unknown;
}
