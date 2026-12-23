import { Image } from "primereact/image";
import { imageURL } from "../constants/endpoints";
import {
  emergencyIconClass,
  emergencyIconOptions,
  isIconPath,
} from "../constants/emergencyIcons";

export interface EmergencyIconPickerProps {
  value?: string | null;
  onChange: (value: string | null) => void;
  disabled?: boolean;
}

/** Show a saved icon name inside a round green chip, or an old uploaded image. */
export const EmergencyTypeIcon = ({
  value,
  size = 36,
}: {
  value?: string | null;
  size?: number;
}) => {
  if (!value) return <span className="text-500">—</span>;

  if (isIconPath(value)) {
    return (
      <Image
        src={`${imageURL}/${value}`}
        width={String(size)}
        height={String(size)}
        imageStyle={{ objectFit: "cover", borderRadius: "6px" }}
        preview
      />
    );
  }

  return (
    <span
      className="emergency-type-icon"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <i className={`pi ${emergencyIconClass(value)}`} />
    </span>
  );
};

/** Icon list for an emergency contact type. The user picks one icon. */
export const EmergencyIconPicker = ({
  value,
  onChange,
  disabled = false,
}: EmergencyIconPickerProps) => {
  const selected = value ?? "";
  const showsLegacyImage = Boolean(value && isIconPath(value));

  return (
    <div className={`emergency-icon-picker${disabled ? " is-disabled" : ""}`}>
      <div
        className="emergency-icon-picker__grid"
        role="radiogroup"
        aria-label="Emergency type icon"
      >
        {emergencyIconOptions.map((option) => {
          const checked = selected === option.value;

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={checked}
              className={`emergency-icon-option${checked ? " is-selected" : ""}`}
              disabled={disabled}
              onClick={() => onChange(option.value)}
            >
              <i className={`pi ${option.icon}`} aria-hidden="true" />
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>

      {showsLegacyImage && (
        <div className="emergency-icon-picker__current">
          <EmergencyTypeIcon value={value} />
          <span>The current image stays until you pick an icon.</span>
        </div>
      )}

      {value && (
        <button
          type="button"
          className="emergency-icon-picker__clear"
          disabled={disabled}
          onClick={() => onChange(null)}
        >
          Clear icon
        </button>
      )}
    </div>
  );
};
