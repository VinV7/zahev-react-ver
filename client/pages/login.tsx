import { Link } from "react-router-dom";
import logo from "../assets/images/zahev_logo_1.png"

function Login() {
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
        <div className="w-3/4 max-w-[400px] min-h-[425px] bg-white border border-gray-300 rounded-lg shadow-sm flex flex-col items-center justify-between gap-5 p-6">
          <form id="loginForm" className="w-full">
            <div className="w-full space-y-6">
              <div>
                <h1 className="font-medium text-2xl text-slate-950">
                  Welcome Back!
                </h1>
                <p className="font-medium text-xs text-gray-700 mb-4">
                  Enter your credentials to access your account
                </p>
              </div>

              <div className="flex flex-col gap-2 mt-7">
                <p className="text-sm font-medium text-gray-700">Username</p>
                <input
                  id="username"
                  type="text"
                  placeholder="Input your Username"
                  className="w-full h-10 border border-gray-300 rounded-lg px-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />

                <p className="text-sm font-medium text-gray-700">Password</p>
                <input
                  id="password"
                  type="password"
                  placeholder="Input your Password"
                  className="w-full h-10 border border-gray-300 rounded-lg px-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />

                <button
                  type="submit"
                  className="w-full h-10 bg-slate-900 mt-4 rounded-lg text-neutral-100 font-medium hover:cursor-pointer hover:bg-slate-700"
                >
                  Log in
                </button>
              </div>

              <div>
                <p
                  className="text-sm text-red-400 text-center"
                  id="loginError"
                ></p>
              </div>

              <div>
                <p className="text-sm font-light text-gray-500 text-center">
                  Don't have an account yet?{" "}
                  <Link
                    to="/create"
                    className="underline hover:text-slate-900"
                  >
                    Sign up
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

export default Login