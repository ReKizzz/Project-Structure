/**
 * Build multipart FormData for create/update with file fields.
 * @param {object} payload
 * @param {object} fields - shape keys to include
 * @param {{
 *   spoofPut?: boolean,
 *   fileFields?: string[],
 *   keepStringPaths?: string[],
 * }} options
 * - fileFields: omit existing string paths (single file fields) unless replaced with File
 * - keepStringPaths: array fields (e.g. photos) that may mix string paths + File
 */
interface FormOptions {
    spoofPut?: boolean;
    fileFields?: string[];
    keepStringPaths?: string[];
}

export const formBuilder = (payload: Record<string, unknown>, fields: object, options: FormOptions = {}) => {
    const {
        spoofPut = false,
        fileFields = [],
        keepStringPaths = [],
    } = options;
    const formData = new FormData();
    const keys = Object.keys(fields || {});

    const formatScalar = (value: unknown) => {
        if (value instanceof Date) {
            const y = value.getFullYear();
            const m = String(value.getMonth() + 1).padStart(2, "0");
            const d = String(value.getDate()).padStart(2, "0");
            return `${y}-${m}-${d}`;
        }
        return value;
    };

    keys.forEach((key) => {
        const value = payload?.[key];

        if (value === undefined || value === null || value === "") {
            return;
        }

        const isFileField = fileFields.includes(key);
        const keepPaths = keepStringPaths.includes(key);

        // Existing stored path string on a single-file field — omit unless replaced
        if (isFileField && !keepPaths && typeof value === "string") {
            return;
        }

        if (Array.isArray(value)) {
            if (!value.length) {
                if (keepPaths) {
                    formData.append(key, "");
                }
                return;
            }

            value.forEach((item, index) => {
                if (item === undefined || item === null || item === "") return;

                if (item instanceof File || item instanceof Blob) {
                    formData.append(`${key}[${index}]`, item);
                    return;
                }

                if (typeof item === "string") {
                    if (keepPaths || !isFileField) {
                        formData.append(`${key}[${index}]`, item);
                    }
                    return;
                }
            });
            return;
        }

        if (value instanceof File || value instanceof Blob) {
            formData.append(key, value);
            return;
        }

        // Skip nested objects except Date
        if (typeof value === "object" && !(value instanceof Date)) {
            return;
        }

        formData.append(key, String(formatScalar(value)));
    });

    if (spoofPut) {
        formData.append("_method", "PUT");
    }

    return formData;
};

/** True when payload has at least one new File/Blob for the listed fields. */
export const hasNewFiles = (payload: Record<string, unknown>, fileFields: string[] = []) => {
    return fileFields.some((key) => {
        const value = payload?.[key];
        if (value instanceof File || value instanceof Blob) return true;
        if (Array.isArray(value)) {
            return value.some((item) => item instanceof File || item instanceof Blob);
        }
        return false;
    });
};
