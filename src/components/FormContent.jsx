import React from 'react'
import { useState } from 'react';
import NoteCard from './NoteCard';
const FormContent = () => {
    const [heading, setheading] = useState("");
    const [details, setdetails] = useState("");
   const [task, setTask] = useState([]);
   

  const  submitHandler = (e)=>{
    e.preventDefault();

    const newTask=[...task];
    newTask.push({heading:heading,details:details})
    setTask(newTask);
    setheading("");
    setdetails("");
  }
  const deleteNote=(id)=>{
    const newTask=[...task];
    console.log(id)
    newTask.splice(id,1)
    setTask(newTask);
   
  }


  return (
    <div className='lg:flex h-screen lg:flex-row  sm:h-screen '>
     <form onSubmit={(e)=>{submitHandler(e)}}  >
        <div className='flex sm:w-full items-start lg:m-10 p-10 gap-5 h-1/2  flex-col m-10 '>
            <input onChange={(e)=>{setheading(e.target.value)}} type="text" placeholder='Enter notes heading' className='px-5 py-2  border-2 rounded w-full outline-none font-medium lg:h-20 h-10' value={heading} />
            <textarea onChange={(e)=>{setdetails(e.target.value)}} placeholder='Enter details' value={details} className='px-5 py-2  w-full border-2 rounded lg:h-32 h-20 font-medium flex items-start outline-none '></textarea>
            <button type='submit' className='bg-white font-medium text-black px-5 py-2 rounded'>Add Note</button>
        </div>
      </form>
        <div id='note' className=' flex sm:h-[60vh] lg:h-screen gap-x-20 shrink-0 flex-row sm:flex-wrap lg:w-200 overflow-auto sm:w-full mx-4 lg:border-l-2  sm:-translate-y-17 lg:-translate-y-12 pl-10 justify-start items-start '>

        {task.map((el,id)=>{
            return(<NoteCard key={id} id={id} del={el.details} head= {el.heading} deleteNote={deleteNote}/>)
        })}
        </div>
     
      </div>
    
    
  )
}

export default FormContent