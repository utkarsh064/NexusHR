import { useEffect, useState } from "react"

const API_BASE_URL = "http://localhost:8082"

interface AdminAnalytics {
  totalEmployees: number
  totalDepartments: number
  presentEmployees: number
  pendingLeaves: number
  totalPerformanceReviews: number
  averagePerformanceRating: number
  highAttritionRiskEmployees: number
  averageEngagementScore: number
}

function AdminDashboard() {
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const accessToken = localStorage.getItem("accessToken")

        const response = await fetch(
          `${API_BASE_URL}/admin/analytics`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
          },
        )

        if (!response.ok) {
          throw new Error("Failed to fetch admin analytics")
        }

        const data: AdminAnalytics = await response.json()

        setAnalytics(data)
      } catch (err) {
        console.error(err)
        setError("Unable to load admin analytics")
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen p-8">
        <h1 className="text-2xl font-bold">
          Loading Admin Dashboard...
        </h1>
      </div>
    )
  }

  if (error || !analytics) {
    return (
      <div className="min-h-screen p-8">
        <h1 className="text-2xl font-bold text-red-600">
          {error || "No analytics data available"}
        </h1>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Workforce analytics and organization overview
        </p>
      </div>

      {/* Main Metrics */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">

        {/* Total Employees */}
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-gray-500">
            Total Employees
          </p>

          <p className="mt-2 text-3xl font-bold text-gray-900">
            {analytics.totalEmployees}
          </p>
        </div>

        {/* Departments */}
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-gray-500">
            Departments
          </p>

          <p className="mt-2 text-3xl font-bold text-gray-900">
            {analytics.totalDepartments}
          </p>
        </div>

        {/* Present Employees */}
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-gray-500">
            Present Today
          </p>

          <p className="mt-2 text-3xl font-bold text-gray-900">
            {analytics.presentEmployees}
          </p>
        </div>

        {/* Pending Leaves */}
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-gray-500">
            Pending Leaves
          </p>

          <p className="mt-2 text-3xl font-bold text-gray-900">
            {analytics.pendingLeaves}
          </p>
        </div>

      </div>

      {/* Performance & AI Analytics */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">

        {/* Performance Reviews */}
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-gray-500">
            Performance Reviews
          </p>

          <p className="mt-2 text-3xl font-bold text-gray-900">
            {analytics.totalPerformanceReviews}
          </p>
        </div>

        {/* Average Rating */}
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-gray-500">
            Average Performance
          </p>

          <p className="mt-2 text-3xl font-bold text-gray-900">
            {analytics.averagePerformanceRating.toFixed(1)}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            out of 5
          </p>
        </div>

        {/* Attrition Risk */}
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-gray-500">
            High Attrition Risk
          </p>

          <p className="mt-2 text-3xl font-bold text-red-600">
            {analytics.highAttritionRiskEmployees}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            employees
          </p>
        </div>

        {/* Engagement */}
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-gray-500">
            Average Engagement
          </p>

          <p className="mt-2 text-3xl font-bold text-gray-900">
            {analytics.averageEngagementScore.toFixed(1)}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            out of 100
          </p>
        </div>

      </div>

      {/* Workforce Overview */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow">

        <h2 className="text-xl font-bold text-gray-900">
          Workforce Overview
        </h2>

        <div className="mt-6 space-y-5">

          {/* Attendance */}
          <div>
            <div className="mb-2 flex justify-between">
              <span className="text-sm font-medium text-gray-600">
                Today's Attendance
              </span>

              <span className="text-sm font-semibold">
                {analytics.presentEmployees} /{" "}
                {analytics.totalEmployees}
              </span>
            </div>

            <div className="h-3 w-full rounded-full bg-gray-200">
              <div
                className="h-3 rounded-full bg-green-500"
                style={{
                  width:
                    analytics.totalEmployees > 0
                      ? `${Math.min(
                          (analytics.presentEmployees /
                            analytics.totalEmployees) *
                            100,
                          100,
                        )}%`
                      : "0%",
                }}
              />
            </div>
          </div>

          {/* Engagement */}
          <div>
            <div className="mb-2 flex justify-between">
              <span className="text-sm font-medium text-gray-600">
                Employee Engagement
              </span>

              <span className="text-sm font-semibold">
                {analytics.averageEngagementScore.toFixed(1)}%
              </span>
            </div>

            <div className="h-3 w-full rounded-full bg-gray-200">
              <div
                className="h-3 rounded-full bg-blue-500"
                style={{
                  width: `${Math.min(
                    analytics.averageEngagementScore,
                    100,
                  )}%`,
                }}
              />
            </div>
          </div>

          {/* Performance */}
          <div>
            <div className="mb-2 flex justify-between">
              <span className="text-sm font-medium text-gray-600">
                Performance Rating
              </span>

              <span className="text-sm font-semibold">
                {analytics.averagePerformanceRating.toFixed(1)} / 5
              </span>
            </div>

            <div className="h-3 w-full rounded-full bg-gray-200">
              <div
                className="h-3 rounded-full bg-purple-500"
                style={{
                  width: `${Math.min(
                    (analytics.averagePerformanceRating / 5) *
                      100,
                    100,
                  )}%`,
                }}
              />
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default AdminDashboard