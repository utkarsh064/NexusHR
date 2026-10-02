import { useState } from "react"
import {
  createPerformance,
  getEmployeePerformances,
  updatePerformance,
  deletePerformance,
  type Performance as PerformanceData,
} from "@/services/performanceService"

export default function Performance() {
  const [employeeId, setEmployeeId] = useState("")
  const [reviewPeriod, setReviewPeriod] = useState("")
  const [goals, setGoals] = useState("")
  const [reviewComments, setReviewComments] = useState("")
  const [rating, setRating] = useState("")
  const [feedback, setFeedback] = useState("")

  const [performances, setPerformances] =
    useState<PerformanceData[]>([])

  const [editingId, setEditingId] =
    useState<number | null>(null)

  const [message, setMessage] = useState("")

  const handleCreatePerformance = async () => {
    try {
      const performance = await createPerformance({
        employeeId: Number(employeeId),
        reviewPeriod,
        goals,
        reviewComments,
        rating: Number(rating),
        feedback,
      })

      setMessage(
        `Performance created successfully. ID: ${performance.id}`,
      )

      setReviewPeriod("")
      setGoals("")
      setReviewComments("")
      setRating("")
      setFeedback("")
    } catch (error) {
      setMessage("Failed to create performance")
    }
  }

  const handleViewPerformance = async () => {
    try {
      const data = await getEmployeePerformances(
        Number(employeeId),
      )

      setPerformances(data)
      setMessage("")
    } catch (error) {
      setMessage("Failed to fetch performance records")
    }
  }

  const handleEditPerformance = (
    performance: PerformanceData,
  ) => {
    setEditingId(performance.id)

    setEmployeeId(String(performance.employeeId))
    setReviewPeriod(performance.reviewPeriod)
    setGoals(performance.goals)
    setReviewComments(performance.reviewComments)
    setRating(String(performance.rating))
    setFeedback(performance.feedback)

    setMessage("Editing performance review")
  }

  const handleUpdatePerformance = async () => {
    if (editingId === null) {
      return
    }

    try {
      const updatedPerformance = await updatePerformance(
        editingId,
        {
          employeeId: Number(employeeId),
          reviewPeriod,
          goals,
          reviewComments,
          rating: Number(rating),
          feedback,
        },
      )

      setPerformances((currentPerformances) =>
        currentPerformances.map((performance) =>
          performance.id === editingId
            ? updatedPerformance
            : performance,
        ),
      )

      setMessage(
        "Performance updated successfully",
      )

      setEditingId(null)

      setReviewPeriod("")
      setGoals("")
      setReviewComments("")
      setRating("")
      setFeedback("")
    } catch (error) {
      setMessage("Failed to update performance")
    }
  }

  const handleCancelEdit = () => {
    setEditingId(null)

    setReviewPeriod("")
    setGoals("")
    setReviewComments("")
    setRating("")
    setFeedback("")

    setMessage("")
  }

  const handleDeletePerformance = async (id: number) => {
    try {
      await deletePerformance(id)

      setPerformances((previous) =>
        previous.filter(
          (performance) => performance.id !== id,
        ),
      )

      setMessage(
        "Performance deleted successfully",
      )
    } catch (error) {
      setMessage("Failed to delete performance")
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-6 text-3xl font-bold">
          Performance Management
        </h1>

        {/* Performance Form */}
        <div className="rounded-lg bg-white p-6 shadow">

          <h2 className="mb-4 text-xl font-semibold">
            {editingId !== null
              ? "Edit Performance Review"
              : "Create Performance Review"}
          </h2>

          <div className="grid gap-4 md:grid-cols-2">

            <input
              type="number"
              placeholder="Employee ID"
              value={employeeId}
              onChange={(e) =>
                setEmployeeId(e.target.value)
              }
              className="rounded border p-2"
            />

            <input
              type="text"
              placeholder="Review Period"
              value={reviewPeriod}
              onChange={(e) =>
                setReviewPeriod(e.target.value)
              }
              className="rounded border p-2"
            />

            <textarea
              placeholder="Goals"
              value={goals}
              onChange={(e) =>
                setGoals(e.target.value)
              }
              className="rounded border p-2"
            />

            <textarea
              placeholder="Review Comments"
              value={reviewComments}
              onChange={(e) =>
                setReviewComments(e.target.value)
              }
              className="rounded border p-2"
            />

            <input
              type="number"
              min="1"
              max="5"
              placeholder="Rating (1-5)"
              value={rating}
              onChange={(e) =>
                setRating(e.target.value)
              }
              className="rounded border p-2"
            />

            <textarea
              placeholder="Feedback"
              value={feedback}
              onChange={(e) =>
                setFeedback(e.target.value)
              }
              className="rounded border p-2"
            />

          </div>

          <div className="mt-4 flex flex-wrap gap-3">

            {editingId === null ? (
              <button
                onClick={handleCreatePerformance}
                className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                Create Review
              </button>
            ) : (
              <>
                <button
                  onClick={handleUpdatePerformance}
                  className="rounded bg-orange-600 px-4 py-2 text-white hover:bg-orange-700"
                >
                  Update Review
                </button>

                <button
                  onClick={handleCancelEdit}
                  className="rounded bg-gray-600 px-4 py-2 text-white hover:bg-gray-700"
                >
                  Cancel
                </button>
              </>
            )}

            <button
              onClick={handleViewPerformance}
              className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
            >
              View Performance
            </button>

          </div>

          {message && (
            <p className="mt-4 rounded bg-gray-100 p-3">
              {message}
            </p>
          )}

        </div>

        {/* Performance History */}
        {performances.length > 0 && (
          <div className="mt-6 overflow-x-auto rounded-lg bg-white p-6 shadow">

            <h2 className="mb-4 text-xl font-semibold">
              Performance History
            </h2>

            <table className="w-full border-collapse">

              <thead>
                <tr className="border-b text-left">

                  <th className="p-3">
                    ID
                  </th>

                  <th className="p-3">
                    Employee ID
                  </th>

                  <th className="p-3">
                    Review Period
                  </th>

                  <th className="p-3">
                    Goals
                  </th>

                  <th className="p-3">
                    Rating
                  </th>

                  <th className="p-3">
                    Feedback
                  </th>

                  <th className="p-3">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>

                {performances.map((performance) => (

                  <tr
                    key={performance.id}
                    className="border-b"
                  >

                    <td className="p-3">
                      {performance.id}
                    </td>

                    <td className="p-3">
                      {performance.employeeId}
                    </td>

                    <td className="p-3">
                      {performance.reviewPeriod}
                    </td>

                    <td className="p-3">
                      {performance.goals}
                    </td>

                    <td className="p-3 font-semibold">
                      {performance.rating}/5
                    </td>

                    <td className="p-3">
                      {performance.feedback}
                    </td>

                    <td className="p-3">

                      <button
                        onClick={() =>
                          handleEditPerformance(
                            performance,
                          )
                        }
                        className="mr-2 rounded bg-yellow-500 px-3 py-2 text-sm text-white hover:bg-yellow-600"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDeletePerformance(
                            performance.id,
                          )
                        }
                        className="rounded bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
                      >
                        Delete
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
  )
}