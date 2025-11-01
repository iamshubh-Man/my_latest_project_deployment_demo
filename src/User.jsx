import React from 'react';
import { useState} from 'react';
import "./App.css";

function User() {
    const [user,setUser]=useState({  
        userName:'',
        password:'',
        firstname:'',
        lastname:'',
        age:'',
        email:''

    })

    const inputHandler=(e)=>{
        const { name, value } = e.target;
        setUser((data)=>({...data,[name]:value}))
        

    }
    const register=(e)=>{
        e.preventDefault()
        if(!user.userName || !user.password || !user.firstname || !user.lastname || !user.age || !user.email)
            {
            alert("All fields are mandatory");
        }
     console.log("Submmitted",user);   
  
    }
  return (
    <>
        <form onSubmit={register}>
            <label>Username</label> &nbsp;
            <input type="text" name="userName" value={user.userName} onChange={inputHandler}/>
            <br /><br />
            <label>Password</label> &nbsp;
            <input type="password" name="password" value={user.password} onChange={inputHandler}/>
            <br /><br />
            <label>First_Name</label> &nbsp;
            <input type="text" name="firstname" value={user.firstname} onChange={inputHandler} />
            <br /><br />
            <label>Last_Name</label> &nbsp;
            <input type="text" name="lastname" value={user.lastname} onChange={inputHandler} />
            <br></br>
            <br />
            <label>Enter Age</label> &nbsp;
            <input type='number' name='age' value={user.age} onChange={inputHandler}/>
            <br /><br />
            <label> Enter Email</label>
            <input type='text' name='email' value={user.email} onChange={inputHandler}/>
            <br />
            <hr /><hr />
            <button type="submit">Register</button>

       </form>
      
    </> 
  )
}

export default User
 