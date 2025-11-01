import { useState } from 'react';
import "./App.css";
import User from './User';

function App() {
  let [firstName,setFirstName]=useState('');
  let [middleName,setMiddleName]=useState('');
  let [lastName,setLastName]=useState('');
  let [address,setAddress]=useState('');
  let [age,setAge]=useState(0);

  const inputHandler=(e)=>{
    const {name,value}=e.target;
    if(name==="firstName"){
      setFirstName(value);
    }
    else if(name==="middleName"){
      setMiddleName(value);
    }
    else if(name==='lastName'){
      setLastName(value);
    }
    else if(name==='address'){
      setAddress(value);
    }
    else if(name==='age'){
      setAge(value);
      }
}


  return (
    <>
      <User />
      <hr /><hr />
      <input type='text' name='firstName' value={firstName} onChange={inputHandler}/> 
      <br></br>
      Your First Name: {firstName}
      <br /><br />
      <hr /><hr />
      <input type='text' name='middleName' value ={middleName} onChange={inputHandler}/>
      <br /><br />
      Your Middle Name:{middleName}
      <br />
      <input type='text'  name='lastName' value={lastName} onChange={inputHandler}/> 
      <br />
      Your Last Name: {lastName}
      <br /><br />
      <input type='text' name='address' value={address} onChange={inputHandler}/>
      <br />
      Your Address: {address}
      <br />
      <hr /><hr/>
      <input type="number" name='age' value={age} onChange={inputHandler}/>
      <br />
      Your Age: {age}
      <br />
      <hr /><hr />
    </>
  );
}
  

export default App
