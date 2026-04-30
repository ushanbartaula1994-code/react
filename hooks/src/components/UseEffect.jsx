import React from 'react'
import { useState,useEffect } from 'react'

function UseEffect() {
const [a, setA] = useState(0)
const[ b , setB ]=useState(0)

function aChanging() {
    console.log("A is changing")
}
function bChanging(){
    console.log("B is changing")

}
useEffect(function(){
    aChanging()
    console.log("use effect is chaning with a")
},[a])

useEffect(function(){
    bChanging()
    console.log("useEffect is changing with b")
},[b])

  return (
    <div>
       <h1 className='text-4xl'>A is {a}</h1>
       <h1 className='text-4xl'>B is {b}</h1>
      <button className='border-2 border-amber-200  p-2 bg-black text-white rounded-2xl'
      onClick={()=>{
        setA(a+1)
      }}
      >change A</button>

      <button className='border-2 border-amber-200  p-2 bg-black text-white rounded-2xl ml-2'
      onClick={()=>{
        setB(b-1)
      }}
      >change B</button>
    </div>
  )
}

export default UseEffect
