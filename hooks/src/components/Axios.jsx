import React from 'react'
import axios from 'axios'
import { useState } from 'react'

function Axios() {
const [data, setData] = useState([])
const getData=async()=>{
    const response = await axios.get('https://picsum.photos/v2/list')
setData(response.data)
}



  return (
    
    <div>
      <button onClick={getData}>getData</button>
      <div>
        {data.map(function(elem,idx){
            return <h3 key={idx}>{idx}</h3>
        })}
      </div>
    </div>
  )
}

export default Axios
