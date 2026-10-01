import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  applyLeave,
  getEmployeeLeaves,
  approveLeave,
  rejectLeave,
  type Leave as LeaveRecord,
} from "@/services/leaveService"

function Leave() {
  const navigate = useNavigate()

  const [employeeId, setEmployeeId] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [reason, setReason] = useState("")

  const [leaves, setLeaves] = useState<LeaveRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [loadingHistory, setLoadingHistory] = useState(false)
  const [error, setError] = useState("")

  const handleApplyLeave = async () => {
    if (!employeeId || !startDate || !endDate || !reason) {
      setError("Please fill all fields")
      return
    }

    if (endDate < startDate) {
      setError("End date cannot be before start date")
      return
    }

    try {
      setError("")
      setLoading(true)

      const newLeave = await applyLeave({
        employeeId: Number(employeeId),
        startDate,
        endDate,
        reason,
        status: "PENDING",
      })

      setLeaves((currentLeaves) => [newLeave, ...currentLeaves])

      setStartDate("")
      setEndDate("")
      setReason("")

      alert("Leave applied successfully!")
    } catch (error) {
      setError("Failed to apply leave")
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

      const data = await getEmployeeLeaves(Number(employeeId))
      setLeaves(data)
    } catch (error) {
      setError("Failed to load leave history")
    } finally {
      setLoadingHistory(false)
    }
  }

  const handleApprove = async (id: number) => {
    try {
      setError("")

      const updatedLeave = await approveLeave(id)

      setLeaves((currentLeaves) =>
        currentLeaves.map((leave) =>
          leave.id === id ? updatedLeave : leave,
        ),
      )
    } catch (error) {
      setError("Failed to approve leave")
    }
  }

  const handleReject = async (id: number) => {
    try {
      setError("")

      const updatedLeave = await rejectLeave(id)

      setLeaves((currentLeaves) =>
        currentLeaves.map((leave) =>
          leave.id === id ? updatedLeave : leave,
        ),
      )
    } catch (error) {
      setError("Failed to reject leave")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="rounded-xl border bg-white p-8 shadow-sm">

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-600">
                Leave Management
              </h1>

              <p className="mt-2 text-gray-600">
                Apply for leave and manage employee leave requests.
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
            <h2 className="text-xl font-semibold text-gray-800">
              Apply Leave
            </h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">

              <div>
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
              </div>

              <div>
                <label
                  htmlFor="startDate"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Start Date
                </label>

                <input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(event) =>
                    setStartDate(event.target.value)
                  }
                  className="w-full rounded-md border bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="endDate"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  End Date
                </label>

                <input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={(event) =>
                    setEndDate(event.target.value)
                  }
                  className="w-full rounded-md border bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="reason"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Reason
                </label>

                <input
                  id="reason"
                  type="text"
                  value={reason}
                  onChange={(event) =>
                    setReason(event.target.value)
                  }
                  placeholder="Enter leave reason"
                  className="w-full rounded-md border bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={handleApplyLeave}
                disabled={loading}
                className="rounded-md bg-green-600 px-5 py-2 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Applying..." : "Apply Leave"}
              </button>

              <button
                onClick={handleLoadHistory}
                disabled={loadingHistory}
                className="rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loadingHistory
                  ? "Loading..."
                  : "View Leave History"}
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
              Leave Records
            </h2>

            {leaves.length === 0 ? (
              <p className="mt-4 text-gray-500">
                No leave records found.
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
                        Start Date
                      </th>

                      <th className="border px-4 py-3 text-left">
                        End Date
                      </th>

                      <th className="border px-4 py-3 text-left">
                        Reason
                      </th>

                      <th className="border px-4 py-3 text-left">
                        Status
                      </th>

                      <th className="border px-4 py-3 text-left">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {leaves.map((leave) => (
                      <tr key={leave.id}>

                        <td className="border px-4 py-3">
                          {leave.id}
                        </td>

                        <td className="border px-4 py-3">
                          {leave.employeeId}
                        </td>

                        <td className="border px-4 py-3">
                          {leave.startDate}
                        </td>

                        <td className="border px-4 py-3">
                          {leave.endDate}
                        </td>

                        <td className="border px-4 py-3">
                          {leave.reason}
                        </td>

                        <td className="border px-4 py-3">
                          {leave.status}
                        </td>

                        <td className="border px-4 py-3">
                          {leave.status === "PENDING" && (
                            <div className="flex gap-2">
                              <button
                                onClick={() =>
                                  handleApprove(leave.id)
                                }
                                className="rounded-md bg-green-600 px-3 py-2 text-sm text-white hover:bg-green-700"
                              >
                                Approve
                              </button>

                              <button
                                onClick={() =>
                                  handleReject(leave.id)
                                }
                                className="rounded-md bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
                              >
                                Reject
                              </button>
                            </div>
                          )}

                          {leave.status !== "PENDING" && (
                            <span className="text-sm text-gray-500">
                              No action
                            </span>
                          )}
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

export default Leave