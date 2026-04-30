import React from 'react'
import { useState } from 'react'

function Card2() {

const [num, setNum] = useState([10,20,30])

const btnClicked=()=>{
  const newNum=[...num]
  newNum.push(40)
  setNum(newNum)
}
  return (
    <div>
<p>{num[0]} {num[2]} {num} </p>
      <button onClick={btnClicked}>click me</button>
    </div>
  )
}

export default Card2
