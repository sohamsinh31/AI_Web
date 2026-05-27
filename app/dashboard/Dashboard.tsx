"use client"
import { useTheme } from '@/app/Utils/Theme/ThemeProvider';
import BarChart from './Services/BarChart.service';
export const Dashboard = () => {
    const { theme } = useTheme();
    return (
        <div style={{ background: theme.primary, color: theme.text,borderRadius: '14px' }}>
            <BarChart />
        </div>
    )
}