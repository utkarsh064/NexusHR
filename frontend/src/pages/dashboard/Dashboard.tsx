import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

import {
  getEmployees,
  deleteEmployee,
  type Employee,
} from "@/services/employeeService"

import { getAttendanceCount } from "@/services/attendanceService"
import { getPendingLeaveCount } from "@/services/leaveService"
import { getPerformanceCount } from "@/services/performanceService"
import NotificationListener from "../../components/notification/NotificationListener"

function Dashboard() {
  const navigate = useNavigate()

  const [employees, setEmployees] = useState<Employee[]>([])
  const [attendanceCount, setAttendanceCount] = useState(0)
  const [pendingLeaveCount, setPendingLeaveCount] = useState(0)
  const [performanceCount, setPerformanceCount] = useState(0)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const handleLogout = () => {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("refreshToken")

    navigate("/login")
  }

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setError("")

        // Get all employees
        const employeeData = await getEmployees()

        setEmployees(employeeData)

        // Get attendance and pending leave count
        if (employeeData.length > 0) {
          // Attendance count
          const attendanceCounts = await Promise.all(
            employeeData.map((employee) =>
              getAttendanceCount(employee.id)
            )
          )

          const totalAttendance = attendanceCounts.reduce(
            (total, count) => total + count,
            0
          )

          setAttendanceCount(totalAttendance)

          // Pending leave count
          const leaveCounts = await Promise.all(
            employeeData.map((employee) =>
              getPendingLeaveCount(employee.id)
            )
          )

          const totalPendingLeaves = leaveCounts.reduce(
            (total, count) => total + count,
            0
          )

          setPendingLeaveCount(totalPendingLeaves)
          const totalPerformanceReviews = await getPerformanceCount()

          setPerformanceCount(totalPerformanceReviews)
        } else {
          setAttendanceCount(0)
          setPendingLeaveCount(0)
          setPerformanceCount(0)
        }
      } catch (error) {
        setError("Failed to load dashboard data")
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  const handleDeleteEmployee = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    )

    if (!confirmed) {
      return
    }

    try {
      setDeletingId(id)
      setError("")

      await deleteEmployee(id)

      setEmployees((currentEmployees) =>
        currentEmployees.filter(
          (employee) => employee.id !== id
        )
      )
    } catch (error) {
      setError("Failed to delete employee")
    } finally {
      setDeletingId(null)
    }
  }

  return (
      <>
      <NotificationListener employeeId={1} />
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-6xl">

        <div className="rounded-xl border bg-white p-8 shadow-sm">


          {/* Header */}
          <div className="flex items-center justify-between">

            <div>
              <h1 className="text-3xl font-bold text-blue-600">
                NexusHR Dashboard
              </h1>

              <p className="mt-2 text-gray-600">
                Welcome to NexusHR!
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="rounded-md bg-red-600 px-5 py-2 text-white hover:bg-red-700"
            >
              Logout
            </button>

          </div>

          {/* Navigation Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">

            <button
              onClick={() => navigate("/employees/add")}
              className="rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              + Add Employee
            </button>

            <button
              onClick={() => navigate("/attendance")}
              className="rounded-md bg-green-600 px-5 py-2 text-white hover:bg-green-700"
            >
              Attendance
            </button>

            <button
              onClick={() => navigate("/leave")}
              className="rounded-md bg-purple-600 px-5 py-2 text-white hover:bg-purple-700"
            >
              Leave Management
            </button>

            <button
              onClick={() => navigate("/payroll")}
              className="rounded-md bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
            >
              Payroll Management
            </button>

            <button
              onClick={() => navigate("/performance")}
              className="rounded-md bg-orange-600 px-5 py-2 text-white hover:bg-orange-700"
            >
              Performance Management
            </button>
            <button
              onClick={() => navigate("/manager-dashboard")}
              className="rounded-md bg-teal-600 px-5 py-2 text-white hover:bg-teal-700"
            >
              Manager Dashboard
            </button>

            <button
              onClick={() => navigate("/admin-dashboard")}
              className="rounded-md bg-gray-800 px-5 py-2 text-white hover:bg-gray-900"
            >
              Admin Dashboard
            </button>

          </div>

          {/* Key Metrics */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Total Employees */}
            <div className="rounded-xl border bg-blue-50 p-5 shadow-sm">

              <p className="text-sm font-medium text-gray-600">
                Total Employees
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">
                {employees.length}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Employees in the system
              </p>

            </div>

            {/* Attendance */}
            <div className="rounded-xl border bg-green-50 p-5 shadow-sm">

              <p className="text-sm font-medium text-gray-600">
                Attendance
              </p>

              <p className="mt-2 text-3xl font-bold text-green-600">
                {attendanceCount}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Present attendance records
              </p>

            </div>

            {/* Leave */}
            <div className="rounded-xl border bg-purple-50 p-5 shadow-sm">

              <p className="text-sm font-medium text-gray-600">
                Leave Requests
              </p>

              <p className="mt-2 text-3xl font-bold text-purple-600">
                {pendingLeaveCount}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Pending leave requests
              </p>

            </div>

            {/* Performance */}
            <div className="rounded-xl border bg-orange-50 p-5 shadow-sm">

              <p className="text-sm font-medium text-gray-600">
                Performance Reviews
              </p>

           <p className="mt-2 text-3xl font-bold text-orange-600">
             {performanceCount}
           </p>

           <p className="mt-1 text-sm text-gray-500">
             Performance records
           </p>
            </div>

          </div>

          {/* Employees Section */}
          <div className="mt-8">

            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                Employees
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Employees fetched from employee-service
              </p>
            </div>

          </div>

          {/* Loading */}
          {loading && (
            <p className="mt-6 text-gray-600">
              Loading dashboard...
            </p>
          )}

          {/* Error */}
          {error && (
            <p className="mt-6 text-red-600">
              {error}
            </p>
          )}

          {/* No Employees */}
          {!loading && !error && employees.length === 0 && (
            <p className="mt-6 text-gray-500">
              No employees found.
            </p>
          )}

          {/* Employee Table */}
          {!loading && !error && employees.length > 0 && (
            <div className="mt-6 overflow-x-auto">

              <table className="w-full border-collapse border">

                <thead>
                  <tr className="bg-gray-100">

                    <th className="border px-4 py-3 text-left">
                      ID
                    </th>

                    <th className="border px-4 py-3 text-left">
                      Name
                    </th>

                    <th className="border px-4 py-3 text-left">
                      Email
                    </th>

                    <th className="border px-4 py-3 text-left">
                      Department
                    </th>

                    <th className="border px-4 py-3 text-left">
                      Designation
                    </th>

                    <th className="border px-4 py-3 text-left">
                      Action
                    </th>

                  </tr>
                </thead>

                <tbody>

                  {employees.map((employee) => (

                    <tr key={employee.id}>

                      <td className="border px-4 py-3">
                        {employee.id}
                      </td>

                      <td className="border px-4 py-3">
                        {employee.firstName} {employee.lastName}
                      </td>

                      <td className="border px-4 py-3">
                        {employee.email}
                      </td>

                      <td className="border px-4 py-3">
                        {employee.department || "-"}
                      </td>

                      <td className="border px-4 py-3">
                        {employee.designation || "-"}
                      </td>

                      <td className="border px-4 py-3">

                        <button
                          onClick={() =>
                            navigate(
                              `/employees/edit/${employee.id}`
                            )
                          }
                          className="mr-2 rounded-md bg-yellow-500 px-4 py-2 text-sm text-white hover:bg-yellow-600"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDeleteEmployee(employee.id)
                          }
                          disabled={
                            deletingId === employee.id
                          }
                          className="rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingId === employee.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>
    </div>
    </>
  )
}

export default Dashboard