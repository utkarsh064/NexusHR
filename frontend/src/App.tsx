import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import Login from "./pages/auth/Login"
import Dashboard from "./pages/dashboard/Dashboard"
import EmployeeForm from "./pages/employees/EmployeeForm"
import EditEmployeeForm from "./pages/employees/EditEmployeeForm"
import Attendance from "./pages/attendance/Attendance"
import Leave from "./pages/leave/Leave"
import Payroll from "./pages/payroll/Payroll"
import Performance from "./pages/performance/Performance"
import ManagerDashboard from "./pages/manager/ManagerDashboard"
import AdminDashboard from "./pages/admin/AdminDashboard"

import ProtectedRoute from "./components/protected/ProtectedRoute"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manager-dashboard"
          element={
            <ProtectedRoute>
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employees/add"
          element={
            <ProtectedRoute>
              <EmployeeForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employees/edit/:id"
          element={
            <ProtectedRoute>
              <EditEmployeeForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/attendance"
          element={
            <ProtectedRoute>
              <Attendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/leave"
          element={
            <ProtectedRoute>
              <Leave />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payroll"
          element={
            <ProtectedRoute>
              <Payroll />
            </ProtectedRoute>
          }
        />

        <Route
          path="/performance"
          element={
            <ProtectedRoute>
              <Performance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App