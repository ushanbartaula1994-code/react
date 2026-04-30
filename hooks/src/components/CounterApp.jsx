import React from 'react'
import { useState } from 'react'

function App() {
  const [num, setNum] = useState(0)
  const handleIncrement=()=> {
    if(num<50){
      setNum(num+1)
    }
    
  }
  const handleDecrement=()=> {
    if(num>0){
      setNum(num-1)
    }
    
  }
  return (
  
    <div className=''>
      <p className='font-bold text-9xl  ml-12'> {num}</p>
      {/* <button onClick={()=>{setNum(num+1)}} */}
      <button onClick={handleIncrement}
      className='bg-amber-500 rounded-full px-2 py-1'>increment</button>
      
    {/* <button onClick={()=>{setNum(num-1)}} */}
    <button onClick={handleDecrement}
     className='bg-amber-500 rounded-full px-2 py-1 ml-1'>decrement</button>
    </div>
  )
}

export default App
