/** Icons the user can pick for an emergency contact type. Values are saved as icon names. */
export const emergencyIconOptions = [
  { value: "shield", label: "Police", icon: "pi-shield" },
  { value: "bolt", label: "Fire", icon: "pi-bolt" },
  { value: "heart", label: "Medical", icon: "pi-heart-fill" },
  { value: "cross", label: "Hospital", icon: "pi-plus-circle" },
  { value: "lock", label: "Security", icon: "pi-lock" },
  { value: "car", label: "Ambulance", icon: "pi-car" },
  { value: "truck", label: "Rescue", icon: "pi-truck" },
  { value: "phone", label: "Hotline", icon: "pi-phone" },
  { value: "building", label: "Estate Office", icon: "pi-building" },
  { value: "users", label: "Community", icon: "pi-users" },
] as const;

/** Old records saved these names before the icon list existed. */
const legacyIconClasses: Record<string, string> = {
  flame: "pi-bolt",
  heart: "pi-heart-fill",
};

/** Return the PrimeIcons class for an icon name. Unknown names use the shield. */
export const emergencyIconClass = (value?: string | null): string => {
  if (!value) return "pi-shield";
  const option = emergencyIconOptions.find((item) => item.value === value);
  if (option) return option.icon;
  return legacyIconClasses[value] ?? "pi-shield";
};

/** True when the value is an uploaded file path, not an icon name. */
export const isIconPath = (value?: string | null): boolean =>
  Boolean(value && (value.includes("/") || value.includes(".")));
