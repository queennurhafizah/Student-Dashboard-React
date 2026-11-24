import { Route, Routes } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Dashboard from "@/pages/Dashboard";
import Students from "@/pages/Students";
import Settings from "@/pages/Settings";

function APP() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/students" element={<Students/>} />
        <Route path="/settings" element={<Settings/>} />
      </Route>
    </Routes>
  )
}

export default APP;