import { Routes, Route } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Dashboard from "@/pages/Dashboard";
import Students from "@/pages/students/Students";
import StudentsLayout from "@/pages/students/StudentsLayout";
import StudentDetail from "@/pages/students/StudentDetail";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<StudentsLayout />}>
          <Route index element={<Students />} />
          <Route path=":id" element={<StudentDetail />} />
        </Route>
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;