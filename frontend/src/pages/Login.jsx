import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async(e)=>{

    e.preventDefault();

    try{

      const res = await api.post(
        "/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate("/");

    }
    catch(error){

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    }

  };

  return(

    <div className="min-h-screen bg-slate-100 flex justify-center items-center">

      <div className="bg-white shadow-lg rounded-lg p-8 w-96">

        <h1 className="text-3xl font-bold text-center mb-2">

          BuildSmart

        </h1>

        <p className="text-center text-gray-500 mb-6">

          Construction Project Cloud

        </p>

        <form onSubmit={handleLogin}>

          <div className="mb-4">

            <label className="block mb-2">
              Email
            </label>

            <input
              type="email"
              className="w-full border p-3 rounded"
              placeholder="Enter Email"
              value={email}
              onChange={(e)=>
                setEmail(e.target.value)
              }
            />

          </div>

          <div className="mb-4">

            <label className="block mb-2">
              Password
            </label>

            <input
              type="password"
              className="w-full border p-3 rounded"
              placeholder="Enter Password"
              value={password}
              onChange={(e)=>
                setPassword(e.target.value)
              }
            />

          </div>

          <button
            className="bg-blue-600 text-white w-full p-3 rounded hover:bg-blue-700"
          >
            Login
          </button>

        </form>

      </div>

    </div>

  );

}

export default Login;