import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  getEmployees,
  deleteEmployee,
  type Employee,
} from "@/services/employeeService"

function Dashboard() {
  const navigate = useNavigate()

  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const handleLogout = () => {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("refreshToken")

    navigate("/login")
  }

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const data = await getEmployees()
        setEmployees(data)
      } catch (error) {
        setError("Failed to load employees")
      } finally {
        setLoading(false)
      }
    }

    loadEmployees()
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
        currentEmployees.filter((employee) => employee.id !== id)
      )
    } catch (error) {
      setError("Failed to delete employee")
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-6xl">

        <div className="rounded-xl border bg-white p-8 shadow-sm">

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

          </div>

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

          {loading && (
            <p className="mt-6 text-gray-600">
              Loading employees...
            </p>
          )}

          {error && (
            <p className="mt-6 text-red-600">
              {error}
            </p>
          )}

          {!loading && !error && employees.length === 0 && (
            <p className="mt-6 text-gray-500">
              No employees found.
            </p>
          )}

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
                            navigate(`/employees/edit/${employee.id}`)
                          }
                          className="mr-2 rounded-md bg-yellow-500 px-4 py-2 text-sm text-white hover:bg-yellow-600"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDeleteEmployee(employee.id)
                          }
                          disabled={deletingId === employee.id}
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
  )
}

export default Dashboard