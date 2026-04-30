import React from 'react'
import { useState } from 'react'

function Card() {
    const [num, setNum] = useState({user:'ushan' ,age:30})

 const btnClicked=()=>{
   const newNum={...num}
   newNum.user='ram'
   newNum.age=20
   setNum(newNum)
    
 }
  return (
    <div>
      <p className='text-2xl'>{num.user}  is{num.age} years old</p> 
      <button onClick={btnClicked}>click me</button>
    </div>
  )
}

export default Card
