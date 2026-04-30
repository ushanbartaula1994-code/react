import React from 'react'
import { useState } from 'react'

function Form() {
    const  [name, setName] = useState('')
    const handleSubmit=(e)=>{
        e.preventDefault()
    console.log(name)
    setName('')
    }
  return (<div>
    <form onSubmit={(e)=>{
        handleSubmit(e)
    }}   >
    <div className='flex'>
      <input className='p-6 border-2 bg-gray-800 text-2xl text-white  ' type='text'  value={name}  placeholder='enter your name'
      onChange={(e)=>{
        setName(e.target.value)
      }}
      />
      <button 
       className='p-3 text-2xl ml-2 border-2 bg-gray-400 text-white  rounded-xl'>Submit</button>
    </div>
    </form>
    </div>
  )
}

export default Form
