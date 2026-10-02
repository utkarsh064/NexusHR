const API_BASE_URL = "http://localhost:8083"

export interface Payroll {
  id: number
  employeeId: number
  basicSalary: number
  allowances: number
  deductions: number
  taxDeduction: number
  netSalary: number
  payMonth: string
}

export interface CreatePayrollRequest {
  employeeId: number
  basicSalary: number
  allowances: number
  deductions: number
  taxDeduction: number
  netSalary: number
  payMonth: string
}

export interface Payslip {
  payrollId: number
  employeeId: number
  payMonth: string
  basicSalary: number
  allowances: number
  deductions: number
  taxDeduction: number
  netSalary: number
}

export async function createPayroll(
  payroll: CreatePayrollRequest,
): Promise<Payroll> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(`${API_BASE_URL}/payrolls`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payroll),
  })

  if (!response.ok) {
    throw new Error("Failed to create payroll")
  }

  return response.json()
}

export async function getAllPayrolls(): Promise<Payroll[]> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(`${API_BASE_URL}/payrolls`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    throw new Error("Failed to fetch payrolls")
  }

  return response.json()
}

export async function getEmployeePayrolls(
  employeeId: number,
): Promise<Payroll[]> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/payrolls/employee/${employeeId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to fetch employee payrolls")
  }

  return response.json()
}

export async function getPayslip(
  payrollId: number,
): Promise<Payslip> {
  const accessToken = localStorage.getItem("accessToken")

  const response = await fetch(
    `${API_BASE_URL}/payrolls/${payrollId}/payslip`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  )

  if (!response.ok) {
    throw new Error("Failed to fetch payslip")
  }

  return response.json()
}