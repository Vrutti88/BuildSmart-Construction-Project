import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Approvals() {

  const [approvals,setApprovals] = useState([

    {
      id:1,
      task:"Foundation Work",
      status:"Pending"
    },

    {
      id:2,
      task:"Electrical Wiring",
      status:"Pending"
    }

  ]);

  const updateStatus = (id,status)=>{

    const updated =
    approvals.map(item=>

      item.id===id
      ? {...item,status}
      : item

    );

    setApprovals(updated);

  };

  return(

    <div className="flex">

      <Sidebar/>

      <div className="ml-64 w-full">

        <Navbar/>

        <div className="p-8">

          <h2 className="text-3xl font-bold mb-5">

            Approvals

          </h2>

          <div className="bg-white rounded shadow">

            <table>

              <thead>

                <tr>

                  <th>Task</th>
                  <th>Status</th>
                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {approvals.map(item=>(

                  <tr key={item.id}>

                    <td>
                      {item.task}
                    </td>

                    <td>
                      {item.status}
                    </td>

                    <td>

                      <button
                        className="bg-green-600 text-white px-3 py-1 rounded mr-2"
                        onClick={()=>
                          updateStatus(
                            item.id,
                            "Approved"
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        className="bg-red-600 text-white px-3 py-1 rounded"
                        onClick={()=>
                          updateStatus(
                            item.id,
                            "Rejected"
                          )
                        }
                      >
                        Reject
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Approvals;