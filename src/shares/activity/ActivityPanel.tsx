import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar } from "primereact/calendar";
import { OverlayPanel } from "primereact/overlaypanel";
import { Checkbox } from "primereact/checkbox";
import { hasPermission } from "../../helpers/permission";
import { Can } from "../Can";
import { useActivityFeed } from "./useActivityFeed";
import type { ActivityEvent } from "./activityTypes";
import "./ActivityPanel.css";

const ACTIVITY_PERMISSION = "AUDIT_EVENT_INDEX";

function relativeTime(value: string): string {
  const occurred = new Date(value).getTime();
  if (Number.isNaN(occurred)) return "";
  const minutes = Math.max(0, Math.floor((Date.now() - occurred) / 60_000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours} hour${hours === 1 ? "" : "s"} ago`;
}

function activitySummary(event: ActivityEvent): string {
  if (event.changes.length > 0) {
    return event.changes
      .slice(0, 2)
      .map(
        (change) =>
          `${change.label}: ${String(change.old ?? "—")} → ${String(change.new ?? "—")}`,
      )
      .join(" · ");
  }

  return event.entity.label ?? `${event.entity.type} ${event.entity.id}`;
}

function toDay(value: Date): string {
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${value.getFullYear()}-${month}-${day}`;
}

function dayLabel(value: Date): string {
  return value.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });
}

function ActivityFeed({
  entityTypes,
  entityId,
  title,
}: {
  entityTypes: string[];
  entityId?: string;
  title: string;
}) {
  const canViewAll = hasPermission("AUDIT_EVENT_ALL_INDEX");
  const [showAll, setShowAll] = useState(false);
  const [date, setDate] = useState<Date | null>(null);
  const datePanel = useRef<OverlayPanel>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  const sentinel = useRef<HTMLLIElement | null>(null);

  const now = useMemo(() => new Date(), []);
  const overlayAppendTarget =
    typeof document !== "undefined" ? document.body : "self";

  const {
    events,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useActivityFeed({
    entityTypes,
    entityId,
    date: date ? toDay(date) : undefined,
    all: showAll,
  });

  useEffect(() => {
    const node = sentinel.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) {
          void fetchNextPage();
        }
      },
      { root: listRef.current, rootMargin: "120px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, events.length]);

  return (
    <aside className="activity-panel" aria-label={`${title} on this page`}>
      <div className="activity-head">
        <h2>
          <i className="pi pi-chart-line" aria-hidden="true" />
          {title}
        </h2>
        <div
          className="activity-filter"
          role="group"
          aria-label="Activity date filter"
        >
          <button
            type="button"
            className={`activity-filter-item${date ? "" : " is-active"}`}
            aria-pressed={!date}
            onClick={() => setDate(null)}
          >
            Last 24h
          </button>
          <button
            type="button"
            className={`activity-filter-item activity-date-button${date ? " is-active" : ""}`}
            aria-pressed={Boolean(date)}
            aria-label="Filter activity by date"
            onClick={(event) => datePanel.current?.toggle(event)}
          >
            <i className="pi pi-calendar" aria-hidden="true" />
            {dayLabel(date ?? now)}
          </button>
        </div>
      </div>

      <OverlayPanel
        ref={datePanel}
        className="activity-date-overlay"
        dismissable
        appendTo={overlayAppendTarget}
      >
        <Calendar
          value={date}
          onChange={(event) => {
            const next = event.value instanceof Date ? event.value : null;
            setDate(next);
            datePanel.current?.hide();
          }}
          maxDate={now}
          inline
        />
      </OverlayPanel>

      {canViewAll && (
        <div className="activity-scope flex align-items-center gap-2">
          <Checkbox
            inputId="activity-all-ownerships"
            checked={showAll}
            onChange={(event) => setShowAll(Boolean(event.checked))}
          />
          <label htmlFor="activity-all-ownerships">All ownerships</label>
        </div>
      )}

      {isLoading ? (
        <p className="activity-help">Loading activities…</p>
      ) : isError ? (
        <p className="activity-help">Unable to load activities.</p>
      ) : events.length === 0 ? (
        <p className="activity-help">
          {date
            ? "No activity on this date."
            : "No activity in the last 24 hours."}
        </p>
      ) : (
        <ol ref={listRef}>
          {events.map((event) => (
            <li key={event.event_uuid}>
              <strong>
                {event.action.label} · {event.entity.label ?? event.entity.type}
              </strong>
              <p>{activitySummary(event)}</p>
              <small>
                {relativeTime(event.occurred_at)} ·{" "}
                {event.actor.name ?? "System"}
              </small>
            </li>
          ))}
          <li ref={sentinel} className="activity-sentinel" aria-hidden="true">
            {isFetchingNextPage
              ? "Loading more…"
              : hasNextPage
                ? ""
                : "No more activity"}
          </li>
        </ol>
      )}
    </aside>
  );
}

export const ActivityPanel = ({
  entityTypes,
  entityId,
  permission = ACTIVITY_PERMISSION,
  title = "Activities",
}: {
  entityTypes: string[];
  entityId?: string;
  permission?: string;
  title?: string;
}) => {
  if (!hasPermission(permission)) return null;

  return (
    <Can permission={permission}>
      <ActivityFeed
        entityTypes={entityTypes}
        entityId={entityId}
        title={title}
      />
    </Can>
  );
};
