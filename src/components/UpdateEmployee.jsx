import { useState } from 'react'
import axios from 'axios'

function UpdateEmployee() {
  const [employeeId, setEmployeeId] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [response, setResponse] = useState(null)

  const handleUpdateEmployee = () => {
    if (!employeeId.trim() || !name.trim() || !email.trim() || !phone.trim()) {
      alert('Please fill in all fields');
      return;
    }

    const updatedEmployee = { name, email, phone };

    setLoading(true)
    setError(null)
    setResponse(null)

    axios.put(`/api/Employees/${employeeId}`, updatedEmployee)
      .then(response => {
        setResponse(response.data)
        alert('Employee updated successfully');
        setEmployeeId('');
        setName('');
        setEmail('');
        setPhone('');
        setLoading(false)
      })
      .catch(error => {
        console.error('Error updating employee:', error);
        setError(error.response?.data?.message || 'Failed to update employee')
        setLoading(false)
      });
  }

  return (
    <div>
      <h1>Update Employee</h1>

      <input 
        type="text" 
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '10px', boxSizing: 'border-box' }}
      />
      <input 
        type="text" 
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '10px', boxSizing: 'border-box' }}
      />
      <input 
        type="email" 
        placeholder="Email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '10px', boxSizing: 'border-box' }}
      />
      <input 
        type="text" 
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '10px', boxSizing: 'border-box' }}
      />
      <button 
        onClick={handleUpdateEmployee}
        disabled={loading}
        style={{ width: '100%', padding: '10px', cursor: loading ? 'not-allowed' : 'pointer' }}
      >
        {loading ? 'Updating...' : 'Update Employee'}
      </button>
    </div>

  )
}

export default UpdateEmployee