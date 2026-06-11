import { FaBell } from "react-icons/fa";

function Navbar() {
  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-8">

      <div>

        <h1 className="font-bold text-2xl">
          BuildSmart Cloud
        </h1>

      </div>

      <div className="flex items-center gap-6">

        <FaBell size={20} />

        <div className="flex items-center gap-3">

          <img
            src="https://i.pravatar.cc/40"
            alt=""
            className="rounded-full"
          />

          <span className="font-semibold">
            Admin
          </span>

        </div>

      </div>

    </div>
  );
}

export default Navbar;