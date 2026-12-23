import { keys } from "../constants/config";
import { getData } from "./localstorage";

export function getPermissions(): string[] {
    const permissions = getData<string[]>(keys.PERMISSION);
    return Array.isArray(permissions) ? permissions : [];
}

export function getRoles(): string[] {
    const roles = getData<string[]>(keys.ROLE);
    return Array.isArray(roles) ? roles : [];
}

export function hasPermission(permission: string): boolean {
    return getPermissions().includes(permission);
}

export function hasRole(role: string): boolean {
    return getRoles().includes(role);
}
