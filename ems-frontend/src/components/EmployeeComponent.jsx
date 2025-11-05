import React, { useEffect, useState } from 'react'
import { createEmployee, getEmployee } from '../services/EmployeeService'
import { useNavigate, useParams } from 'react-router-dom'

const EmployeeComponent = () => {

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const { id } = useParams() 
  const [error, setError] = useState({
    firstName: '',
    lastName: '',
    email: ''
  })

  const navigate = useNavigate()

  function saveEmployee(e) {
    e.preventDefault() // ✅ prevent reload first

    if (validateForm()) {
      const employee = { firstName, lastName, email }
      console.log('Employee Data:', employee)

      createEmployee(employee)
        .then((response) => {
          console.log('Saved successfully:', response.data)
          navigate('/employees') // ✅ navigate after success
        })
        .catch((err) => {
          console.error('Error saving employee:', err)
        })
    }
  }
  useEffect(() => {
    if (id) {
      getEmployee(id)
        .then((response) => {
          setFirstName(response.data.firstName);
          setLastName(response.data.lastName);
          setEmail(response.data.email); // ✅ fixed: response.data.email (not setEmail)
        })
        .catch((error) => {
          console.error('Error fetching employee:', error);
        });
    }
  }, [id]);

  function validateForm() {
    let valid = true
    const errorCopy = { ...error }

    if (firstName.trim()) {
      errorCopy.firstName = ''
    } else {
      errorCopy.firstName = 'First Name is required'
      valid = false
    }

    if (lastName.trim()) {
      errorCopy.lastName = ''
    } else {
      errorCopy.lastName = 'Last Name is required'
      valid = false
    }

    if (email.trim()) {
      // Optional: Basic email pattern check
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailPattern.test(email)) {
        errorCopy.email = 'Enter a valid email address'
        valid = false
      } else {
        errorCopy.email = ''
      }
    } else {
      errorCopy.email = 'Email is required'
      valid = false
    }

    setError(errorCopy)
    return valid
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-header bg-primary text-white text-center rounded-top-4">
              <h3 className="mb-0">Add Employee</h3>
            </div>
            <div className="card-body p-4">
              <form onSubmit={saveEmployee}>
                
                {/* First Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">First Name</label>
                  <input
                    type="text"
                    className={`form-control ${error.firstName ? 'is-invalid' : ''}`}
                    placeholder="Enter first name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                  {error.firstName && (
                    <div className="invalid-feedback">{error.firstName}</div>
                  )}
                </div>

                {/* Last Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Last Name</label>
                  <input
                    type="text"
                    className={`form-control ${error.lastName ? 'is-invalid' : ''}`}
                    placeholder="Enter last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                  {error.lastName && (
                    <div className="invalid-feedback">{error.lastName}</div>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className={`form-control ${error.email ? 'is-invalid' : ''}`}
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {error.email && (
                    <div className="invalid-feedback">{error.email}</div>
                  )}
                </div>

                {/* Buttons */}
                <div className="d-flex justify-content-between mt-4">
                  <button type="submit" className="btn btn-success px-4">
                    Save
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary px-4"
                    onClick={() => navigate('/employees')}
                  >
                    Cancel
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeComponent
