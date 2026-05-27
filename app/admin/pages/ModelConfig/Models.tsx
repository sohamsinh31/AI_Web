import DataGrid from "@/app/Components/ui/DataGrid/DataGrid"
import { useTheme } from "@/app/Utils/Theme/ThemeProvider";

const Models = () => {
    const { theme } = useTheme();
    const isDark = theme.text === "#FFFFFF";
    return (
        <div className="shadow-md rounded-lg p-4 m-2 text-white" style={{ background: theme.background, color: theme.text }}>
            <div className="flex justify-between p-4">
                <div>Models Configurations</div>
                <div>Recall</div>
            </div>
            <div>
                <DataGrid
                    dataSource={`${process.env.NEXT_PUBLIC_BACKEND}/api/ai/models/`}
                    fieldsConfig={{
                        c_modelid: { label: "ID", type: "text" },
                        c_modelname: { label: "Model Name", type: "text" },
                        c_modelkey: { label: "Model Key", type: "text" },
                        c_tokenlimit: { label: "Token Limit", type: "number" },
                        c_description: { label: "Description", type: "text" },
                        c_modeltype: { label: "Model Type", type: "text" },
                        c_ishosted: { label: "IsHosted", type: "boolean" },
                    }}
                    isCellEditable={(_, field) => field === "c_modelname"}
                    onRowClick={(record: any) =>
                        (window.location.href = `/jobdash/${record.c_jobid}`)
                    }
                    isSRRequired={false}
                    isSelectionEnabled={true}
                    schema="data"
                />
            </div>
        </div>
    )
}

export default Models
