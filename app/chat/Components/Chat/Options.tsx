import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ShareIcon from '@mui/icons-material/Share';
import SpatialAudioOffIcon from '@mui/icons-material/SpatialAudioOff';

interface DialProps {
    theme: any;
}

const DialogOptions: React.FC<DialProps> = ({ theme }) => {
    return (
        <div style={{ color: theme.text }}>
            <button style={{ color: theme.text, background: theme.third, borderRadius: '16px', marginLeft: '7px',padding:'7px' , border: 'none' }}><ContentCopyIcon /></button>
            <button style={{ color: theme.text, background: theme.third, borderRadius: '16px', marginLeft: '7px',padding:'7px' , border: 'none' }}><ShareIcon  /></button>
            <button style={{ color: theme.text, background: theme.third, borderRadius: '10px', marginLeft: '7px',padding:'7px' , border: 'none' }}><SpatialAudioOffIcon /></button>
        </div>
    )
}

export default DialogOptions;