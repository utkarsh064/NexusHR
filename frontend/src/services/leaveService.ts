const API_BASE_URL = "http://localhost:8082"

export interface Leave {
  id: number
  employeeId: number
  startDate: string
  endDate: string
  reason: string
  status: string
}

export interface ApplyLeaveRequest {
  employeeId: number
  startDate: string
  endDate: string
  reason: string
  status: string
}

export async function applyLeave(
  leave: ApplyLeaveRequest,
): Promise<Leave> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(`${API_BASE_URL}/leaves`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(leave),
  })

  if (!response.ok) {
    throw new Error("Failed to apply leave")
  }

  return response.json()
}

export async function getEmployeeLeaves(
  employeeId: number,
): Promise<Leave[]> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/leaves/employee/${employeeId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to fetch employee leaves")
  }

  return response.json()
}

export async function getAllLeaves(): Promise<Leave[]> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(`${API_BASE_URL}/leaves`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    throw new Error("Failed to fetch leaves")
  }

  return response.json()
}

export async function approveLeave(id: number): Promise<Leave> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/leaves/${id}/approve`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to approve leave")
  }

  return response.json()
}

export async function rejectLeave(id: number): Promise<Leave> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/leaves/${id}/reject`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to reject leave")
  }

  return response.json()
}
export async function getPendingLeaveCount(
  employeeId: number,
): Promise<number> {
  const leaves = await getEmployeeLeaves(employeeId)

  return leaves.filter(
    (leave) => leave.status === "PENDING",
  ).length
}