


import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'

import { updateUser } from '../app/features/user/userSlice';

const Update = () => {

    const {id} = useParams();

   // console.log(userid);

   const users =  useSelector((state)=> state.users)
  // console.log(id);


   const existingUser = users.filter((f) => f.id === parseInt(id));

  // console.log(existingUser);
   
  const {name,email} = existingUser[0] ;

  const [uname,setUname] = useState(name);

  const [uemail,setUEmail] = useState(email);

  const dispatch = useDispatch();

  const navigate = useNavigate();





   const handleSubmit =(e)=>{
        e.preventDefault();

        console.log('btn is clicked');
       
       dispatch(updateUser({
           id:id,
           name:uname,
           email:uemail
       }))
      
       navigate('/');
       
   }


  return (
    <div>
          <h2>Update user Info</h2>
        <form onSubmit={handleSubmit}>
        <div>
            <label htmlFor='name'>Name:</label>
            <input  type="text" name="name" value={uname} onChange={(e)=>setUname(e.target.value)} />
        </div>
        <div>
            <label htmlFor='email'>Email:</label>
            <input  type="email" name="email" value={uemail} onChange={(e)=>setUEmail(e.target.value)}/>
        </div>
        <button  >Update</button>
     </form>
    </div>
  )
}

export default Update