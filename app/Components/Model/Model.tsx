import React from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
} from '@mui/material';
import { useTheme } from '@/app/Utils/Theme/ThemeProvider';
import DialogOptions from '@/app/chat/Components/Chat/Options';

interface DialogProps {
    children?: React.ReactNode;
    open: boolean;
    onClose: () => void;
    theme: any;
}

const DialogBox: React.FC<DialogProps> = ({ children, open, onClose, theme }) => {
    return (
        <Dialog open={open} onClose={onClose} style={{ borderRadius: '18px' }}>
            <div style={{ background: theme.background, color: theme.text, overflowY: 'scroll' }}>
                <DialogTitle style={{ fontSize: 'small' }}>Tip:- You can take notes instead of copying whole response for your better learning and understading.</DialogTitle>
                <DialogContent>
                    <p>{children}</p>
                </DialogContent>
            </div>
            <DialogActions style={{ background: theme.forth }}>
                <DialogOptions theme={theme} />
                <div style={{ color: theme.text, flex: '1 1 0' }}>
                    <Button onClick={onClose} color="primary">
                        Close
                    </Button>
                </div>
            </DialogActions>
        </Dialog >
    );
};

export default DialogBox;
