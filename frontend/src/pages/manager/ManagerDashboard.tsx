import { useEffect, useState } from "react"
import {
  getEmployees,
  type Employee,
} from "@/services/employeeService"
import { getAttendanceCount } from "@/services/attendanceService"
import { getPendingLeaveCount } from "@/services/leaveService"
import { getPerformanceCount } from "@/services/performanceService"

function ManagerDashboard() {
    const [employees, setEmployees] = useState<Employee[]>([])
    const [loading, setLoading] = useState(true)
    const [attendanceCount, setAttendanceCount] = useState(0)
    const [pendingLeaveCount, setPendingLeaveCount] = useState(0)
    const [performanceCount, setPerformanceCount] = useState(0)

    useEffect(() => {
      const loadEmployees = async () => {
        try {
          const employeeData = await getEmployees()
          setEmployees(employeeData)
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
        } catch (error) {
          console.error("Failed to load employees", error)
        } finally {
          setLoading(false)
        }
      }

      loadEmployees()
    }, [])
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-6xl">

        <div className="rounded-xl border bg-white p-8 shadow-sm">

          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-blue-600">
              Manager Dashboard
            </h1>

            <p className="mt-2 text-gray-600">
              Manage your team and monitor workforce activities.
            </p>
          </div>

          {/* Dashboard Metrics */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Team Employees */}
            <div className="rounded-xl border bg-blue-50 p-5 shadow-sm">
              <p className="text-sm font-medium text-gray-600">
                Team Employees
              </p>

             <p className="mt-2 text-3xl font-bold text-blue-600">
               {loading ? "..." : employees.length}
             </p>

              <p className="mt-1 text-sm text-gray-500">
                Employees in your team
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
                Present records
              </p>
            </div>

            {/* Leave */}
            <div className="rounded-xl border bg-purple-50 p-5 shadow-sm">
              <p className="text-sm font-medium text-gray-600">
                Pending Leave
              </p>

              <p className="mt-2 text-3xl font-bold text-purple-600">
                {pendingLeaveCount}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Requests awaiting approval
              </p>
            </div>

            {/* Performance */}
            <div className="rounded-xl border bg-orange-50 p-5 shadow-sm">
              <p className="text-sm font-medium text-gray-600">
                Performance
              </p>

              <p className="mt-2 text-3xl font-bold text-orange-600">
                {performanceCount}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Performance reviews
              </p>
            </div>

          </div>

          {/* Team Section */}
          <div className="mt-8">

            <h2 className="text-2xl font-semibold text-gray-800">
              My Team
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Team employee information
            </p>

            {employees.length === 0 ? (
              <p className="mt-6 text-gray-500">
                No employees found.
              </p>
            ) : (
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

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  )
}

export default ManagerDashboard