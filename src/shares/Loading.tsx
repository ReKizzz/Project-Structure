import { ProgressSpinner } from "primereact/progressspinner";

interface LoadingProps {
  loading: boolean;
}

export const Loading = ({ loading }: LoadingProps) => {
  if (!loading) return null;

  return (
    <div
      className="bg-loading flex align-items-center justify-content-center"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <ProgressSpinner
        style={{ width: "50px", height: "50px" }}
        strokeWidth="4"
        fill="transparent"
        animationDuration=".8s"
      />
    </div>
  );
};
