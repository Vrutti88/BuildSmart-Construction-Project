import { useState } from "react";

function Login()
{

const[email,setEmail]=useState("");
const[password,setPassword]=useState("");

const login=()=>{

console.log(email,password);

};

return(

<div className="h-screen flex justify-center items-center bg-gray-100">

<div className="bg-white shadow-lg p-10 rounded w-96">

<h1 className="text-3xl font-bold mb-6">

BuildSmart Login

</h1>

<input

className="w-full border p-3 mb-4"

placeholder="Email"

onChange={(e)=>
setEmail(e.target.value)
}

/>

<input

type="password"

className="w-full border p-3 mb-4"

placeholder="Password"

onChange={(e)=>
setPassword(e.target.value)
}

/>

<button

onClick={login}

className="bg-blue-600 text-white p-3 w-full rounded"

>

Login

</button>

</div>

</div>

)

}

export default Login;