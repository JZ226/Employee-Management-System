import { useNavigate } from "react-router-dom"; 
import validation from "./validation"
import { useState,useEffect } from "react";

 function Login() {
  const [values , setValues] = useState({
    username: "",
    password: ""
  })
  useEffect(() => {
  localStorage.setItem("isLoggedIn", "false");
}, []);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  function handleINPUT(e){
       setValues(prev=>({...prev,[e.target.name] : [e.target.value]}));
  }
  function handleSUBMIT(e){
    e.preventDefault();
     const error = validation(values)
    if (Object.keys(error).length > 0) {
  setErrors(error);
} else {
       localStorage.setItem("isLoggedIn", "true"); // mark as logged in
    navigate('/dashboard');
}

  }

  return (
    <div className="py-12 sm:p-16">
    <div className="p-16 grid place-items-center bg-slate-100 w-fit m-auto rounded-xl sm:p-16">
      <h1 className=" font-bold text-2xl">Login</h1>
      <form className="flex flex-col gap-2">
        <label>
          <p>Username:</p>
          <input type="text" name="username" placeholder="Type your username" className="outline-none shadow-md h-12 w-80  bg-slate-100" onChange={handleINPUT} />
          {errors.username && (
          <div className="text-red-500 text-center  w-64 h-fit">{errors.username}</div>
           )}
        </label>
        <br />
        <label >
         <p>Password:</p>
          <input type="password" name="password"  placeholder="Type your password" className="outline-none shadow-md h-12 w-80  bg-slate-100" onChange={handleINPUT} />
          {errors.password && (
           <div className="text-red-500 text-center w-80 h-fit">{errors.password}</div>
              )}
          <p className=" pl-48">forget Password?</p>
        </label>
        <button type="button" onClick={handleSUBMIT} className="bg-gray-200 text-stone-800  w-80 h-11 rounded-3xl  font-bold">LOGIN</button>
        </form>
    </div>
    </div>
  );
}
export default Login;