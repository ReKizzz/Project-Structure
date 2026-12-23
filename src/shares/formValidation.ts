import { createContext, useCallback, useEffect, useRef, useState } from "react";
import type { ZodTypeAny } from "zod";
import { useAppDispatch } from "./storeHooks";
import { updateError, type FieldErrors } from "./shareSlice";

export const FormValidationContext = createContext<FieldErrors>({});

export function useFormValidation() {
    const dispatch = useAppDispatch();
    const [errors, setErrors] = useState<FieldErrors>({});

    useEffect(() => {
        dispatch(updateError(null));
    }, [dispatch]);

    const clearFields = useCallback((fields: string[]) => {
        setErrors((current) => {
            const keys = Object.keys(current);
            const changed = (key: string) => fields.some((field) => key === field || key.startsWith(`${field}.`));
            if (!keys.some(changed)) return current;
            return Object.fromEntries(keys.filter((key) => !changed(key)).map((key) => [key, current[key]]));
        });
    }, []);

    function validate(schema: ZodTypeAny, values: unknown) {
        dispatch(updateError(null));
        const result = schema.safeParse(values);
        const next: FieldErrors = {};
        if (!result.success) {
            for (const issue of result.error.issues) {
                const name = issue.path.join(".") || "_form";
                (next[name] ??= []).push(issue.message);
            }
        }
        setErrors(next);
        return result.success;
    }

    return { errors, validate, clearFields };
}

export function useValidatedForm<T extends object>(initial: T) {
    const validation = useFormValidation();
    const [values, setValues] = useState(initial);
    const previous = useRef(values);
    const { clearFields } = validation;

    useEffect(() => {
        const fields = Object.keys(values) as (keyof T & string)[];
        const old = previous.current;
        previous.current = values;
        const changed = fields.filter((field) => !Object.is(old[field], values[field]));
        if (changed.length) clearFields(changed);
    }, [values, clearFields]);

    return [values, setValues, validation] as const;
}
