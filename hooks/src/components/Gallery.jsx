import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'

function Gallery() {
  const [user, setUser] = useState([])
  const[index,setIndex]=useState(1)
  const getData=async()=>{
   const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
   setUser(response.data)
   console.log(response.data)
  
  }
  useEffect(function(){
    getData()
  },[index])
    let printUser =<h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>"Loading..."</h3>
  if(user.length>0){
    printUser=user.map(function(elem,idx){
    return <div key={idx}> <div className='h-40 w-40 rounded-2xl' >
      <a href={elem.url} target='_blank'>
        <img className='h-full object-cover rounded-2xl' src={elem.download_url} alt="" />
         </a>
       </div>
       <h2>{elem.author}</h2> 
       </div>
   })
  }
 
  return (
    <div className='bg-black overflow-auto text-white min-h-screen p-4 '>
     
     <h1 className='fixed text-6xl text-red-400'>{index}</h1> 
      
        <div>
          
        </div>
        <div className='flex flex-wrap gap-3'
        >{printUser}</div>
        <div className='flex justify-center items-center gap-3'>
          <button
          onClick={()=>{
            setIndex(index+1)
            setUser([])

          }}
           className='border-2 rounded cursor-pointer bg-amber-300 text-black px-4 py-1 active:bg-amber-100'>next</button>
          <button
          onClick={()=>{
            if(index>1){
            setIndex(index-1)
              setUser([])
            
            }

          }}
          className='border-2 rounded bg-amber-300 cursor-pointer text-black px-4 py-1 active:bg-amber-100'>prev</button>
        </div>

    </div>
  )
}

export default Gallery
