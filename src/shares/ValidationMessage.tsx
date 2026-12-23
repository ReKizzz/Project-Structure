import { useContext } from "react";
import { Message } from "primereact/message";
import { FormValidationContext } from "./formValidation";
import { useAppSelector } from "./storeHooks";

interface ValidationMessageProps {
  field: string;
  includeChildren?: boolean;
}

export const ValidationMessage = ({
  field,
  includeChildren = false,
}: ValidationMessageProps) => {
  const serverErrors = useAppSelector((state) => state.share.errors);
  const clientErrors = useContext(FormValidationContext);
  const errors: Record<string, string[] | undefined> = {
    ...serverErrors,
    ...clientErrors,
  };

  const keys = includeChildren
    ? Object.keys(errors).filter(
        (key) => key === field || key.startsWith(`${field}.`),
      )
    : [field];

  const messages = keys
    .map((key) => ({ key, message: errors[key]?.[0] }))
    .filter((item): item is { key: string; message: string } =>
      Boolean(item.message),
    );

  if (messages.length === 0) return null;

  return (
    <div className="flex flex-column gap-1" role="alert">
      {messages.map(({ key, message }) => (
        <Message
          key={key}
          severity="error"
          text={message}
          className="error-message w-full justify-content-start p-0 border-none bg-transparent"
          pt={{
            text: { className: "text-sm" },
            icon: { className: "w-1rem h-1rem mr-1" },
          }}
        />
      ))}
    </div>
  );
};
