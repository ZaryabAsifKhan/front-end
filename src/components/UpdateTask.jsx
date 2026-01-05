import React, { use } from 'react'
import { useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import '../style/addtask.css';
function UpdateTask() {
    const [taskData, setTaskData] = useState();
    const navigate = useNavigate();
    const {id} = useParams();

    useEffect(()=>{
        getTask(id);
    },[])

    const getTask = async(id)=>{
    let task = await fetch(`http://localhost:5000/update/${id}`);
    task = await task.json();
    if(task.result){
        setTaskData(task.result);
    }
    }
    const updateTask = async()=>{
        console.log("function called",taskData);
        let task = await fetch('http://localhost:5000/update-task',{
            method:'PUT',
            body:JSON.stringify(taskData),
            headers:{
                'Content-Type':'application/json'
            }
        })
        task = await task.json();
        if(task){
            navigate("/");
            console.log("Task Updated");
    }
    }

  return (
    <div className='container'>
        <h1>Update Task</h1>
   
<label>Title</label>
<input value={taskData?.title} onChange={(e)=>{setTaskData({...taskData, title:e.target.value})}} type="text" name='title' placeholder='Enter Task Title' />
<label>Description</label>
<textarea value={taskData?.discription} onChange={(e)=>{setTaskData({...taskData, discription:e.target.value})}} rows={4} name="Description" placeholder='Enter Task Description' id=""></textarea>
<button onClick={updateTask} className='submit'>Update Task</button>
    
    </div>
  )
}

export default UpdateTask
