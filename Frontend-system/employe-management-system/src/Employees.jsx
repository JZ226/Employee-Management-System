import Nav from './nav';
import {Link} from "react-router-dom";
import { useState,useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Employees(){
    const navigate = useNavigate();
    const [employees,setEmployees] = useState([]);

    const fetchEmployees = async()=>{
        axios.get("http://localhost:3000/employees")
        .then(res=>setEmployees(res.data))
        .catch(err=>console.log(err))
    };
    const Handel_delete = (id)=>{
        axios.delete(`http://localhost:3000/employees/${id}`)
        .then(()=>{
              setEmployees(prev => prev.filter(emp => emp.id !== id));
        })
        .catch(err=>console.log(err))
    }
   const Edit_data = (id)=>{
    navigate(`/addEmployee/${id}`);
   }


    useEffect(()=>{
        fetchEmployees();
    },[]);
    return(
        <>
         <Nav/>
         <section className="p-5 m-auto h-fit w-9/12 space-y-6">
         <div className='flex justify-between '>
         <h3 className=' justify-start font-bold text-2xl'>Employees</h3>
         <Link to='/addEmployee' className='justify-end bg-gray-200 rounded p-2'>Add Employee</Link>
         </div>
         <input type="text"  placeholder='Search' className='h-7 w-full rounded p-4 bg-gray-200'/>
                <div className='grid-rows-5  h-14 flex   rounded-xl'> 
                <p className='h-5 w-52 font-semibold text-center'>Name</p>
                <p className='h-5 w-52 font-semibold  text-center'>Role</p>
                <p className='h-5 w-52 font-semibold  text-center'>Department</p>
                <p className='h-5 w-52 font-semibold  text-center'>Status</p>
                <p className='h-5 font-semibold w-52  text-center'>Actions</p>
                </div>
                <ul>
                     {employees.map(emp=>{
                        return(
                        <li key={emp.id}>
                            <div className='grid-rows-5 flex border-2 border-gray-200 rounded-xl p-4'> 
                                <p className='h-8 w-52 text-center'>{emp.Name}</p>
                                <p className='h-8 w-52  text-center'>{emp.Role}</p>
                                <p className='h-8 w-52  text-center'>{emp.Department}</p>
                                <p className='h-8 w-52  text-center'>{emp.Status}</p>
                                <button className='w-24 text-red-500' onClick={()=>Handel_delete(emp.id)}>Delete</button>
                                <p>|</p>
                                <button onClick={()=>Edit_data(emp.id)} className='w-24 text-green-500'>Edit</button>
                            </div>
                        </li>
                        );
                     })}
                </ul>
         </section>
        </>
    )
}
 

export default Employees