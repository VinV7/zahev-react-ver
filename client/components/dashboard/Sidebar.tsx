import Logo from '../../assets/images/zahev_logo_1.png'

import { useState } from "react";
import { Link } from 'react-router-dom';

function Sidebar({ activePanel, setActivePanel }) {
  return (
    <section>
      <div className="hidden lg:block lg:w-64 lg:h-screen py-2 border-r border-gray-200">
        <div className="flex items-center justify-center border-b border-gray-200 py-2">
          <Link to="">
            <img
              src={Logo}
              className="h-21 hover:cursor-pointer"
              alt="Zahev Logo"
            />
          </Link>
        </div>

        <div className="py-2 px-3">
          <button
            className={activePanel === "main" ? "sidebar-button w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-200 text-gray-900 hover:bg-gray-200 hover:text-gray-900 my-2" : "sidebar-button w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-200 hover:text-gray-900 my-2"} 
            onClick={() => setActivePanel("main")}
          >
            <span className="text-2xl"></span>
            <p className="text-xl font-medium">Dashboard</p>
          </button>

          <button
            className={activePanel === "transaction" ? "sidebar-button w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-200 text-gray-900 hover:bg-gray-200 hover:text-gray-900 my-2" : "sidebar-button w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-200 hover:text-gray-900 my-2"}
            onClick={() => setActivePanel("transaction")}
          >
            <span className="text-2xl"></span>
            <p className="text-xl font-medium">Transactions</p>
          </button>

          <button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-200 hover:text-gray-900 my-2"
            id="logoutBtn"
          >
            <span className="text-2xl"></span>
            <p className="text-xl font-medium">Logout</p>
          </button>
        </div>
      </div>

      <div className="lg:hidden py-2 px-2">
        <button className="w-10 h-10 text-2xl rounded-xl border border-gray-300 hover:bg-gray-200 hover:rounded-xl">
          ☰
        </button>
      </div>
    </section>
  );
}

export default Sidebar;
