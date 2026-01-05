import React, { use } from 'react'
import '../style/navbar.css'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
function NavBar() {
  const [login ,setLogin] = useState( localStorage.getItem("login"));
  const navigate = useNavigate();
  const logout = () =>{
    localStorage.removeItem("login")
    setLogin(null);
    setTimeout(()=>{
       navigate('/login');
    },0)
  }
useEffect(()=>{
  const handleStorage = ()=>{
    setLogin( localStorage.getItem("login"));
  }

  window.addEventListener("localStorage-change", handleStorage);

  return ()=>{
    window.removeEventListener("localStorage-change", handleStorage);
  }
},[])
  return (
    <div className='navbar'> 
        <div className='logo'>TODO App</div>
<ul className='nav-links'>
    <li><Link to='/'> List</Link></li>
    <li><Link to='addtask'>Add Task</Link></li>
    <li><Link onClick={logout} >Logout</Link></li>
</ul>
    </div>
  )
}

export default NavBar
