import { useState, useEffect} from 'react'
import axios from 'axios'
import { Link} from 'react-router-dom'

function EmployeeList() {
    const [employees, setEmployee] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        axios.get('/api/Employees')
            .then(response => {
                setEmployee(response.data)
                setLoading(false)
            })
            .catch(error => {
                setError(error.message)
                setLoading(false)
            })
    }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <>
    <div>
        <Link to="/searchbyId" className="hero-button">Search by ID</Link>
    </div>
    <div>
      <h1>Employee List</h1>
      <ul>
        {employees.map(emp => (
          <li key={emp.id}>{emp.name}</li>
        ))}
      </ul>
    </div>
  
    </>
   
  )
}

export default EmployeeList