import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import {
  getEmployeeById,
  updateEmployee,
} from "@/services/employeeService"

function EditEmployeeForm() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [department, setDepartment] = useState("")
  const [designation, setDesignation] = useState("")

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const loadEmployee = async () => {
      if (!id) {
        setError("Employee ID is missing")
        setLoading(false)
        return
      }

      try {
        const employee = await getEmployeeById(Number(id))

        setFirstName(employee.firstName)
        setLastName(employee.lastName)
        setEmail(employee.email)
        setPhone(employee.phone || "")
        setDepartment(employee.department || "")
        setDesignation(employee.designation || "")
      } catch (error) {
        setError("Failed to load employee")
      } finally {
        setLoading(false)
      }
    }

    loadEmployee()
  }, [id])

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    if (!id) {
      setError("Employee ID is missing")
      return
    }

    setError("")
    setSaving(true)

    try {
      await updateEmployee(Number(id), {
        firstName,
        lastName,
        email,
        phone,
        department,
        designation,
      })

      alert("Employee updated successfully!")

      navigate("/dashboard")
    } catch (error) {
      setError("Failed to update employee")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-600">
          Loading employee...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl rounded-xl border bg-white p-8 shadow-sm">

        <h1 className="text-3xl font-bold text-blue-600">
          Edit Employee
        </h1>

        <p className="mt-2 text-gray-600">
          Update employee details
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <div>
            <label className="mb-2 block text-sm font-medium">
              First Name
            </label>

            <input
              type="text"
              value={firstName}
              onChange={(event) =>
                setFirstName(event.target.value)
              }
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Last Name
            </label>

            <input
              type="text"
              value={lastName}
              onChange={(event) =>
                setLastName(event.target.value)
              }
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Phone
            </label>

            <input
              type="text"
              value={phone}
              onChange={(event) =>
                setPhone(event.target.value)
              }
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Department
            </label>

            <input
              type="text"
              value={department}
              onChange={(event) =>
                setDepartment(event.target.value)
              }
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Designation
            </label>

            <input
              type="text"
              value={designation}
              onChange={(event) =>
                setDesignation(event.target.value)
              }
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex gap-3">

            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Updating..." : "Update Employee"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="flex-1 rounded-md border px-5 py-2 text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>

          </div>

        </form>
      </div>
    </div>
  )
}

export default EditEmployeeForm