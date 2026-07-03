import { useState } from "react";
import Header from "./Header";

const Login = () => {

    const [isSignInForm, setIsSignInForm ] = useState(true);

    const toggleSignInForm = ()=>{
        setIsSignInForm(!isSignInForm);
    }

  return (
    <div className="flex flex-col bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/2f42605e-e786-4a06-8612-ebc67c55ba6c/web/IN-en-20260629-TRIFECTA-perspective_76b17e8c-cff9-4c65-9938-08ca5029be6b_large.jpg')] bg-cover bg-center h-screen w-full">
      <Header />

      <div className="flex-grow flex items-center justify-center"> 
        <form className="flex flex-col bg-black bg-opacity-70 p-10 rounded-lg w-96 text-white">
            <h1 className="m-3 font-bold text-3xl">{isSignInForm?"Sign In": "Sign Up"}</h1>
            {!isSignInForm && <input type="text" name="name" placeholder="Enter full-name" className="p-3 m-3 bg-gray-800 rounded border-none"/> }
            <input type="email" name="email" placeholder="Enter email" className="p-3 m-3 bg-gray-800 rounded border-none"/>
            <input type="password" name="password" placeholder="Enter password" className="p-3 m-3 bg-gray-800 rounded border-none"/>
            <button className="py-3 bg-red-600 rounded font-bold m-3">{isSignInForm? "Sign In": "Sign Up"}</button>
            <p className="p-1 m-3 cursor-pointer" onClick={toggleSignInForm}>{isSignInForm? "New to Netflix? Sign Up Now": "Already registered? Sign In Now"}</p>
        </form>
      </div>
    </div>
  );
};

export default Login;