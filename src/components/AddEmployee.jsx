import { useState } from 'react'
import axios from 'axios'

function AddEmployee() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [response, setResponse] = useState(null)
  
  const handleAddEmployee = () => {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      alert('Please fill in all fields');
      return;
    }

    const newEmployee = { name, email, phone };

    setLoading(true)
    setError(null)
    setResponse(null)

    axios.post('/api/Employees', newEmployee)
      .then(response => {
        setResponse(response.data)
        alert('Employee added successfully');
        setName(name);
        setEmail(email);
        setPhone(phone);
        setLoading(false)
      })
      .catch(error => {
        console.error('Error adding employee:', error);
        setError(error.response?.data?.message || 'Failed to add employee')
        setLoading(false)
      });
  }

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto' }}>
      <h1>Add Employee</h1>
      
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
        onClick={handleAddEmployee}
        disabled={loading}
        style={{ width: '100%', padding: '10px', cursor: loading ? 'not-allowed' : 'pointer' }}
      >
        {loading ? 'Adding...' : 'Add Employee'}
      </button>

      {error && <p style={{ color: 'red', marginTop: '10px' }}>Error: {error}</p>}
      
      { (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e8f5e9', border: '1px solid #4caf50' }}>
          <h3>Employee Added Successfully!</h3>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Email:</strong> {email}</p>
          <p><strong>Phone:</strong> {phone}</p>
        </div>
      )}
    </div>
  )
}

export default AddEmployee