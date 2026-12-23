import type { ReactNode } from "react";
import "./Detail.css";

export function DetailFact({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <div className="detail-fact">
      <dt className="detail-label">{label}</dt>
      <dd className="detail-value">{children === "" || children == null ? "—" : children}</dd>
    </div>
  );
}
