import React, { use } from 'react'
import { useState,} from 'react'
import { useNavigate } from 'react-router-dom';
import '../style/addtask.css'
import Swal from 'sweetalert2';
function AddTask() {
    const [taskData, setTaskData] = useState();
    const navigate = useNavigate();
    const handleAddTask = async()=>{
        console.log(taskData);
        let result = await fetch('http://localhost:5000/add-task',{
            method:'POST',
            body:JSON.stringify(taskData),
            credentials:'include',
            headers:{
                'Content-Type':'application/json'
            }
        })
        result = await result.json();
      if(result.success){
        navigate("/");
        console.log("New Task Added");
      }
      else{
         Swal.fire({
                title: "OPPS!",
                text: "Try After Some Time!",
                icon: "warning",
              });
      }
    }
  return (
    <div className='container'>
        <h1>Add New Task</h1>
   
<label>Title</label>
<input onChange={(e)=>{setTaskData({...taskData, title:e.target.value})}} type="text" name='title' placeholder='Enter Task Title' />
<label>Description</label>
<textarea onChange={(e)=>{setTaskData({...taskData, discription:e.target.value})}} rows={4} name="Description" placeholder='Enter Task Description' id=""></textarea>
<button onClick={handleAddTask} className='submit'>Add Task</button>
    
    </div>
  )
}

export default AddTask
