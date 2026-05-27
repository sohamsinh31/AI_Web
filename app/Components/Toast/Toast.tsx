import React, { useState, useEffect } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { SnackbarOrigin } from '@mui/material/Snackbar';
import { Stack } from '@mui/material';

interface ToastProps {
    message?: string;
    variant?: 'success' | 'error' | 'info' | 'warning';
    onClose?: () => void;
}

interface ToastState {
    toastQueue: { message: string; variant: 'success' | 'error' | 'info' | 'warning'; duration?: number }[];
    isOpen: boolean;
}

export class Toastt extends React.Component<ToastProps, ToastState> {
    static setState(arg0: (prevState: any) => { toastQueue: any[]; isOpen: boolean; }) {
        throw new Error('Method not implemented.');
    }
    public readonly state: ToastState = {
        toastQueue: [],
        isOpen: false
    }

    handleClose = () => {
        this.setState((prevState) => ({
            isOpen: false,
            toastQueue: prevState.toastQueue.slice(1)
        }));
        if (this.props.onClose) {
            this.props.onClose();
        }
    };

    static push = (message: string, variant: 'success' | 'error' | 'info' | 'warning', duration?: number) => {
        this.setState((prevState) => ({
            toastQueue: [...prevState.toastQueue, { message, variant, duration }],
            isOpen: true
        }));
    };

    render(): React.ReactNode {
        const anchorOrigin: SnackbarOrigin = {
            vertical: 'top',
            horizontal: 'center',
        };
        return (
            <Stack>
                {this.state.toastQueue.map((toast, index) => (
                    <Snackbar
                        key={index}
                        open={this.state.isOpen}
                        autoHideDuration={toast.duration || 4000}
                        onClose={this.handleClose}
                        anchorOrigin={anchorOrigin}
                    >
                        <Alert onClose={this.handleClose} severity={toast.variant} variant="filled" sx={{ width: '100%' }}>
                            {toast.message}
                        </Alert>
                    </Snackbar>
                ))}
            </Stack>
        );
    }
}

const Toast: React.FC<ToastProps> = ({ message = "", variant = "info", onClose }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [toastQueue, setToastQueue] = useState<{ message: string; variant: 'success' | 'error' | 'info' | 'warning'; duration?: number }[]>([]);

    useEffect(() => {
        if (message) {
            setToastQueue(prevQueue => [...prevQueue, { message, variant }]);
        }
    }, [message, variant]);

    useEffect(() => {
        if (toastQueue.length > 0 && !isOpen) {
            setIsOpen(true);
        }
    }, [toastQueue, isOpen]);

    const handleClose = () => {
        setIsOpen(false);
        setToastQueue(prevQueue => prevQueue.slice(1));
        if (onClose) {
            onClose();
        }
    };

    const push = (message: string, variant: 'success' | 'error' | 'info' | 'warning', duration?: number) => {
        setToastQueue(prevQueue => [...prevQueue, { message, variant, duration }]);
        setIsOpen(true);
    };

    const anchorOrigin: SnackbarOrigin = {
        vertical: 'top',
        horizontal: 'center',
    };

    return (
        <Stack>
            {toastQueue.map((toast, index) => (
                <Snackbar
                    key={index}
                    open={isOpen}
                    autoHideDuration={toast.duration || 4000}
                    onClose={handleClose}
                    anchorOrigin={anchorOrigin}
                >
                    <Alert onClose={handleClose} severity={toast.variant} variant="filled" sx={{ width: '100%' }}>
                        {toast.message}
                    </Alert>
                </Snackbar>
            ))}
        </Stack>
    );
};

export default Toast;
