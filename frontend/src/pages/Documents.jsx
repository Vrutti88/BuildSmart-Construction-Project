import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Documents() {

  const [file,setFile] = useState(null);

  const uploadFile = async(e)=>{

    e.preventDefault();

    if(!file){
      alert("Select File");
      return;
    }

    const formData = new FormData();

    formData.append("file",file);

    alert("File Ready For Upload");

  };

  return(

    <div className="flex">

      <Sidebar/>

      <div className="ml-64 w-full">

        <Navbar/>

        <div className="p-8">

          <h2 className="text-3xl font-bold mb-5">
            Documents
          </h2>

          <div className="bg-white p-6 rounded shadow">

            <form onSubmit={uploadFile}>

              <input
                type="file"
                className="mb-4"
                onChange={(e)=>
                  setFile(e.target.files[0])
                }
              />

              <br/>

              <button
                className="bg-blue-600 text-white px-5 py-2 rounded"
              >
                Upload
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Documents;