
import Nav from "./nav";
import { useState,useEffect } from 'react';
import axios from 'axios';
import { Link } from "react-router-dom";

function Departments(){
   
      const [departments, setDepartments] = useState([]);
        const [employees,setEmployees] = useState([]);
    //    const [count,setCount] = useState(0);

     const fetchDepartment= async()=>{
        axios.get("http://localhost:3000/department")
        .then(res=>{
           setDepartments(res.data);
        })
        .catch((err)=>console.log(err))
    }
     
     const fetchEmployees = async()=>{
            axios.get("http://localhost:3000/employees")
            .then(res=>setEmployees(res.data))
            .catch(err=>console.log(err))
        };


    useEffect(()=>{
        fetchDepartment();
        fetchEmployees();
    },[]);

    const mergedDepartments = departments.map(dep => {
  const count = employees.filter(emp => emp.Department === dep.Department).length;
  return { ...dep, Count: count };
});

   
    return(
     <>
        <Nav/>
        <Link to='/add_department' className=" absolute m-7 right-28 bg-gray-200 rounded p-2">Add-Department</Link>
        <div  className="p-5 space-y-6 w-4/5">  
         <h1 className=" font-bold text-5xl">Departments</h1>
            <p className=" opacity-60">Overview of all departments</p>
            </div>
        <section className="p-5 m-auto w-96 space-y-6">
            <div className='grid-rows-3  h-14 flex   rounded-xl'> 
                <p className='h-5 w-52 font-semibold text-center'>Department Name</p>
                <p className='h-5 w-52 font-semibold  text-center'>Number of Employees</p>
            </div>
            <ul>
                {mergedDepartments.map(dep=>{
                    return(
                        <li key={dep.id}>
                            <div className=' flex border-2 border-gray-200 rounded-xl p-4'> 
                                <p className='h-8 w-52 text-center'>{dep.Department}</p>
                                <p className='h-8 w-52  text-center'>{dep.Count}</p>
                            </div>
                        </li>
                    )
                })}
            </ul>

        </section>
     </>

    )
}

export default Departments