import React from 'react'

function App() {
  function btnClicked(){
    console.log("button clicked")
  }
  function btnDoubleClick(e){
    console.log(e.screenX)
  }
  const onPageScroll=()=>{
    console.log("user is scrolling")
  }
  return (
    <div>
       <p>hello Ushan</p>
       <input onChange={(e)=>{
        console.log(e.target.value)
       }}
        type='text' placeholder='enter name'/>
      <button onClick={btnClicked}
      >change User</button>
      <button onDoubleClick={btnDoubleClick}>changer user</button>
      <div onMouseMove={(e)=>{
        // console.log(e.screenX)
        console.log(e.screenY)
      }} className='box'></div>
      <div onWheel={onPageScroll} className="page1"></div>
      <div className="page2"></div>
      <div className="page3"></div>
    </div>
    

  )
}

export default App
