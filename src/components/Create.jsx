

import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../app/features/user/userSlice';
import {useNavigate} from 'react-router-dom'
const Create = () => {
   
      const dispatch = useDispatch();
    
      const users = useSelector((state)=> state.users);


      const navigate = useNavigate();


    const [data,setData] = useState({
        id :users.length + 1,
        name:'',
        email:'',
        
    })

    const handleChange=(e)=>{
          const {name,value} = e.target ;

          setData((prev)=>({
              
              ...prev,
              [name] :value
          }))
    }

  
    const handleSubmit = (e) => {
    e.preventDefault();


   // console.log("Form Data:", data);

     dispatch(addUser(data));

     navigate('/');
     

  };

  return (
     <form onSubmit={handleSubmit}>
        <div>
            <label htmlFor='name'>Name:</label>
            <input onChange={handleChange} type="text" name="name" />
        </div>
        <div>
            <label htmlFor='email'>Email:</label>
            <input onChange={handleChange} type="email" name="email" />
        </div>
        <button type='submit'>submit</button>
     </form>
  )
}

export default Create