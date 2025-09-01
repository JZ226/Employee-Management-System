import Nav from './nav.jsx';
import { useState,useEffect } from 'react';
import axios from 'axios';

function Dashboard(){
    const [employees,setEmployees] = useState([]);
     const [departments, setDepartments] = useState([]);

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
return(
<>
          <Nav/>
    <section className="p-5 m-auto h-fit w-4/5 space-y-6">
        <h1 className=" font-bold text-5xl">Dashboard</h1>
        <p className=" opacity-60">Overview of employee statistics and recent activities</p>
        <div  className="flex space-x-5">
            <div className="h-fit w-80 bg-gray-200 p-6 space-y-2 rounded">
                <h3 className=" font-semibold">Total Employees</h3>
                <h3 className="font-bold">{employees.length}</h3>
            </div>
            <div className="h-fit w-80 bg-gray-200 p-6 space-y-2 rounded">
                 <h3  className=" font-semibold">Departments</h3>
                 <h3   className="font-bold">{departments.length}</h3>
            </div>
        </div>
    </section>

</>
)}
   
export default Dashboard