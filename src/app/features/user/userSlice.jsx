
import { createSlice } from "@reduxjs/toolkit";

import dataList from "../../../data";

const usersInfo = createSlice({
      
    name:'users',
    initialState:dataList,
    reducers:{
          
         addUser:(state,action)=>{
              
            state: state.push(action.payload)
         },

         deleteUser:(state,action)=>{
            //console.log('Btn s clicked')
             //state : state.filter(t => t.id !== parseInt(action.payload));

             const id = action.payload ;
             
             const uu = state.find(user => user.id == id);

             if(uu){
                  return state.filter(f => f.id !== id);

             }

         },
         updateUser:(state,action)=>{
               
            const {id,name,email} = action.payload ;

            const uu = state.filter(user => user.id == id)[0] ;

            console.log(uu);


            if(uu){
                uu.name = name;
                uu.email = email
            }
            
         }
    }

})

export const {addUser,deleteUser,updateUser} = usersInfo.actions;

export default usersInfo.reducer;


