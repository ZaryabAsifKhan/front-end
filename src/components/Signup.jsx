import { useEffect, useState,} from 'react'
import '../style/addtask.css'
import { Link,useNavigate  } from 'react-router-dom'
import Swal from 'sweetalert2'

function Signup() {
const [userData, setUserData]= useState({})
const navigate = useNavigate()
 
useEffect(()=>{
  if (localStorage.getItem("login")){
      navigate("/");
  }
},[])

const handleSignup= async()=>{
  let response = await fetch('http://localhost:5000/signup',{
    method:'POST',
    body:JSON.stringify(userData),
    headers:{
      'Content-Type':'application/json'
    },
  })
  response = await response.json();
  if(response){
    console.log(response)
const existingUser = response.existinguser;
    if(existingUser){
      await Swal.fire({
        title: "User Already Exists!",
        text: "Please Login!",
        icon: "warning",
      })
navigate("/login");
    }
    else{
  await Swal.fire({
            title: "Sign Up!",
            text: "Successfully!",
            icon: "success",
            showConfirmButton: false
          });
          navigate("/login");
    }
  
  }

}
    
  return (
    <div className='container'>
        <h1>Sign Up</h1>
   
<label>Name</label>
<input
 onChange={(e)=>setUserData({...userData, name:e.target.value})}
 type="text" name='name' placeholder='Enter your name' />

<label>Email</label>
<input
onChange={(e)=>setUserData({...userData, email:e.target.value})}
type="text" name='email' placeholder='Enter your email' />

<label>Password</label>
<input 
onChange={(e)=>setUserData({...userData, password:e.target.value})}
type="password" name='password' placeholder='Enter your password' />

<button onClick={handleSignup} className='submit'>Sign Up</button>
    
   <p> Already have an account? <Link className='link' to='/login'>Login</Link></p>

    </div>
  )
}

export default Signup
