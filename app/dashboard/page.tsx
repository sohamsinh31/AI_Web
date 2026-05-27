import { ThemeProvider } from "@/app/Utils/Theme/ThemeProvider";
import { Dashboard } from "./Dashboard";

export default function DashboardPage() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}
