import { Route, Routes } from 'react-router-dom'
import './App.css'
import Welcome from './Component/Welcome'
import Login from './Component/Login'
import Register from './Component/Register'
import EmployeeDashboard from './Component/EmployeeDashboard'
import EmployeeProfile from './Component/EmployeeProfile'

function App() {
  

  return (
    <>
     <Routes>
      <Route path='/' element={<Welcome/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/dashboard" element={<EmployeeDashboard/>}></Route>
      <Route path="/register" element={<Register/>}></Route>
      <Route path="/employee-profile/:id" element={<EmployeeProfile/>}></Route>
     </Routes>
       
    </>
  )
}

export default App
