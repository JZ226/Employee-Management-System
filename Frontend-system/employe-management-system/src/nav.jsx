import { Link } from "react-router-dom"


export default function nav(){
        return(
           <>
    <nav className=" flex sm:p-6 p-3 shadow-sm w-full">
        <div className="flex sm:space-x-2">
        <img src="../my_images/Vector_0.png" alt="icon-img"className="h-3 mt-1.5" />
        <h1 className=" font-bold">StaffSync</h1>
        </div>
        <div className="pl-20 sm:space-x-8 space-x-3">
        <Link to='/dashboard'>Dashboard</Link>
        <Link to='/employees'>Employees</Link>
        <Link to='/departments'>Departments</Link>
        </div>
    </nav>
           </>
        )
}