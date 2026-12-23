import { Button } from "primereact/button";

interface FormMainActionProps {
  cancel: string;
  onCancel: () => void;
  submit: string;
  onSubmit: () => void;
  loading?: boolean;
}

export const FormMainAction = ({
  cancel,
  onCancel,
  submit,
  onSubmit,
  loading = false,
}: FormMainActionProps) => {
  return (
    <div className="col-12 mt-3">
      <div className="flex flex-row justify-content-end align-items-center gap-2">
        <Button
          type="button"
          label={cancel}
          severity="secondary"
          outlined
          size="small"
          disabled={loading}
          onClick={onCancel}
        />

        <Button
          type="button"
          className="create-button"
          label={submit}
          severity="danger"
          size="small"
          loading={loading}
          onClick={onSubmit}
        />
      </div>
    </div>
  );
};
