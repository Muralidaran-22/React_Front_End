import { useState } from "react"
import axios from "axios"

function DeleteEmployee() {
  const [employeeId, setEmployeeId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [response, setResponse] = useState(null)

  const handleDeleteEmployee = () => {
    if (!employeeId.trim()) {
      alert('Please enter an employee ID');
      return;
    }

    setLoading(true)
    setError(null)
    setResponse(null)

    axios.delete(`/api/Employees/${employeeId}`)
      .then(response => {
        setResponse(response.data)
        alert('Employee deleted successfully');
        setEmployeeId('');
        setLoading(false)
      })
      .catch(error => {
        console.error('Error deleting employee:', error);
        setError(error.response?.data?.message || 'Failed to delete employee')
        setLoading(false)
      });
  }


  return (
    <div>
      <h1>Delete Employee</h1>
      
      <input 
        type="text" 
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '10px', boxSizing: 'border-box' }}
      />
      
      <button 
        onClick={handleDeleteEmployee}
        disabled={loading}
        style={{ width: '100%', padding: '10px', cursor: loading ? 'not-allowed' : 'pointer' }}
      >
        {loading ? 'Deleting...' : 'Delete Employee'}
      </button>

      {error && <p style={{ color: 'red', marginTop: '10px' }}>Error: {error}</p>}
      
      {response && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#ffebee', border: '1px solid #f44336' }}>
          <h3>Employee Deleted Successfully!</h3>
          <p><strong>ID:</strong> {employeeId}</p>
        </div>
      )}
    </div>
  )
}

export default DeleteEmployee