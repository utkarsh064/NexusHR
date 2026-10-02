const API_BASE_URL = "http://localhost:8082"

export interface Performance {
  id: number
  employeeId: number
  reviewPeriod: string
  goals: string
  reviewComments: string
  rating: number
  feedback: string
}

export interface CreatePerformanceRequest {
  employeeId: number
  reviewPeriod: string
  goals: string
  reviewComments: string
  rating: number
  feedback: string
}

export async function createPerformance(
  performance: CreatePerformanceRequest,
): Promise<Performance> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(`${API_BASE_URL}/performances`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(performance),
  })

  if (!response.ok) {
    throw new Error("Failed to create performance")
  }

  return response.json()
}

export async function getEmployeePerformances(
  employeeId: number,
): Promise<Performance[]> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/performances/employee/${employeeId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to fetch performances")
  }

  return response.json()
}

export async function getAllPerformances(): Promise<Performance[]> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/performances`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to fetch all performances")
  }

  return response.json()
}

export async function getPerformanceCount(): Promise<number> {
  const performances = await getAllPerformances()

  return performances.length
}

export async function updatePerformance(
  id: number,
  performance: CreatePerformanceRequest,
): Promise<Performance> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/performances/${id}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(performance),
    },
  )

  if (!response.ok) {
    throw new Error("Failed to update performance")
  }

  return response.json()
}

export async function deletePerformance(
  id: number,
): Promise<void> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/performances/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to delete performance")
  }
}