import { PrimeReactProvider } from 'primereact/api';
import { AppToolbar } from "./components/AppToolbar";
import { AppSidebar } from "./components/AppSidebar";
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { getData } from '../../helpers/localstorage';
import { keys } from '../../constants/config';
import { useCallback, useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from "../../shares/storeHooks";
import { authService } from '../../modules/auth/authService';
import { clearPortalQueries } from "../../helpers/queryClient";
import { getPermissions } from "../../helpers/permission";
import { Notification } from '../../shares/Notification';

const layoutOptions = {
    cssTransition: true,
    ripple: true
}

export const DefaultLayout = () => {

    const token = getData<string>(keys.API_TOKEN);
    const profile = useAppSelector(state => state.profile.profile);
    const sidebarCollapsed = useAppSelector(state => state.share.sidebarCollapsed);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const location = useLocation();
    const restoreAttempted = useRef(false);

    const authRedirect = useCallback(async () => {
        if(token && location.pathname === '/') {
            navigate('/dashboard');
        }

        if(!token) {
            navigate("/auth/login");
        }
    },[token, location, navigate]);

    useEffect(() => {
        authRedirect();
    },[authRedirect]);

    useEffect(() => {
        const syncSession = (event: StorageEvent) => {
            if (event.storageArea !== localStorage || (event.key !== keys.API_TOKEN && event.key !== null)) return;
            if (getData<string>(keys.API_TOKEN) !== token) {
                clearPortalQueries();
                window.location.reload();
            }
        };
        window.addEventListener("storage", syncSession);
        return () => window.removeEventListener("storage", syncSession);
    }, [token]);

    useEffect(() => {
        if (!token || restoreAttempted.current) return;
        if (profile && getPermissions().length > 0) return;

        restoreAttempted.current = true;
        authService.restoreProfile(token, dispatch);
    }, [dispatch, profile, token]);

    return(
        <> 
            { token && (
                <PrimeReactProvider value={layoutOptions}>
                    <Notification />
                    <div className={`wrapper${sidebarCollapsed ? " is-sidebar-collapsed" : ""}`}>
                        <AppToolbar />
                        <div className='app-container'>
                        <AppSidebar />
                            <div className='app-content'>
                                <Outlet />
                            </div>
                        </div>
                    </div>
                </PrimeReactProvider>
            )}
        </>
    )
}
