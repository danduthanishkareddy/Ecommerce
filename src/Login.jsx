import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom';

function Login(setLoggedIn) {
    let [user,setUser]=useState({
        email:"",
        password:""
    })
    // function setLoggedIn(){
    //     setLoggedIn(true);
    // }
    // function useNavigate(){
    //     navigate("/");
    // }
    let navigate=useNavigate();
    function handleChange(e){
        const {name,value}=e.target;
        setUser((temp)=>({...temp,[name]:value}))
        console.log(user);
    }
    function handleSubmit(e){
        e.preventDefault();      
        console.log("UserLoggedIn");
        // setLoggedIn(true);
        // navigate("/");
    }
  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
        <form onSubmit={handleSubmit}>
            <h2>Login</h2><br/>
            <input type='email'value={user.email}placeholder='Enter Email' name='email' onChange={handleChange}/><br/><br/>
            <input type='password'value={user.password}placeholder='Enter Password'name='password'onChange={handleChange}/><br/><br/>
            <button>Login</button>
        </form>
    </div>
  )
}

export default Login