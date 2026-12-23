/**
 * Place labels matching portal-bk naming (API RelationLabel fields).
 * Uses housing_project_name / housing_zone_name / building_name / building_floor_name.
 */

export interface PlaceRecord {
    id?: string;
    name?: string;
    project_code?: string;
    zone_code?: string;
    building_code?: string;
    floor_number?: string | number;
    unit_number?: string | number;
    housing_projects_id?: string;
    housing_zone_id?: string;
    building_id?: string;
    building_floor_id?: string;
    housing_project_name?: string;
    housing_zone_name?: string;
    building_name?: string;
    building_floor_name?: string;
    housing_project?: { name?: string };
    housing_zone?: { name?: string };
    building?: { name?: string; building_code?: string };
}

interface PlaceSegment { label: string; to: string | null }

const isSegment = (value: PlaceSegment | null): value is PlaceSegment => value !== null;

const text = (value: unknown) => {
    if (value == null || value === "") return "";
    return String(value).trim();
};

const join = (...parts: unknown[]) => parts.map(text).filter(Boolean).join(" / ") || "—";

export const placeLabel = {
    project: (item?: PlaceRecord | null) => text(item?.name) || text(item?.project_code) || "—",

    zone: (item?: PlaceRecord | null) => {
        const project = text(item?.housing_project_name) || text(item?.housing_project?.name);
        const zone = text(item?.name) || text(item?.zone_code);
        return join(project, zone);
    },

    building: (item?: PlaceRecord | null) => {
        const project = text(item?.housing_project_name) || text(item?.housing_project?.name);
        const zone = text(item?.housing_zone_name) || text(item?.housing_zone?.name);
        const building = text(item?.name) || text(item?.building_code);
        return join(project, zone, building);
    },

    floor: (item?: PlaceRecord | null) => {
        const project = text(item?.housing_project_name) || text(item?.housing_project?.name);
        const zone = text(item?.housing_zone_name) || text(item?.housing_zone?.name);
        const building =
            text(item?.building?.name) ||
            text(item?.building_name) ||
            text(item?.building?.building_code);
        const floor =
            item?.floor_number != null && item?.floor_number !== ""
                ? `Floor ${item.floor_number}`
                : text(item?.building_floor_name) || text(item?.name);
        return join(project, zone, building, floor);
    },

    property: (item?: PlaceRecord | null) => {
        const place = placeLabel.floor(item);
        const unit =
            item?.unit_number != null && item?.unit_number !== ""
                ? String(item.unit_number)
                : "";
        if (!unit) return place;
        return place === "—" ? unit : `${place} / ${unit}`;
    },

    /** Linked segments for PlaceName (portal-bk style). */
    parts: {
        zone: (item?: PlaceRecord | null) => {
            const projectId = text(item?.housing_projects_id);
            const projectName = text(item?.housing_project_name) || text(item?.housing_project?.name);
            const zoneName = text(item?.name) || text(item?.zone_code) || "—";
            return [
                projectName ? { label: projectName, to: projectId ? `/project/${projectId}` : null } : null,
                { label: zoneName, to: item?.id ? `/zone/${item.id}` : null },
            ].filter(isSegment);
        },

        building: (item?: PlaceRecord | null) => {
            const projectId = text(item?.housing_projects_id);
            const zoneId = text(item?.housing_zone_id);
            const projectName = text(item?.housing_project_name) || text(item?.housing_project?.name);
            const zoneName = text(item?.housing_zone_name) || text(item?.housing_zone?.name);
            const buildingName = text(item?.name) || text(item?.building_code) || "—";
            return [
                projectName ? { label: projectName, to: projectId ? `/project/${projectId}` : null } : null,
                zoneName ? { label: zoneName, to: zoneId ? `/zone/${zoneId}` : null } : null,
                { label: buildingName, to: item?.id ? `/building/${item.id}` : null },
            ].filter(isSegment);
        },

        floor: (item?: PlaceRecord | null) => {
            const projectId = text(item?.housing_projects_id);
            const zoneId = text(item?.housing_zone_id);
            const buildingId = text(item?.building_id);
            const projectName = text(item?.housing_project_name) || text(item?.housing_project?.name);
            const zoneName = text(item?.housing_zone_name) || text(item?.housing_zone?.name);
            const buildingName =
                text(item?.building?.name) ||
                text(item?.building_name) ||
                text(item?.building?.building_code);
            const floorLabel =
                item?.floor_number != null && item?.floor_number !== ""
                    ? `Floor ${item.floor_number}`
                    : text(item?.building_floor_name) || text(item?.name) || "—";
            return [
                projectName ? { label: projectName, to: projectId ? `/project/${projectId}` : null } : null,
                zoneName ? { label: zoneName, to: zoneId ? `/zone/${zoneId}` : null } : null,
                buildingName ? { label: buildingName, to: buildingId ? `/building/${buildingId}` : null } : null,
                { label: floorLabel, to: item?.id ? `/floor/${item.id}` : null },
            ].filter(isSegment);
        },

        property: (item?: PlaceRecord | null) => {
            const projectId = text(item?.housing_projects_id);
            const zoneId = text(item?.housing_zone_id);
            const buildingId = text(item?.building_id);
            const floorId = text(item?.building_floor_id);
            const projectName = text(item?.housing_project_name) || text(item?.housing_project?.name);
            const zoneName = text(item?.housing_zone_name) || text(item?.housing_zone?.name);
            const buildingName =
                text(item?.building?.name) ||
                text(item?.building_name) ||
                text(item?.building?.building_code);
            const floorLabel =
                item?.floor_number != null && item?.floor_number !== ""
                    ? `Floor ${item.floor_number}`
                    : text(item?.building_floor_name);
            const unit =
                item?.unit_number != null && item?.unit_number !== ""
                    ? String(item.unit_number)
                    : "—";
            return [
                projectName ? { label: projectName, to: projectId ? `/project/${projectId}` : null } : null,
                zoneName ? { label: zoneName, to: zoneId ? `/zone/${zoneId}` : null } : null,
                buildingName ? { label: buildingName, to: buildingId ? `/building/${buildingId}` : null } : null,
                floorLabel ? { label: floorLabel, to: floorId ? `/floor/${floorId}` : null } : null,
                { label: unit, to: item?.id ? `/property/${item.id}` : null },
            ].filter(isSegment);
        },
    },
};
