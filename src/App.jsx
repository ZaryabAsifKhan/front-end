

import './style/App.css'
import NavBar from './components/NavBar'
import { Routes, Route } from 'react-router-dom'
import AddTask from './components/AddTask'
import List from './components/List'
import Signup from './components/Signup'
import Login from './components/Login'
import UpdateTask from './components/UpdateTask'
import Protected from './components/Protected'

function App() {


  return (
    <>
      
    <NavBar/>
     <Routes>
      <Route path='/' element={<Protected><List/></Protected> }/>
      <Route path='/addtask' element={<Protected><AddTask/></Protected>}/> 
       <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>

      <Route path='/update/:id' element={<UpdateTask/>}/>
     </Routes>
   
    </>
  )
}

export default App
