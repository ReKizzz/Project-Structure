export const setData = <T>(key: string, value: T): T => {
    const data = JSON.stringify(value);
    if (data === undefined) {
        localStorage.removeItem(key);
    } else {
        localStorage.setItem(key, data);
    }
    return value;
};

export const getData = <T>(key: string): T | null => {
    try {
        const data = localStorage.getItem(key);
        return data === null ? null : JSON.parse(data);
    } catch {
        return null;
    }
};

export const removeAllData = () => {
    localStorage.clear();
    return null;
};

export const removeData = (key: string) => {
    localStorage.removeItem(key);
    return null;
};
