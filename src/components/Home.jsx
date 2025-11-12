



import React from 'react'

import { useDispatch, useSelector } from 'react-redux';

import {Link} from "react-router-dom";
import { deleteUser } from '../app/features/user/userSlice';


const Home = () => {
    const dataList = useSelector(state => state.users);

    const dispatch = useDispatch();
   

    const handleDelete = (id)=>{
          
      dispatch(deleteUser(id))
          
    }
    

  return (
    <div>
        <Link to="/create" >Create</Link>
        <table>
           <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
             </tr>
           </thead>

           <tbody>
              {
                  dataList.map((item,index)=>(
                       <tr key={index}>
                           
                           <td>{item.id}</td>
                           <td>{item.name}</td>
                           <td>{item.email}</td>
                           <td>
                              <Link to={`/edit/${item.id}`}>Edit</Link>
                              <button onClick={()=> handleDelete(item.id)}>Delete</button>
                              
                           </td>

                       </tr>
                  ))
              }
           </tbody>

           
        </table>
    </div>
  )
}

export default Home