import { useEffect, useMemo, useState } from "react";
import { Link, matchPath, useLocation } from "react-router-dom";
import { Button } from "primereact/button";
import { Tooltip } from "primereact/tooltip";
import { useAppDispatch, useAppSelector } from "../../../shares/storeHooks";
import {
  sidebarCollapseToggle,
  sidebarToggle,
} from "../../../shares/shareSlice";
import logo from "../../../assets/images/logo.jpeg";
import { items, type MenuItem } from "../defaultPaths";
import { paths } from "../../../constants/paths";
import "./AppSidebar.css";

const isPathActive = (url: string, pathname: string) =>
  Boolean(matchPath({ path: url, end: false }, pathname));

export const AppSidebar = () => {
  const { showSidebar, sidebarCollapsed } = useAppSelector(
    (state) => state.share,
  );
  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>({});
  const location = useLocation();
  const dispatch = useAppDispatch();

  const activeItem = useMemo(
    () =>
      items
        .flatMap((item) => (item.children ? item.children : [item]))
        .find((item) => item.url && isPathActive(item.url, location.pathname)),
    [location.pathname],
  );

  const activeGroup = useMemo(
    () =>
      items.find((item) =>
        item.children?.some((child) => child.key === activeItem?.key),
      ),
    [activeItem],
  );

  useEffect(() => {
    if (activeGroup) {
      setExpandedKeys((current) => ({ ...current, [activeGroup.key]: true }));
    }
  }, [activeGroup]);

  useEffect(() => {
    if (!showSidebar) return undefined;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dispatch(sidebarToggle());
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [dispatch, showSidebar]);

  const closeMobileSidebar = () => {
    if (showSidebar) dispatch(sidebarToggle());
  };

  const labelFor = (item: MenuItem) => item.label;

  const renderLink = (
    item: MenuItem,
    nested = false,
    submenuVisible = true,
  ) => {
    const active = activeItem?.key === item.key;
    return (
      <Link
        key={item.key}
        to={item.url ?? "/"}
        className={[
          "smart-city-nav-link",
          nested ? "is-nested" : "",
          active ? "is-active" : "",
          sidebarCollapsed ? "is-icon-only" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        data-pr-tooltip={sidebarCollapsed ? labelFor(item) : undefined}
        data-pr-position="right"
        aria-current={active ? "page" : undefined}
        tabIndex={nested && !submenuVisible ? -1 : undefined}
        onClick={closeMobileSidebar}
      >
        <i className={item.icon} aria-hidden="true" />
        <span>{labelFor(item)}</span>
      </Link>
    );
  };

  return (
    <>
      {sidebarCollapsed && (
        <Tooltip
          target=".smart-city-nav-link[data-pr-tooltip], .smart-city-nav-group-toggle[data-pr-tooltip]"
          showDelay={150}
        />
      )}

      {showSidebar && (
        <button
          type="button"
          className="smart-city-sidebar-scrim"
          aria-label="Close navigation"
          onClick={closeMobileSidebar}
        />
      )}

      <aside
        className={[
          "smart-city-sidebar",
          sidebarCollapsed ? "is-collapsed" : "",
          showSidebar ? "is-mobile-open" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-label="Main navigation"
      >
        <div className="smart-city-sidebar-brand">
          <Link
            to={paths.dashboard}
            onClick={closeMobileSidebar}
            aria-label="Smart City"
          >
            <img src={logo} alt="Smart City" />
          </Link>
          <div className="smart-city-sidebar-brand-copy">
            <strong>Smart City</strong>
            <small>Smart City Sub Title</small>
          </div>
          <Button
            type="button"
            icon="pi pi-times"
            text
            rounded
            className="smart-city-sidebar-close"
            aria-label="Close navigation"
            onClick={closeMobileSidebar}
          />
        </div>

        <nav className="smart-city-sidebar-nav">
          {items.map((item) => {
            if (!item.children) return renderLink(item);

            const groupActive = item.children.some(
              (child) => child.key === activeItem?.key,
            );
            const expanded =
              Boolean(expandedKeys[item.key]) && !sidebarCollapsed;
            const submenuId = `smart-city-submenu-${item.key}`;

            return (
              <section
                className={[
                  "smart-city-nav-group",
                  groupActive ? "has-active-child" : "",
                  expanded ? "is-expanded" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                key={item.key}
              >
                <button
                  type="button"
                  className="smart-city-nav-group-toggle"
                  aria-expanded={expanded}
                  aria-controls={submenuId}
                  data-pr-tooltip={
                    sidebarCollapsed ? labelFor(item) : undefined
                  }
                  data-pr-position="right"
                  onClick={() => {
                    if (sidebarCollapsed) {
                      dispatch(sidebarCollapseToggle());
                      setExpandedKeys((current) => ({
                        ...current,
                        [item.key]: true,
                      }));
                      return;
                    }
                    setExpandedKeys((current) => ({
                      ...current,
                      [item.key]: !current[item.key],
                    }));
                  }}
                >
                  <i className={item.icon} aria-hidden="true" />
                  <span>{labelFor(item)}</span>
                  <i
                    className="pi pi-chevron-down smart-city-nav-chevron"
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={submenuId}
                  className="smart-city-nav-submenu"
                  aria-hidden={!expanded}
                >
                  <div className="smart-city-nav-submenu-inner">
                    {item.children.map((child) =>
                      renderLink(child, true, expanded),
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </nav>
      </aside>
    </>
  );
};
