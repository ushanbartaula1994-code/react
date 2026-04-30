import React from 'react'
 import { CiBookmark } from "react-icons/ci";

function Card(props) {
    // console.log(props)
  return (
        <div className='card'>
        <div className="top">
          <img src={props.brandLogo} alt="amazon" />
          <button>
            save <CiBookmark />
          </button>
        </div>

        <div className='center'>
        <div>
          <h3>{props.company} <span> {props.posted}</span> </h3>
          <h2>{props.post}</h2>

          <div className='tags'>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
        </div>
      <div className="bottom">
        <div>
          <h3>{props.pay}</h3>
          <p>{props.location}</p>
        </div>
          <button>apply now</button>
      
      </div>
</div>
      

  )
}

export default Card
