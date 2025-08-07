import { useState } from "react"; 
import { Button } from 'bootstrap';

function Form() { 
    const [name, setName] = useState("");
    const setVal=(e)=>{
        setName(e.target.value);
    } 

    const show = ()=>{
        console.log(name);
    }
    return ( 
        <div> 
         <input  type="text" value={name} onChange={setVal}  /> 
         <button onClick={show}>click</button>
         <p>{name}</p> 
        </div> 
   ); 
}

export default Form