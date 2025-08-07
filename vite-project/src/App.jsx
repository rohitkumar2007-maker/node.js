import { useState } from 'react'
import './App.css'
// import Piet from './components/Piet'
import 'bootstrap/dist/css/bootstrap.min.css'
import Card from './components/Card'
import Form from './components/form'


function App() {
  const students =[
    {
      name:"Rohit",
      title:"this is title 1",
      desc:"this is discription",
      src:"https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001877.png",
      color:true,
      age:18
    },
    {
      name:"Amit",
      title:"this is title 2",
      desc:"this is discription",
      src:"https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001882.png",
      color:false,
      age:15
    },
    {
      name:"Anil",
      title:"this is title 3",
      desc:"this is discription",
      src:"https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001882.png",
      color:true,
      age:26
    },
    {
      name:"Sumit",
      title:"this is title 4",
      desc:"this is discription",
      src:"https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001882.png",
      color:false,
      age:16
    }
  ]
  const msg = (a)=>{
    alert(`Hello ${a}`)
  }

  let [num,setNum]=useState(1);

  const incr = ()=>{
    setNum(num+1);
  }

  const desc = ()=>{
    setNum(num-1);
  }

  return (

    <>
     {/* <div className="container">
     <h1 className='bg-info text-light p-4 text-center'>Hello PIET</h1>  
     {/* <Piet name="Aman" age="19"/> */}
     {/* <Piet name="Rohit" age="19"/> */}
     {/* <Piet name="Rohan" age="19"/> */}
     {/* <Piet name="Amit" age="19"/> */}
     {/* <Welcome/>  */}
     {/* </div> */}


     {/* <div className='row'>
     <div className='col'>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
     </div>
     </div> */}

  
     <div className='row'>
      {students.map((item,index)=>{
        return (
        <div className='col' key ={index}>
          <Card name={item.name} title={item.title} desc={item.desc} msg={msg} img={item.src} color={item.color} age={item.age}/>
        </div>
          
        )
        })}

    
        </div>
        <p>{num}</p>
        <button onClick={incr}>click</button>
        <button onClick={desc}>click</button>
    </>  
  )
}

// const Welcome = ()=>{
  // return <h1>Hello</h1>
// }

export default App