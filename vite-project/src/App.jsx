import React from 'react'
import './App.css'
// import Piet from './components/Piet'
import 'bootstrap/dist/css/bootstrap.min.css'
import Card from './components/Card'

function App() {
  const students =[
    {
      name:"Rohit",
      title:"this is title 1",
      desc:"this is discription"
    },
    {
      name:"Amit",
      title:"this is title 2",
      desc:"this is discription"
    },
    {
      name:"Anil",
      title:"this is title 3",
      desc:"this is discription"
    },
    {
      name:"Sumit",
      title:"this is title 4",
      desc:"this is discription"
    }
  ]
  return (
    // <div className="container">
    //   <h1 className='bg-info text-light p-4 text-center'>Hello PIET</h1>  
    //   {/* <Piet name="Aman" age="19"/> */}
    //   {/* <Piet name="Rohit" age="19"/> */}
    //   {/* <Piet name="Rohan" age="19"/> */}
    //   {/* <Piet name="Amit" age="19"/> */}
    //   {/* <Welcome/>  */}
      
    // </div>


    //   <div className='row'>
    //     <div className='col'>
    //       <Card/>
    //       <Card/>
    //       <Card/>
    //       <Card/>
    //     </div>
    // </div>


    <div className='row'>
      {students.map((item,index)=>{
        return (
          <div className='col' key ={index}>
            <Card name={item.name} title={item.title} desc={item.desc}/>
          </div>
          
        )
      })}
    </div>
  )
}

// const Welcome = ()=>{
  // return <h1>Hello</h1>
// }

export default App