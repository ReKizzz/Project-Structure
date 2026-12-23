import type { ReactNode } from "react";
import { Card } from "primereact/card";
import { BreadCrumb } from "../BreadCrumb";
import { hasPermission } from "../../helpers/permission";
import { ActivityPanel } from "../activity/ActivityPanel";
import "./CreateForm.css";

interface ActivityFormPageProps {
  title: ReactNode;
  entityTypes: readonly string[];
  entityId?: string;
  className?: string;
  children: ReactNode;
}

export const ActivityFormPage = ({
  title,
  entityTypes,
  entityId,
  className,
  children,
}: ActivityFormPageProps) => {
  const showActivity = hasPermission("AUDIT_EVENT_INDEX");
  const rootClassName = ["create-form-page", "grid", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClassName}>
      <div className="col-12">
        <BreadCrumb />
      </div>

      <div
        className={`col-12 create-form-layout${showActivity ? "" : " is-single-column"}`}
      >
        <div className="form-main-panel">
          <Card
            title={title}
            pt={{
              root: { className: "w-full" },
            }}
          >
            {children}
          </Card>
        </div>

        {showActivity && (
          <ActivityPanel entityTypes={[...entityTypes]} entityId={entityId} />
        )}
      </div>
    </div>
  );
};
