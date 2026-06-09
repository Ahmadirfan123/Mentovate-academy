import { Sidebar } from "./Sidebar";
import { PrivateRoute } from "../PrivateRoute";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <PrivateRoute>
      <div className="min-h-screen flex flex-col lg:flex-row bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </PrivateRoute>
  );
}