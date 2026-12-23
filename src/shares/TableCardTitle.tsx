import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";

export const TableCardTitle = ({ title, actionLabel, actionPath }: { title: string; actionLabel?: string | null; actionPath?: string }) => {
    const navigate = useNavigate();

    return (
        <div className="table-card-title">
            <span>{title}</span>
            {actionLabel && actionPath && (
                <Button
                    label={actionLabel}
                    icon="pi pi-plus"
                    className="create-button table-create-button"
                    onClick={() => navigate(actionPath)}
                />
            )}
        </div>
    );
};
