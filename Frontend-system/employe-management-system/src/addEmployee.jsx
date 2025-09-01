import Nav from './nav';
import { useState , useEffect } from 'react';
import axios from 'axios';
import { useNavigate,useParams } from 'react-router-dom';


function AddEmployee(){
    const {id} = useParams();
    const [Name,setName]= useState("");
    const [Role,setRole]=useState("");
    const [Department,setDepartment]=useState("");
    const [departments, setDepartments] = useState([]);
    const [Status,setStatus]=useState("");
    const navigate = useNavigate();
      
    const fetchDepartment= async()=>{
        axios.get("http://localhost:3000/department")
        .then(res=>{
           setDepartments(res.data);
        })
        .catch((err)=>console.log(err))
    }
     
   useEffect(()=>{
         fetchDepartment();
     if(id){
        axios.get(`http://localhost:3000/employees/${id}`)
        .then(res=>{
            const emp = res.data;
            setName(emp.Name);
            setRole(emp.Role);
            setDepartment(emp.Department);
            setStatus(emp.Status);
        })
     }
   },[id]);

   const handelSubmit = async(e)=>{
        e.preventDefault();
        const employee = {Name,Role,Department,Status};

        try {
            if(id){
                 await axios.put(`http://localhost:3000/employees/${id}`, employee);
                alert("Updated Data Successfully!")
                navigate('/employees')
            }
            else{
          const  res = await axios.post("http://localhost:3000/",employee,{
                headers:{"Content-Type":"application/json"}       
            })
            if(res.status===200){
                alert("Employee added")
                navigate('/employees')
            }
        }
        } catch (error) {
            console.log(error);
            alert("Error Occur failed to add employee")
        }    
   };
          return(
             // I want to add there if id given then here prefilled value of this id attributes
            <>
             <Nav/>
             <form action="" className='p-10 grid gap-5 ml-32' onSubmit={handelSubmit}>
                <h1 className='font-bold text-2xl'> {id ? "Edit Employee" : "Add Employee"}</h1>
                <label>
                    <p>Full Name:</p>
                    <input type="text"  name='Name' value={Name} onChange={(e) => setName(e.target.value)}  placeholder='Enter Full Name' className='h-10 w-80 border-2 rounded' required />
                     
                </label>
                <label>
                    <p>Role:</p>
                    <select name="Role" id="" value={Role} onChange={(e)=>setRole(e.target.value)}  className='h-10 w-80 border-2 rounded'  required >
                        <option value="">Select-your-role</option>
                        <option value="Software Engineer">Software Engineer</option>
                        <option value="Product Manager">Product Manager</option>
                        <option value="Data Analyst">Data Analyst</option>
                        <option value="UX Designer">UX Designer</option>
                        <option value="QA Engineer">QA Engineer</option>
                        <option value="Marketing Specialist">Marketing Specialist</option>
                        <option value="Sales Representative">Sales Representative</option>
                        <option value="HR Manager">HR Manager</option>
                        <option value="Finance Analyst">Finance Analyst</option>
                        <option value="Operations Coordinator">Operations Coordinator</option>
                    </select>
                </label>
                <label>
                    <p>Department:</p>
                    <select name="Department" value={Department} onChange={(e)=>setDepartment(e.target.value)} id="" className='h-10 w-80 border-2 rounded' required>
                           <option value="">Select-Your-Department </option>
                           {departments.map(e => (
                                  <option key={e.id} value={e.Department}>
                                        {e.Department}
                                          </option>
                                        ))}
                    </select>
                </label>
                <label>
                    <p>Status:</p>
                    <select name="Status" value={Status} onChange={(e)=>setStatus(e.target.value)} id="" className='h-10 w-80 border-2 rounded' required >
                        <option value="">Your Status</option>
                        <option value="Active">Active</option>
                        <option value="Leave">Leave</option>
                    </select>
                </label>
                <div className='flex space-x-5 ml-48'>
                <button   onClick={() => navigate('/employees')}  className='bg-gray-200 p-2 rounded' >Cancel</button>
                <button type='submit' className='bg-sky-300 p-2 rounded'>Save</button>
                </div>
             </form>
            </>
          )
}
export default AddEmployee

