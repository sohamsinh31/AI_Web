"use client";
import DataGrid from "@/app/Components/ui/DataGrid/DataGrid";
import { useTheme } from "@/app/Utils/Theme/ThemeProvider";

const PlatformConfig = ({ id }: any) => {
    const { theme } = useTheme();
    const isDark = theme.text === "#FFFFFF";

    return (
        <div className="shadow-md rounded-lg p-4 m-2 text-white" style={{ background: theme.background, color: theme.text }}>
            <div className="flex justify-between p-4">
                <div>Platform Configurations</div>
                <div>Refresh</div>
            </div>
            <DataGrid
                dataSource={`${process.env.NEXT_PUBLIC_BACKEND}/api/ai/platformconfig/`}
                dataOverride={[]}
                schema="data"
                fieldsConfig={{
                    configname: { label: "Config Name", type: "text" },
                    configvalue: { label: "Config Value", type: "text" },
                }}
                onRowClick={(record: any) =>
                    (window.location.href = `/jobdash/${record.c_jobid}`)
                }
                isSRRequired={false}
                isSelectionEnabled={true}
            />
        </div>
    );
};

export default PlatformConfig;
