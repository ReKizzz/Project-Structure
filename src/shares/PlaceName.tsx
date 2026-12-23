import { Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { placeLabel, type PlaceRecord } from "../helpers/placeLabel";

/**
 * Renders place path with each segment linking to its own record (portal-bk style).
 * kind: "zone" | "building" | "floor" | "property"
 */
export const PlaceName = ({ item, kind }: { item?: PlaceRecord | null; kind: keyof typeof placeLabel.parts }) => {
    const navigate = useNavigate();
    const partsFn = placeLabel.parts[kind];
    const parts = partsFn ? partsFn(item) : [];

    if (!parts.length) {
        return <span>—</span>;
    }

    return (
        <span className="place-name">
            {parts.map((part, index) => (
                <Fragment key={`${part.label}-${index}`}>
                    {index > 0 ? " / " : null}
                    {part.to ? (
                        <span
                            className="place-name-link"
                            onClick={(event) => {
                                event.stopPropagation();
                                if (part.to) navigate(part.to);
                            }}
                        >
                            {part.label}
                        </span>
                    ) : (
                        <span>{part.label}</span>
                    )}
                </Fragment>
            ))}
        </span>
    );
};
