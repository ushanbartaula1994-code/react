import React from 'react'
import axios from 'axios'

function FetchApi() {
    //fetchind data using fetch method:
//    async function getData() {

//     //    const response = await fetch('https://jsonplaceholder.typicode.com/todos')
//     //    const data=await response.json()
//     //    console.log(data)
       
//     }

//axios method:
const getData=async()=>{
    const response=await axios.get('https://jsonplaceholder.typicode.com/todos')
    console.log(response.data)
}

  return (
    <div>
      <button onClick={getData}>get data</button>
    </div>
  )
}

export default FetchApi
