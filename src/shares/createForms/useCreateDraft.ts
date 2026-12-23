import { useState } from "react";
import { keys } from "../../constants/config";
import { getData } from "../../helpers/localstorage";

export function useCreateDraft<T extends object>(form: string, initial: T) {
  const cached = getData<{ id?: string } | string>(keys.USER);
  let account: { id?: string } | null = null;
  try { account = typeof cached === "string" ? JSON.parse(cached) : cached; } catch { /* Legacy cache may be malformed. */ }
  const key = account?.id ? `portal:create-draft:${account.id}:${form}` : null;
  const [available, setAvailable] = useState(() => Boolean(key && getData(key)));
  const [message, setMessage] = useState("");
  const clear = () => { if (key) localStorage.removeItem(key); setAvailable(false); };
  return {
    available, message, clear,
    save: (value: T) => {
      if (!key) { setMessage("Your account is still loading. Please try saving your draft again shortly."); return; }
      try { localStorage.setItem(key, JSON.stringify(value)); setAvailable(true); setMessage("Draft saved on this device. Photos must be selected again after reload."); }
      catch { setMessage("Unable to save this draft. Device storage may be full or unavailable."); }
    },
    restore: (): T | null => {
      const value = key ? getData<Record<string, unknown>>(key) : null;
      if (!value || typeof value !== "object" || Array.isArray(value)) { setMessage("This draft cannot be restored."); return null; }
      const restored = { ...initial };
      for (const field of Object.keys(initial) as (keyof T & string)[]) {
        const entry = value[field];
        if (Array.isArray(initial[field]) && Array.isArray(entry) && entry.every(item => typeof item === "string")) (restored as Record<string, unknown>)[field] = entry;
        else if (typeof entry === "string" || typeof entry === "number" || entry === null) (restored as Record<string, unknown>)[field] = entry;
      }
      setMessage("Draft restored. Photos must be selected again.");
      return restored;
    },
  };
}
