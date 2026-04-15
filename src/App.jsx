import Home from './components/Home'
import EmployeeList from './components/EmployeeList'
import AddEmployee from './components/AddEmployee'
import UpdateEmployee from './components/UpdateEmployee'
import DeleteEmployee from './components/DeleteEmployee'
import SearchById from './components/SearchById'
import {Routes, Route, Link} from 'react-router-dom'
import Nav from './components/Nav'
import './App.css'

function App() {
  
  return (
  
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employee-list" element={<EmployeeList />} />
        <Route path="/add-employee" element={<AddEmployee />} />
        <Route path="/update-employee" element={<UpdateEmployee />} />
        <Route path="/delete-employee" element={<DeleteEmployee />} />
        <Route path="/searchbyId" element={<SearchById />} />
      </Routes>
    </>
  )
}

export default App
