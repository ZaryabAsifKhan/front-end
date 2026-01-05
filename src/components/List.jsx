import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import '../style/list.css'

const DeleteBinIcon = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="18" 
        height="18" 
        fill="currentColor" 
        className="bi bi-trash-fill" 
        viewBox="0 0 16 16"
        style={{ marginRight: '8px', verticalAlign: 'middle' }} 
    >
        <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1H2.5zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5zM8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5zm3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0z"/>
    </svg>
);
function List() {
    const [taskData, setTaskData] = useState([]); 
    const [selectedTask, setSelectedTask] = useState([]);
    useEffect(() => {
        getListData();
    }, [])
    
    const getListData = async () => {
        let list = await fetch("http://localhost:5000/tasks",{
            credentials: 'include'
        })
        list = await list.json();
        if (list.success){
            setTaskData(list.result);
        }
         else{
            Swal.fire({
                            title: "OPPS!",
                            text: "Try After Some Time!",
                            icon: "warning",
                          });
        }
    }

    const deleteTask = async (id) => {
        let item = await fetch("http://localhost:5000/delete/" + id, {method: 'delete', credentials:'include'});
        item = await item.json();
        if (item.success){
          getListData();
        }

         else{
            Swal.fire({
                            title: "OPPS!",
                            text: "Try After Some Time!",
                            icon: "warning",
                          });
        }
    }
     const selectAll = (e)=> {
         if(e.target.checked){
            let items = taskData.map((item)=>item._id);
            setSelectedTask(items);
         }

         else{
            setSelectedTask([]);
         }
        }
     const selectSingleItem = (id)=>{
        console.log(id)
        if(selectedTask.includes(id)){
            let items = selectedTask.filter((item)=>item !=id);
            setSelectedTask(items);
        }
        else{
            setSelectedTask([...selectedTask, id]);
        }
     }

    const deleteMultipleTasks = async()=>{
        console.log(selectedTask)
         let item = await fetch("http://localhost:5000/delete-multiple/",
             {  credentials:'include',
                method: 'delete',
                body: JSON.stringify( selectedTask),
                headers: {
                    'Content-Type': 'application/json'
                }
            });
        item = await item.json();
        if (item.success){
          getListData();
          setSelectedTask([]);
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
        <div>
            <h1>TODO List</h1>
           <button onClick={deleteMultipleTasks} className='Delete-item Delete-multiple'
            disabled={selectedTask.length === 0}>
            <DeleteBinIcon />
             ({selectedTask.length})
        </button>
           <ul className='task-list'> 
                <li className='list-header'><input onChange={selectAll} type="checkbox"/></li>
                <li className='list-header'>S.No</li>
                <li className='list-header'>Title</li>
                <li className='list-header'>Description</li>
                <li className='list-header'>Action</li>
            
                {taskData && taskData.length > 0 ? (
                    taskData.map((item, index) => {
                        return (
                            <React.Fragment key={item._id || index}> 
                                <span className='list-item-cell'><input onChange={()=>selectSingleItem(item._id)} checked={selectedTask.includes(item._id)} type="checkbox"/></span>
                                <span className='list-item-cell'>{index + 1}</span>
                                <span className='list-item-cell'>{item.title}</span>
                                <span className='list-item-cell'>{item.discription || item.description}</span> 
                                <span className='list-item-cell'><button onClick={()=>deleteTask(item._id)} className='Delete-item'>Delete</button>
                                <Link to={"/update/"+item._id}  className='update-item'>Update</Link>
                                </span> 
                            </React.Fragment>
                        );
                    }) 
                ) : (
                    <span className='no-tasks-message'>No tasks found. Add a new task!</span>
                )}
            </ul>
        </div>
    );
}

export default List