import { useState } from "react"
import {
  createPayroll,
  getEmployeePayrolls,
  getPayslip,
  type Payroll as PayrollData,
  type Payslip,
} from "@/services/payrollService"

export default function Payroll() {
  const [employeeId, setEmployeeId] = useState("")
  const [basicSalary, setBasicSalary] = useState("")
  const [allowances, setAllowances] = useState("")
  const [deductions, setDeductions] = useState("")
  const [taxDeduction, setTaxDeduction] = useState("")
  const [payMonth, setPayMonth] = useState("")

  const [payrolls, setPayrolls] = useState<PayrollData[]>([])
  const [selectedPayslip, setSelectedPayslip] =
    useState<Payslip | null>(null)

  const [message, setMessage] = useState("")

  const handleCreatePayroll = async () => {
    try {
      const payroll = await createPayroll({
        employeeId: Number(employeeId),
        basicSalary: Number(basicSalary),
        allowances: Number(allowances),
        deductions: Number(deductions),
        taxDeduction: Number(taxDeduction),
        netSalary: 0,
        payMonth,
      })

      setMessage(
        `Payroll created successfully. Net Salary: ₹${payroll.netSalary}`,
      )

      // Employee ID ko clear nahi karenge
      // taaki turant View Payroll use kiya ja sake.
      setBasicSalary("")
      setAllowances("")
      setDeductions("")
      setTaxDeduction("")
      setPayMonth("")
    } catch (error) {
      setMessage("Failed to create payroll")
    }
  }

  const handleViewPayroll = async () => {
    try {
      const data = await getEmployeePayrolls(Number(employeeId))
      setPayrolls(data)
      setSelectedPayslip(null)
      setMessage("")
    } catch (error) {
      setMessage("Failed to fetch payroll")
    }
  }

  const handleViewPayslip = async (payrollId: number) => {
    try {
      const data = await getPayslip(payrollId)

      setSelectedPayslip(data)
      setMessage("")
    } catch (error) {
      setMessage("Failed to fetch payslip")
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-6 text-3xl font-bold">
          Payroll Management
        </h1>

        {/* Create Payroll */}
        <div className="rounded-lg bg-white p-6 shadow">

          <h2 className="mb-4 text-xl font-semibold">
            Create Payroll
          </h2>

          <div className="grid gap-4 md:grid-cols-2">

            <input
              type="number"
              placeholder="Employee ID"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="rounded border p-2"
            />

            <input
              type="number"
              placeholder="Basic Salary"
              value={basicSalary}
              onChange={(e) => setBasicSalary(e.target.value)}
              className="rounded border p-2"
            />

            <input
              type="number"
              placeholder="Allowances"
              value={allowances}
              onChange={(e) => setAllowances(e.target.value)}
              className="rounded border p-2"
            />

            <input
              type="number"
              placeholder="Deductions"
              value={deductions}
              onChange={(e) => setDeductions(e.target.value)}
              className="rounded border p-2"
            />

            <input
              type="number"
              placeholder="Tax Deduction"
              value={taxDeduction}
              onChange={(e) => setTaxDeduction(e.target.value)}
              className="rounded border p-2"
            />

            <input
              type="month"
              value={payMonth}
              onChange={(e) => setPayMonth(e.target.value)}
              className="rounded border p-2"
            />

          </div>

          <div className="mt-4 flex gap-3">

            <button
              onClick={handleCreatePayroll}
              className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Create Payroll
            </button>

            <button
              onClick={handleViewPayroll}
              className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
            >
              View Payroll
            </button>

          </div>

          {message && (
            <p className="mt-4 rounded bg-gray-100 p-3">
              {message}
            </p>
          )}

        </div>

        {/* Payroll History */}
        {payrolls.length > 0 && (
          <div className="mt-6 overflow-x-auto rounded-lg bg-white p-6 shadow">

            <h2 className="mb-4 text-xl font-semibold">
              Payroll History
            </h2>

            <table className="w-full border-collapse">

              <thead>
                <tr className="border-b text-left">

                  <th className="p-3">ID</th>

                  <th className="p-3">
                    Employee ID
                  </th>

                  <th className="p-3">
                    Basic Salary
                  </th>

                  <th className="p-3">
                    Allowances
                  </th>

                  <th className="p-3">
                    Deductions
                  </th>

                  <th className="p-3">
                    Tax Deduction
                  </th>

                  <th className="p-3">
                    Net Salary
                  </th>

                  <th className="p-3">
                    Month
                  </th>

                  <th className="p-3">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>

                {payrolls.map((payroll) => (

                  <tr
                    key={payroll.id}
                    className="border-b"
                  >

                    <td className="p-3">
                      {payroll.id}
                    </td>

                    <td className="p-3">
                      {payroll.employeeId}
                    </td>

                    <td className="p-3">
                      ₹{payroll.basicSalary}
                    </td>

                    <td className="p-3">
                      ₹{payroll.allowances}
                    </td>

                    <td className="p-3">
                      ₹{payroll.deductions}
                    </td>

                    <td className="p-3">
                      ₹{payroll.taxDeduction ?? 0}
                    </td>

                    <td className="p-3 font-semibold">
                      ₹{payroll.netSalary}
                    </td>

                    <td className="p-3">
                      {payroll.payMonth}
                    </td>

                    <td className="p-3">

                      <button
                        onClick={() =>
                          handleViewPayslip(payroll.id)
                        }
                        className="rounded bg-purple-600 px-3 py-2 text-sm text-white hover:bg-purple-700"
                      >
                        View Payslip
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        )}

        {/* Payslip */}
        {selectedPayslip && (
          <div className="mt-6 rounded-lg bg-white p-6 shadow">

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-2xl font-bold">
                Payslip
              </h2>

              <button
                onClick={() => setSelectedPayslip(null)}
                className="rounded bg-gray-600 px-3 py-2 text-sm text-white hover:bg-gray-700"
              >
                Close
              </button>

            </div>

            <div className="grid gap-4 md:grid-cols-2">

              <div className="rounded border p-4">
                <p className="text-sm text-gray-500">
                  Payroll ID
                </p>
                <p className="font-semibold">
                  {selectedPayslip.payrollId}
                </p>
              </div>

              <div className="rounded border p-4">
                <p className="text-sm text-gray-500">
                  Employee ID
                </p>
                <p className="font-semibold">
                  {selectedPayslip.employeeId}
                </p>
              </div>

              <div className="rounded border p-4">
                <p className="text-sm text-gray-500">
                  Pay Month
                </p>
                <p className="font-semibold">
                  {selectedPayslip.payMonth}
                </p>
              </div>

              <div className="rounded border p-4">
                <p className="text-sm text-gray-500">
                  Basic Salary
                </p>
                <p className="font-semibold">
                  ₹{selectedPayslip.basicSalary}
                </p>
              </div>

              <div className="rounded border p-4">
                <p className="text-sm text-gray-500">
                  Allowances
                </p>
                <p className="font-semibold">
                  ₹{selectedPayslip.allowances}
                </p>
              </div>

              <div className="rounded border p-4">
                <p className="text-sm text-gray-500">
                  Deductions
                </p>
                <p className="font-semibold">
                  ₹{selectedPayslip.deductions}
                </p>
              </div>

              <div className="rounded border p-4">
                <p className="text-sm text-gray-500">
                  Tax Deduction
                </p>
                <p className="font-semibold">
                  ₹{selectedPayslip.taxDeduction}
                </p>
              </div>

              <div className="rounded border p-4">
                <p className="text-sm text-gray-500">
                  Net Salary
                </p>
                <p className="text-xl font-bold">
                  ₹{selectedPayslip.netSalary}
                </p>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  )
}