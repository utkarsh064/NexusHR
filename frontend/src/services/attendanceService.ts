const API_BASE_URL = "http://localhost:8082"

export interface Attendance {
  id: number
  employeeId: number
  attendanceDate: string
  checkInTime?: string
  checkOutTime?: string
  status: string
}

export async function checkIn(
  employeeId: number
): Promise<Attendance> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/attendance/check-in/${employeeId}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    }
  )

  if (!response.ok) {
    throw new Error("Failed to check in")
  }

  return response.json()
}

export async function checkOut(
  employeeId: number
): Promise<Attendance> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/attendance/check-out/${employeeId}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    }
  )

  if (!response.ok) {
    throw new Error("Failed to check out")
  }

  return response.json()
}

export async function getEmployeeAttendance(
  employeeId: number
): Promise<Attendance[]> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/attendance/employee/${employeeId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    }
  )

  if (!response.ok) {
    throw new Error("Failed to fetch attendance")
  }

  return response.json()
}
export async function getAttendanceCount(
  employeeId: number,
): Promise<number> {
  const attendance = await getEmployeeAttendance(employeeId)

  return attendance.filter(
    (record) => record.status === "PRESENT",
  ).length
}