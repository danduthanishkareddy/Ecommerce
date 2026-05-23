import React, { useEffect ,useState} from 'react'
import Products from './Products'
import Login from './Login'
import {Routes,Route,useNavigate}from 'react-router-dom'
function App() {
  let[LoggedIn,setLoggedIn]=useState(true);
  // let  navigate=useNavigate();
  // useEffect(()=>{
  //   if(LoggedIn){
  //     console.log("USer Succesfully LoggedIn");
  //   }else{
  //     navigate("/login");
  //   }
  // },[LoggedIn,navigate])
  return (
    <div>
       <Routes>
    <Route path='/'element={<Products LoggedIn={LoggedIn}/>}/>
    <Route path='/login'element={<Login setLoggedIn={setLoggedIn}/>}/>  
  </Routes>
    </div>
  )
}

export default App