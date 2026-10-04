const API_BASE_URL = "http://localhost:8082"

export interface AttritionInsight {
  employeeId: number
  riskScore: number
  riskLevel: string
  riskReason: string
  recommendation: string
}

export interface SkillGapResponse {
  employeeId: number
  currentSkills: string[]
  requiredSkills: string[]
  missingSkills: string[]
  recommendations: string[]
}

export interface EngagementScoreResponse {
  employeeId: number
  engagementScore: number
  engagementLevel: string
  engagementReason: string
  recommendation: string
}

export async function getAttritionInsight(
  employeeId: number,
): Promise<AttritionInsight> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/ai/attrition/${employeeId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to fetch attrition insight")
  }

  return response.json()
}

export async function getSkillGapAnalysis(
  employeeId: number,
): Promise<SkillGapResponse> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/ai/skill-gap/${employeeId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to fetch skill gap analysis")
  }

  return response.json()
}

export async function getEngagementScore(
  employeeId: number,
): Promise<EngagementScoreResponse> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/ai/engagement/${employeeId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to fetch engagement score")
  }

  return response.json()
}