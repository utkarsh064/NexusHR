import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  checkIn,
  checkOut,
  getEmployeeAttendance,
  type Attendance as AttendanceRecord,
} from "@/services/attendanceService"

function Attendance() {
  const navigate = useNavigate()

  const [employeeId, setEmployeeId] = useState("")
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [loadingHistory, setLoadingHistory] = useState(false)
  const [error, setError] = useState("")

  const handleCheckIn = async () => {
    if (!employeeId) {
      setError("Please enter employee ID")
      return
    }

    try {
      setError("")
      setLoading(true)

      const record = await checkIn(Number(employeeId))

      setAttendance((currentAttendance) => [
        record,
        ...currentAttendance,
      ])
    } catch (error) {
      setError("Failed to check in employee")
    } finally {
      setLoading(false)
    }
  }

  const handleCheckOut = async () => {
    if (!employeeId) {
      setError("Please enter employee ID")
      return
    }

    try {
      setError("")
      setLoading(true)

      const record = await checkOut(Number(employeeId))

      setAttendance((currentAttendance) =>
        currentAttendance.map((item) =>
          item.id === record.id ? record : item
        )
      )
    } catch (error) {
      setError("Failed to check out employee")
    } finally {
      setLoading(false)
    }
  }

  const handleLoadHistory = async () => {
    if (!employeeId) {
      setError("Please enter employee ID")
      return
    }

    try {
      setError("")
      setLoadingHistory(true)

      const data = await getEmployeeAttendance(
        Number(employeeId)
      )

      setAttendance(data)
    } catch (error) {
      setError("Failed to load attendance history")
    } finally {
      setLoadingHistory(false)
    }
  }

  useEffect(() => {
    setAttendance([])
    setError("")
  }, [employeeId])

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-5xl">

        <div className="rounded-xl border bg-white p-8 shadow-sm">

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-600">
                Attendance Management
              </h1>

              <p className="mt-2 text-gray-600">
                Manage employee check-in, check-out and attendance history.
              </p>
            </div>

            <button
              onClick={() => navigate("/dashboard")}
              className="rounded-md border px-5 py-2 text-gray-700 hover:bg-gray-100"
            >
              Back to Dashboard
            </button>
          </div>

          <div className="mt-8 rounded-lg border bg-gray-50 p-6">

            <label
              htmlFor="employeeId"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Employee ID
            </label>

            <input
              id="employeeId"
              type="number"
              value={employeeId}
              onChange={(event) =>
                setEmployeeId(event.target.value)
              }
              placeholder="Enter employee ID"
              className="w-full rounded-md border bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="mt-4 flex flex-wrap gap-3">

              <button
                onClick={handleCheckIn}
                disabled={loading}
                className="rounded-md bg-green-600 px-5 py-2 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Processing..." : "Check In"}
              </button>

              <button
                onClick={handleCheckOut}
                disabled={loading}
                className="rounded-md bg-orange-600 px-5 py-2 text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Processing..." : "Check Out"}
              </button>

              <button
                onClick={handleLoadHistory}
                disabled={loadingHistory}
                className="rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loadingHistory
                  ? "Loading..."
                  : "View History"}
              </button>

            </div>
          </div>

          {error && (
            <p className="mt-6 rounded-md bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="mt-8">

            <h2 className="text-2xl font-semibold text-gray-800">
              Attendance History
            </h2>

            {attendance.length === 0 ? (
              <p className="mt-4 text-gray-500">
                No attendance records found.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse border">
                  <thead>
                    <tr className="bg-gray-100">

                      <th className="border px-4 py-3 text-left">
                        ID
                      </th>

                      <th className="border px-4 py-3 text-left">
                        Employee ID
                      </th>

                      <th className="border px-4 py-3 text-left">
                        Date
                      </th>

                      <th className="border px-4 py-3 text-left">
                        Check In
                      </th>

                      <th className="border px-4 py-3 text-left">
                        Check Out
                      </th>

                      <th className="border px-4 py-3 text-left">
                        Status
                      </th>

                    </tr>
                  </thead>

                  <tbody>
                    {attendance.map((record) => (
                      <tr key={record.id}>

                        <td className="border px-4 py-3">
                          {record.id}
                        </td>

                        <td className="border px-4 py-3">
                          {record.employeeId}
                        </td>

                        <td className="border px-4 py-3">
                          {record.attendanceDate}
                        </td>

                        <td className="border px-4 py-3">
                          {record.checkInTime || "-"}
                        </td>

                        <td className="border px-4 py-3">
                          {record.checkOutTime || "-"}
                        </td>

                        <td className="border px-4 py-3">
                          {record.status}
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

export default Attendance