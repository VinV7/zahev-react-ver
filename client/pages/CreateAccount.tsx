import { Link } from "react-router-dom";
import logo from "../assets/images/zahev_logo_1.png"

function CreateAccount() {
  return (
    <div className="bg-slate-100 min-h-screen flex flex-col">
      <nav className="bg-white w-full h-22 border-b border-gray-300 shadow-xs flex items-center">
        <Link to="/">
          <img
            src={logo}
            alt="Zahav Logo"
            className="h-16 w-auto hover:cursor-pointer ml-5"
          />
        </Link>
      </nav>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-3/4 max-w-[400px] min-h-[475px] bg-white border border-gray-300 rounded-lg shadow-sm flex flex-col items-center justify-between gap-5 p-6">
          <form id="createAccountForm" className="w-full">
            <div className="w-full space-y-6">
              <div>
                <h1 className="font-medium text-2xl text-slate-950">
                  Create your Account
                </h1>
                <p className="font-medium text-xs text-gray-700 mb-4">
                  Start tracking your spending in minutes
                </p>
              </div>

              <div className="flex flex-col gap-2 mt-7">
                <p className="text-sm font-medium text-gray-700">E-mail</p>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="e.g Johnvacation@email.com"
                  className="w-full h-10 border border-gray-300 rounded-lg px-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  required
                />

                <p className="text-sm font-medium text-gray-700">Username</p>
                <input
                  type="text"
                  id="username"
                  name="username"
                  placeholder="e.g Johnsmith123"
                  className="w-full h-10 border border-gray-300 rounded-lg px-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  required
                />

                <p className="text-sm font-medium text-gray-700">Password</p>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Create a password"
                  className="w-full h-10 border border-gray-300 rounded-lg px-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  required
                />

                <button
                  type="submit"
                  className="w-full h-10 bg-slate-900 mt-4 rounded-lg text-neutral-100 font-medium hover:cursor-pointer hover:bg-slate-700"
                >
                  Sign Up
                </button>
              </div>

              <div>
                <p
                  className="text-sm text-red-400 text-center"
                  id="signUpError"
                ></p>
              </div>

              <div>
                <p className="text-sm font-light text-gray-500 text-center">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="underline hover:text-slate-900"
                  >
                    Log in
                  </Link>
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateAccount