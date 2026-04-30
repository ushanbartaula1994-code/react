import { useState } from "react"
function Notes() {
    const [title, setTitle] = useState('')
    const[text,setText]=useState('')
    const [task,setTask]=useState([])

    const handleSubmit=(e)=>{
        e.preventDefault()
        // console.log("submitted",{title,text})
        

        const newTask=[...task]
       newTask.push({title,text})
        setTask(newTask)
        // console.log(newTask)
        // console.log(newText)
        setTitle('')
        setText('')
        


    }
    const btnClicked=(idx)=>{
      const  newTask=[...task]
        newTask.splice(idx,1)
        setTask(newTask)
    }


  return (
    <div className='bg-black text-white p-5 min-h-screen flex flex-col gap-4 '>
        <form onSubmit={(e)=>{
            handleSubmit(e)
        }} className='flex flex-col gap-4'>
      <input className='border-2 rounded-2xl  px-2'
      type='text'
      placeholder='enter title...'
      value={title}
      onChange={(e)=>{
        setTitle(e.target.value)
      }}
       />
       <textarea className='border-2 h-32 px-2 rounded-2xl '
       type='text'
       placeholder='enter notes...'
       value={text}
       onChange={(e)=>{
        setText(e.target.value)
       }}
       />
<button
 className='bg-red-500 rounded-3xl py-2 active:bg-gray-400'>Create Note</button>
       </form>
       <div className='bg-black flex flex-wrap  rounded'>
        {task.map((elem,idx)=>{
            return <div className="border-2 flex flex-col justify-between p-2 items-start bg-white text-black min-h-32 min-w-32 rounded-2xl" key={idx}>
                <h1 className="text-black font-bold text-xl">{elem.title}</h1>
                <p className="text-black text-sm ">{elem.text}</p>
                <button
                onClick={()=>{
                    btnClicked(idx)

                }}
                 className="bg-orange-400 px-7 text-white rounded-full">delete</button>
            </div>
        })}


       </div>
    </div>
  )
}

export default Notes
