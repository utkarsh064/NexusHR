import { useEffect, useState } from "react"

import {
  getEmployees,
  type Employee,
} from "@/services/employeeService"

import { getAttendanceCount } from "@/services/attendanceService"

import { getPendingLeaveCount } from "@/services/leaveService"

import { getPerformanceCount } from "@/services/performanceService"

import {
  getAttritionInsight,
  getSkillGapAnalysis,
  getEngagementScore,
  type AttritionInsight,
  type SkillGapResponse,
  type EngagementScoreResponse,
} from "@/services/aiService"


function ManagerDashboard() {

  const [employees, setEmployees] = useState<Employee[]>([])

  const [loading, setLoading] = useState(true)

  const [attendanceCount, setAttendanceCount] = useState(0)

  const [pendingLeaveCount, setPendingLeaveCount] = useState(0)

  const [performanceCount, setPerformanceCount] = useState(0)

  const [attritionInsights, setAttritionInsights] = useState<
    Record<number, AttritionInsight>
  >({})

  const [skillGapInsights, setSkillGapInsights] = useState<
    Record<number, SkillGapResponse>
  >({})

  const [engagementInsights, setEngagementInsights] = useState<
    Record<number, EngagementScoreResponse>
  >({})


  useEffect(() => {

    const loadEmployees = async () => {

      try {

        const employeeData = await getEmployees()

        setEmployees(employeeData)


        // ==========================================
        // Attendance
        // ==========================================

        const attendanceCounts = await Promise.all(
          employeeData.map((employee) =>
            getAttendanceCount(employee.id)
          )
        )

        const totalAttendance =
          attendanceCounts.reduce(
            (total, count) => total + count,
            0
          )

        setAttendanceCount(totalAttendance)


        // ==========================================
        // Pending Leave
        // ==========================================

        const leaveCounts = await Promise.all(
          employeeData.map((employee) =>
            getPendingLeaveCount(employee.id)
          )
        )

        const totalPendingLeaves =
          leaveCounts.reduce(
            (total, count) => total + count,
            0
          )

        setPendingLeaveCount(totalPendingLeaves)


        // ==========================================
        // Performance
        // ==========================================

        const totalPerformanceReviews =
          await getPerformanceCount()

        setPerformanceCount(
          totalPerformanceReviews
        )


        // ==========================================
        // AI ATTRITION ANALYSIS
        // ==========================================

        const attritionResults =
          await Promise.all(
            employeeData.map(async (employee) => {

              try {

                const insight =
                  await getAttritionInsight(
                    employee.id
                  )

                return {
                  employeeId: employee.id,
                  insight: insight,
                }

              } catch (error) {

                console.error(
                  `Failed to load attrition insight for employee ${employee.id}`,
                  error
                )

                return null
              }
            })
          )


        const insightMap:
          Record<number, AttritionInsight> = {}


        attritionResults.forEach((result) => {

          if (result) {

            insightMap[result.employeeId] =
              result.insight

          }

        })


        setAttritionInsights(
          insightMap
        )


        // ==========================================
        // AI SKILL GAP ANALYSIS
        // ==========================================

        const skillGapResults =
          await Promise.all(
            employeeData.map(async (employee) => {

              try {

                const insight =
                  await getSkillGapAnalysis(
                    employee.id
                  )

                return {
                  employeeId: employee.id,
                  insight: insight,
                }

              } catch (error) {

                console.error(
                  `Failed to load skill gap analysis for employee ${employee.id}`,
                  error
                )

                return null
              }
            })
          )


        const skillGapMap:
          Record<number, SkillGapResponse> = {}


        skillGapResults.forEach((result) => {

          if (result) {

            skillGapMap[result.employeeId] =
              result.insight

          }

        })


        setSkillGapInsights(
          skillGapMap
        )


        // ==========================================
        // AI ENGAGEMENT SCORE
        // ==========================================

        const engagementResults =
          await Promise.all(
            employeeData.map(async (employee) => {

              try {

                const insight =
                  await getEngagementScore(
                    employee.id
                  )

                return {
                  employeeId: employee.id,
                  insight: insight,
                }

              } catch (error) {

                console.error(
                  `Failed to load engagement score for employee ${employee.id}`,
                  error
                )

                return null
              }
            })
          )


        const engagementMap:
          Record<number, EngagementScoreResponse> = {}


        engagementResults.forEach((result) => {

          if (result) {

            engagementMap[result.employeeId] =
              result.insight

          }

        })


        setEngagementInsights(
          engagementMap
        )


      } catch (error) {

        console.error(
          "Failed to load manager dashboard",
          error
        )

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


          {/* ==========================================
              HEADER
          ========================================== */}

          <div>

            <h1 className="text-3xl font-bold text-blue-600">
              Manager Dashboard
            </h1>

            <p className="mt-2 text-gray-600">
              Manage your team and monitor workforce activities.
            </p>

          </div>


          {/* ==========================================
              DASHBOARD METRICS
          ========================================== */}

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


          {/* ==========================================
              AI WORKFORCE INSIGHTS
          ========================================== */}

          <div className="mt-10">

            <h2 className="text-2xl font-semibold text-gray-800">
              AI Workforce Insights
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Attrition, skill gap and engagement analysis based on workforce data.
            </p>


            {employees.length === 0 ? (

              <p className="mt-6 text-gray-500">
                No employee data available for AI analysis.
              </p>

            ) : (

              <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">

                {employees.map((employee) => {

                  const insight =
                    attritionInsights[employee.id]

                  const skillGap =
                    skillGapInsights[employee.id]

                  const engagement =
                    engagementInsights[employee.id]


                  return (

                    <div
                      key={employee.id}
                      className="rounded-xl border bg-gray-50 p-6 shadow-sm"
                    >

                      {/* Employee */}

                      <div className="flex items-start justify-between">

                        <div>

                          <h3 className="text-lg font-semibold text-gray-800">

                            {employee.firstName}{" "}
                            {employee.lastName}

                          </h3>

                          <p className="text-sm text-gray-500">

                            {employee.designation || "Employee"}

                          </p>

                        </div>


                        {/* Attrition Risk Level */}

                        {insight ? (

                          <span
                            className={`rounded-full px-3 py-1 text-sm font-semibold ${
                              insight.riskLevel === "HIGH"
                                ? "bg-red-100 text-red-700"
                                : insight.riskLevel === "MEDIUM"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-green-100 text-green-700"
                            }`}
                          >

                            {insight.riskLevel}

                          </span>

                        ) : (

                          <span className="rounded-full bg-gray-200 px-3 py-1 text-sm text-gray-600">
                            Loading...
                          </span>

                        )}

                      </div>


                      {/* ==========================================
                          ATTRITION DETAILS
                      ========================================== */}

                      {insight && (

                        <div className="mt-5 space-y-4">


                          {/* Risk Score */}

                          <div>

                            <div className="flex justify-between">

                              <p className="text-sm font-medium text-gray-600">
                                Attrition Risk Score
                              </p>

                              <p className="text-sm font-bold text-gray-800">
                                {insight.riskScore.toFixed(1)}
                              </p>

                            </div>


                            <div className="mt-2 h-2 w-full rounded-full bg-gray-200">

                              <div
                                className={`h-2 rounded-full ${
                                  insight.riskLevel === "HIGH"
                                    ? "bg-red-500"
                                    : insight.riskLevel === "MEDIUM"
                                      ? "bg-yellow-500"
                                      : "bg-green-500"
                                }`}
                                style={{
                                  width: `${Math.min(
                                    insight.riskScore,
                                    100
                                  )}%`,
                                }}
                              />

                            </div>

                          </div>


                          {/* Reason */}

                          <div>

                            <p className="text-sm font-medium text-gray-600">
                              Risk Reason
                            </p>

                            <p className="mt-1 text-sm text-gray-700">
                              {insight.riskReason}
                            </p>

                          </div>


                          {/* Recommendation */}

                          <div>

                            <p className="text-sm font-medium text-gray-600">
                              Recommendation
                            </p>

                            <p className="mt-1 text-sm text-gray-700">
                              {insight.recommendation}
                            </p>

                          </div>

                        </div>

                      )}


                      {/* ==========================================
                          SKILL GAP ANALYSIS
                      ========================================== */}

                      {skillGap && (

                        <div className="mt-6 border-t pt-5">

                          <h4 className="text-lg font-semibold text-gray-800">
                            Skill Gap Analysis
                          </h4>


                          {/* Current Skills */}

                          <div className="mt-4">

                            <p className="text-sm font-medium text-gray-600">
                              Current Skills
                            </p>

                            <div className="mt-2 flex flex-wrap gap-2">

                              {skillGap.currentSkills.map(
                                (skill) => (

                                  <span
                                    key={skill}
                                    className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
                                  >
                                    {skill}
                                  </span>

                                )
                              )}

                            </div>

                          </div>


                          {/* Required Skills */}

                          <div className="mt-4">

                            <p className="text-sm font-medium text-gray-600">
                              Required Skills
                            </p>

                            <div className="mt-2 flex flex-wrap gap-2">

                              {skillGap.requiredSkills.map(
                                (skill) => (

                                  <span
                                    key={skill}
                                    className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700"
                                  >
                                    {skill}
                                  </span>

                                )
                              )}

                            </div>

                          </div>


                          {/* Missing Skills */}

                          <div className="mt-4">

                            <p className="text-sm font-medium text-gray-600">
                              Missing Skills
                            </p>

                            <div className="mt-2 flex flex-wrap gap-2">

                              {skillGap.missingSkills.length === 0 ? (

                                <span className="text-sm text-green-600">
                                  No skill gap identified.
                                </span>

                              ) : (

                                skillGap.missingSkills.map(
                                  (skill) => (

                                    <span
                                      key={skill}
                                      className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700"
                                    >
                                      {skill}
                                    </span>

                                  )
                                )

                              )}

                            </div>

                          </div>


                          {/* Recommendations */}

                          <div className="mt-4">

                            <p className="text-sm font-medium text-gray-600">
                              Learning Recommendations
                            </p>

                            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">

                              {skillGap.recommendations.map(
                                (recommendation, index) => (

                                  <li key={index}>
                                    {recommendation}
                                  </li>

                                )
                              )}

                            </ul>

                          </div>

                        </div>

                      )}


                      {/* ==========================================
                          ENGAGEMENT SCORE
                      ========================================== */}

                      {engagement && (

                        <div className="mt-6 border-t pt-5">

                          <div className="flex items-center justify-between">

                            <h4 className="text-lg font-semibold text-gray-800">
                              Employee Engagement
                            </h4>

                            <span
                              className={`rounded-full px-3 py-1 text-sm font-semibold ${
                                engagement.engagementLevel === "HIGH"
                                  ? "bg-green-100 text-green-700"
                                  : engagement.engagementLevel === "MEDIUM"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-red-100 text-red-700"
                              }`}
                            >
                              {engagement.engagementLevel}
                            </span>

                          </div>


                          {/* Engagement Score */}

                          <div className="mt-4">

                            <div className="flex justify-between">

                              <p className="text-sm font-medium text-gray-600">
                                Engagement Score
                              </p>

                              <p className="text-sm font-bold text-gray-800">
                                {engagement.engagementScore.toFixed(1)}
                              </p>

                            </div>


                            <div className="mt-2 h-2 w-full rounded-full bg-gray-200">

                              <div
                                className={`h-2 rounded-full ${
                                  engagement.engagementLevel === "HIGH"
                                    ? "bg-green-500"
                                    : engagement.engagementLevel === "MEDIUM"
                                      ? "bg-yellow-500"
                                      : "bg-red-500"
                                }`}
                                style={{
                                  width: `${Math.min(
                                    engagement.engagementScore,
                                    100
                                  )}%`,
                                }}
                              />

                            </div>

                          </div>


                          {/* Engagement Reason */}

                          <div className="mt-4">

                            <p className="text-sm font-medium text-gray-600">
                              Engagement Reason
                            </p>

                            <p className="mt-1 text-sm text-gray-700">
                              {engagement.engagementReason}
                            </p>

                          </div>


                          {/* Engagement Recommendation */}

                          <div className="mt-4">

                            <p className="text-sm font-medium text-gray-600">
                              Recommendation
                            </p>

                            <p className="mt-1 text-sm text-gray-700">
                              {engagement.recommendation}
                            </p>

                          </div>

                        </div>

                      )}

                    </div>

                  )

                })}

              </div>

            )}

          </div>


          {/* ==========================================
              MY TEAM
          ========================================== */}

          <div className="mt-10">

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
                          {employee.firstName}{" "}
                          {employee.lastName}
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