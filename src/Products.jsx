import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

export default function Products(LoggedIn) {
    const [products, setProducts] = useState([]);
     let  navigate=useNavigate();
  useEffect(()=>{
    if(LoggedIn){
      console.log("USer Succesfully LoggedIn");
    }else{
      navigate("/login");
    }
  },[LoggedIn,navigate])
    useEffect(() => {
        axios.get('https://fakestoreapi.com/products')
            .then(response => setProducts(response.data))
            .catch(error => console.error('Error fetching products', error))
    }, []);
    return(
        <div style={{display:'flex',flexWrap:'wrap',gap:'20px'}}>
            {products.map(product=>(
                <div key={product.id}style={{
                    border:'1px solid #ddd',
                    borderRadius:'8px',
                    padding:'10px',
                    width:'180px',
                    textAlign:'center'
                }}>
                    <img src={product.image}alt={product.title}
                    style={{width:'80px',height:'80px'}}/>
                    <h5>{product.title}</h5>
                    <p>${product.price}</p>
        </div>
        ))}
        </div>
    );
}