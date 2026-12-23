import { Toast } from 'primereact/toast';
import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from "./storeHooks";
import { updateNotification } from './shareSlice';

export const Notification = () => {
    const toast = useRef<Toast>(null);

    const state = useAppSelector(state => state.share);
    const { notification } = state;

    const dispatch = useAppDispatch();

    useEffect(() => {
        if(notification.show === true) {
            toast.current?.show({
                ...notification
            })
        }   
    },[notification]);

    return (
        <Toast 
            ref={toast}
            onHide={() => {
                dispatch(updateNotification({
                    show: false
                }));
            }}
        />
    )
}