import type { OwnershipProfile } from "../../../modules/profile/profileSlice";
import { clearPortalQueries } from "../../../helpers/queryClient";
import { Toolbar } from "primereact/toolbar";
import { Avatar } from "primereact/avatar";
import { Button } from "primereact/button";
import { Menu } from "primereact/menu";
import type { MenuItem } from "primereact/menuitem";
import { useAppDispatch, useAppSelector } from "../../../shares/storeHooks";
import {
  sidebarCollapseToggle,
  sidebarToggle,
} from "../../../shares/shareSlice";
import { useMemo, useRef, useState } from "react";
import { endpoints } from "../../../constants/endpoints";
import { removeAllData } from "../../../helpers/localstorage";
import { useNavigate } from "react-router-dom";
import { paths } from "../../../constants/paths";
import defaultImage from "../../../assets/images/defaultImage.png";
import "./AppToolbar.css";

const DESKTOP_MEDIA_QUERY = "(min-width: 851px)";

const getAvatarUrl = (ownerProfile: OwnershipProfile): string => {
  const photo = ownerProfile.profile_photo || ownerProfile.profile;
  return photo ? `${endpoints.image}/${photo}` : defaultImage;
};

const StartContent = () => {
  const dispatch = useAppDispatch();

  const handleToggleSidebar = () => {
    if (window.matchMedia(DESKTOP_MEDIA_QUERY).matches) {
      dispatch(sidebarCollapseToggle());
    } else {
      dispatch(sidebarToggle());
    }
  };

  return (
    <div className="toolbar-start">
      <Button
        className="toolbar-menu-btn"
        size="small"
        icon="pi pi-bars"
        rounded
        text
        aria-label="Toggle navigation"
        onClick={handleToggleSidebar}
      />
    </div>
  );
};

const EndContent = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [imgError, setImgError] = useState(false);
  const menuRef = useRef<Menu>(null);
  const ownerProfile = useAppSelector((state) => state.profile.profile);
  const navigate = useNavigate();

  const logout = () => {
    setMenuVisible(false);
    clearPortalQueries();
    removeAllData();
    navigate(paths.adminLogout);
  };

  const displayName = ownerProfile
    ? ownerProfile.fullname ||
      ownerProfile.company_name ||
      ownerProfile.name ||
      "User"
    : "";

  const menuItems = useMemo<MenuItem[]>(() => {
    if (!ownerProfile) return [];

    return [
      {
        template: () => (
          <div className="toolbar-profile-menu-summary">
            <strong>{displayName}</strong>
            <small>{ownerProfile.email || "Director of Operations"}</small>
          </div>
        ),
      },
      { separator: true },
      {
        label: "Profile Settings",
        icon: "pi pi-user-edit",
        command: () => navigate(paths.profile),
      },
      {
        label: "Log out",
        icon: "pi pi-sign-out",
        className: "is-danger",
        command: logout,
      },
    ];
  }, [ownerProfile, displayName, navigate]);

  if (!ownerProfile) {
    return null;
  }

  const avatarSrc = imgError ? defaultImage : getAvatarUrl(ownerProfile);

  return (
    <div className="toolbar-end">
      <Button
        className="toolbar-notification"
        rounded
        text
        icon="pi pi-bell"
        aria-label="Notifications"
        badge="1"
        badgeClassName="p-badge-danger"
      />

      <div className="toolbar-profile-menu-wrap">
        <Menu
          ref={menuRef}
          model={menuItems}
          popup
          aria-label="Profile menu"
          onShow={() => setMenuVisible(true)}
          onHide={() => setMenuVisible(false)}
        />
        <button
          className="toolbar-user-chip"
          type="button"
          aria-haspopup="menu"
          aria-expanded={menuVisible}
          onClick={(e) => menuRef.current?.toggle(e)}
        >
          <Avatar
            image={avatarSrc}
            imageAlt={displayName}
            shape="circle"
            size="normal"
            className="toolbar-avatar"
            onImageError={() => setImgError(true)}
          />

          <div className="toolbar-user-info">
            <span className="toolbar-user-name">{displayName}</span>
            <small className="toolbar-user-email">Director of Operations</small>
          </div>
          <i
            className="pi pi-chevron-down toolbar-user-chevron"
            aria-hidden="true"
          />
        </button>
      </div>

      <Button
        className="toolbar-logout-btn"
        rounded
        text
        icon="pi pi-power-off"
        aria-label="Sign Out"
        tooltip="Sign Out"
        tooltipOptions={{ position: "bottom" }}
        onClick={logout}
      />
    </div>
  );
};

export const AppToolbar = () => {
  return (
    <div className="app-toolbar">
      <Toolbar
        className="smart-city-toolbar"
        start={<StartContent />}
        end={<EndContent />}
      />
    </div>
  );
};
