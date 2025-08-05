import React from 'react'

const Piet = (props) => {
const {name,age}=props;
  return (
    <div>
      <h1>HELLO {name}</h1>
      <p>age: {age}</p>
    </div>
  )
}

export default Piet
