import { BrowserRouter,Routes,Route} from 'react-router-dom' ;
import Dashboard  from "./Dashboard";
import Employees from "./Employees";
import  Add_departments from "./Add_Departments";
import AddEmployee from "./addEmployee";
import Departments from "./Departments";
import Login  from "./login"
import PrivateRoute from './PrivateRoute';
import { Navigate } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route  element={<PrivateRoute/>}>
      <Route path='/dashboard' element={<Dashboard/>}></Route>
      <Route path='/employees' element={<Employees/>}></Route>
      <Route path='/add_department' element={<Add_departments/>}></Route>
      <Route path='/addEmployee/:id' element={<AddEmployee/>}></Route>
      <Route path='/addEmployee' element={<AddEmployee/>}></Route>
      <Route path='/departments' element={<Departments/>}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
