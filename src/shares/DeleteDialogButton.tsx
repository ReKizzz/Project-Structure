import { useRef } from 'react'
import { ConfirmDialog } from 'primereact/confirmdialog';
import { Toast } from 'primereact/toast';
import { delRequest } from '../helpers/api';
import { useNavigate } from 'react-router-dom';

const DeleteDialogButton = ({
    visible,
    setVisible,
    icon = "pi pi-exclamation-triangle",
    id,
    url,
    redirect
}: { visible: boolean; setVisible: (visible: boolean) => void; icon?: string; id?: string; url: string; redirect: string }) => {

    const toast = useRef<Toast>(null);
    const navigate = useNavigate();

    const accept = async () => {
        if (!id) return;

        const response = await delRequest(`${url}/${id}`);

        if(response?.status === 200){
            navigate(redirect);
            toast.current?.show({ severity: 'success', summary: 'Confirmed', detail: response.message, life: 3000 });
        }
    }

    return (
        <div>

            <Toast ref={toast} />
            <ConfirmDialog
                visible={visible}
                onHide={() => setVisible(false)}
                message="Do you want to delete this record?"
                header='Delete Confirmation'
                icon={icon}
                accept={accept}
            />

        </div>
    )
}

export default DeleteDialogButton