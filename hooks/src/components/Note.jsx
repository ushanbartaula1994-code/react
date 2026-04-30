import React from 'react'
import { useState } from 'react'

function Note() {

const [title, setTitle] = useState('')
const [notes, setNotes]=useState('')
const [task, setTask] = useState([])

  const handleForm =(e)=>{
    e.preventDefault()
     const newTask=[...task]
   newTask.push({title,notes})
   setTask(newTask)
   console.log(newTask)
    setTitle('')
    setNotes('')
   

   } 
   const removeNote=(idx)=>{
    const newTask=[...task]
    newTask.splice(idx,1)
    setTask(newTask)
  }
  return (
    <div className='min-h-screen p-10 lg:flex bg-black text-white gap-2' >
      <form  className='flex flex-col lg:w-1/2 items-start gap-4 '
      onSubmit={(e)=>{
        handleForm(e)
      }}
      >
         <h1 className='italic font-bold text-4xl'>Write Notes</h1>
          <input
          className='border-2  text-white w-full outline-none px-2 py-1 rounded'
           type='text'
           placeholder='Enter title'
           value={title}
           onChange={(e)=>{
            setTitle(e.target.value)
           }}
          
           />
           
          <textarea
          className='border-2 h-32 w-full outline-none text-white px-2 py-1 rounded'
           type='text'
           placeholder='Write notes...'
           value={notes}
           onChange={(e)=>{
            setNotes(e.target.value)
           }}
           />     
           <button className='bg-white active:bg-gray-400 border-2 outline-none text-black w-full px-4 py-2' >Add Note</button>   
           </form>
           <div className=' p-12 lg:w-1/2 '>
           <h1 className='italic font-bold text-4xl'> Notes</h1>
           <div className='flex flex-wrap items-start gap-3 mt-3 h-full overflow-auto'>
             {task.map(function(elem,idx){
              return <div key={idx} className='flex flex-col justify-between items-start px-2 h-52 w-40 bg-amber-100 rounded-2xl'>
                <h1 className='text-black font-bold text-2xl'>{elem.title}</h1>
                <p className='text-black'>{elem.notes}</p>
                <button className='text-white active:bg-amber-400 px-3 mb-5 border-2 rounded-full bg-red-400'
                onClick={()=>{
                  removeNote(idx)
                }}
                >remove</button>
                
               </div>
        
             })}
               
            
            
            </div>
           </div>
    </div>
  )
}

export default Note
