import { endpoints } from "../constants/endpoints";
import { queryClient } from "./queryClient";

const {
    projects, zones, buildings, floors, properties, residents, familyMembers,
    caseCategories, cases, bankTypes, bankAccounts, emergencyContactTypes, emergencyContacts,
    cms, cmsCategories, promotionBanners, billingItems, billingTemplates, ownershipSettings,
    catalogZones, catalogBuildings, catalogFloors, catalogProperties, bookingTimeSlots, bookings,
} = endpoints;

const dependents: Record<string, string[]> = {
    [projects]: [zones, buildings, floors, properties, cases, emergencyContacts, cms, cmsCategories, promotionBanners, billingItems],
    [zones]: [catalogZones, buildings, floors, properties, cases, emergencyContacts, billingItems],
    [buildings]: [catalogBuildings, floors, properties, cases, emergencyContacts, billingItems],
    [floors]: [catalogFloors, buildings, catalogBuildings, properties, emergencyContacts],
    [properties]: [catalogProperties, residents, emergencyContacts],
    [residents]: [familyMembers, billingTemplates],
    [caseCategories]: [cases],
    [bankTypes]: [bankAccounts],
    [emergencyContactTypes]: [emergencyContacts],
    [cmsCategories]: [cms],
    [billingItems]: [billingTemplates],
    [ownershipSettings]: [projects, zones, buildings, floors, properties, residents],
    [bookingTimeSlots]: [bookings],
    [bookings]: [bookingTimeSlots],
};

const mutableEndpoints = new Set([
    ...Object.keys(dependents), ...Object.values(dependents).flat(), endpoints.users,
]);

export function invalidatePortalQueries(path: string) {
    const endpoint = [...mutableEndpoints]
        .filter((item) => path === item || path.startsWith(`${item}/`))
        .sort((a, b) => b.length - a.length)[0];
    if (!endpoint) return;

    for (const affected of [endpoint, ...(dependents[endpoint] ?? [])]) {
        const filters = { queryKey: ["portal", affected] };
        void queryClient.cancelQueries(filters).then(() => queryClient.invalidateQueries(filters));
    }
}
