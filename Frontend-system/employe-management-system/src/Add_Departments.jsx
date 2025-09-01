
import Nav from './nav'
import axios from 'axios'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Departments(){
   const navigate = useNavigate();
  const  [Department,setDepartment] =useState("");

   const Add_department = async(e)=>{
       e.preventDefault();
   try {
    if(Department.trim()===""){
      alert("Department name is required!")
      navigate('/departments'); 
    }   
    else{
       const department = {Department}; 
     const res =await axios.post("http://localhost:3000/department",department,{
        headers: {"Content-Type" : "application/json"}
     })
    if(res.status===200){
      alert("Department added!!")
      navigate('/departments');
    }
    }
  }
    catch (error) {
      console.log(error);
      alert("Error occur didn't add department name!")
    }
  }
    return(
        <>
          <Nav/>
          <form action="" onSubmit={Add_department}>
          <div className='p-9'>
            <h1 className='font-semibold text-2xl'>Add Department</h1>
          </div>
               <div className='p-5 h-fit bg-gray-200 w-96 m-auto'>
                    <label className='space-y-2'>
                        <p>Add a Department there:</p>
                       <input type="text" value={Department} onChange={(e)=>setDepartment(e.target.value)} className='h-10 p-2 w-80 rounded' placeholder='Add a new department there' />
                    </label>
                    <button type='submit' className='h-10 bg-sky-200 mt-3 w-48 ml-16'>Add Department</button>
               </div>
               </form>
        </>
    )
}


export default Departments