const API_BASE_URL = "http://localhost:8082"

export interface Employee {
  id: number
  firstName: string
  lastName: string
  email: string
  phone?: string
  department?: string
  designation?: string
}

export async function getEmployees(): Promise<Employee[]> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(`${API_BASE_URL}/employees`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    throw new Error("Failed to fetch employees")
  }

  return response.json()
}

export async function createEmployee(
  employee: Omit<Employee, "id">
): Promise<Employee> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(`${API_BASE_URL}/employees`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  })

  if (!response.ok) {
    throw new Error("Failed to create employee")
  }

  return response.json()
}

export async function deleteEmployee(id: number): Promise<void> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    throw new Error("Failed to delete employee")
  }
}
export async function updateEmployee(
  id: number,
  employee: Omit<Employee, "id">
): Promise<Employee> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  })

  if (!response.ok) {
    throw new Error("Failed to update employee")
  }

  return response.json()
}
export async function getEmployeeById(
  id: number
): Promise<Employee> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/employees/${id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    }
  )

  if (!response.ok) {
    throw new Error("Failed to fetch employee")
  }

  return response.json()
}