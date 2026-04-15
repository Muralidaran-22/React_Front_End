import axios from "axios";
import { useState } from "react";

function SearchById() {
    const [searchId, setSearchId] = useState('')
    const [employee, setEmployee] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const handleSearch = () => {
        if (!searchId.trim()) {
            setError('Please enter an Employee ID')
            return
        }

        setLoading(true)
        setError(null)
        setEmployee(null)

        axios.get(`/api/Employees/${searchId}`)
            .then(response => {
                setEmployee(response.data)
                setLoading(false)
            })
            .catch(error => {
                setError(error.response?.data?.message || 'Employee not found')
                setLoading(false)
            })
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch()
        }
    }

    return (
        <div>
            <h1>Search Employee By ID</h1>
            <input 
                type="text" 
                placeholder="Enter Employee ID" 
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                onKeyPress={handleKeyPress}
            />
            <button onClick={handleSearch}>Search</button>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>Error: {error}</p>}
            
            {employee && (
                <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px' }}>
                    <h2>Employee Details</h2>
                    <p><strong>ID:</strong> {employee.id}</p>
                    <p><strong>Name:</strong> {employee.name}</p>
                    <p><strong>Email:</strong> {employee.email}</p>
                    
                </div>
            )}
        </div>
    );
}

export default SearchById;