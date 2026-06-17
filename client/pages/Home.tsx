import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/images/zahev_logo_1.png"

function Home() {
  const navigate = useNavigate()

  return (
    <main className="bg-neutral-50 min-h-screen bg-gradient-to-br from-neutral-50 via-white to-gray-100">
      <nav className="bg-white w-full h-22 border-b border-gray-300 shadow-xs flex items-center justify-around">
        <Link to="/">
          <img
            src={logo}
            className="h-16 w-auto hover:cursor-pointer ml-5"
          />
        </Link>

        <div className="w-20"></div>

        <button className="w-10 h-10 text-2xl hover:bg-gray-100 hover:rounded-xl md:hidden">
          ☰
        </button>

        <div className="hidden lg:flex w-45"></div>
        <div className="hidden lg:flex w-45"></div>

        <ul className="hidden lg:flex gap-5 items-center">
          <button
            className="w-18 h-10 bg-whit font-medium rounded-lg hover:cursor-pointer hover:bg-neutral-100"
            onClick={() => navigate("/login")}
            id="loginBtn"
          >
            Login
          </button>

          <button
            className="w-32 h-10 bg-slate-900 text-neutral-200 font-medium rounded-lg hover:cursor-pointer hover:bg-slate-700"
            onClick={() => navigate("/create")}
            id="getStartedBtn"  
          >
            Get Started !
          </button>
        </ul>
      </nav>

      <section className="bg-slate-50 border-b border-gray-300 shadow-xs py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl font-medium md:text-6xl text-slate-900 mb-6">
            Track Your Spending,
            <br />
            <span className="text-gray-600">
              Simply &amp; Professionally
            </span>
          </h1>

          <p className="text-lg font-medium text-gray-500">
            Zahev helps you manage your finances. Track every spendings and take
            control of your budget.
          </p>

          <div className="flex items-center justify-center py-5 sm:py-6">
            <button
              className="w-42 h-10 bg-slate-900 text-neutral-200 font-medium rounded-lg hover:cursor-pointer hover:bg-slate-700"
              onClick={() => {navigate("/create")}}
              id="tryNowBtn"
            >
              Try Now for Free!
            </button>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 border-b border-gray-300 shadow-xs py-8 lg:py-12">
        <div className="sm:hidden max-w-7xl mx-auto px-6">
          <div className="mb-9">
            <div className="flex items-center justify-center w-15 h-15 bg-gray-100 rounded-full mx-auto mb-6">
              <p className="text-2xl">&#10002;</p>
            </div>

            <h2 className="text-xl font-medium text-slate-800 text-center pb-3">
              Be Consistent
            </h2>

            <p className="text-sm font-medium text-gray-500 text-center">
              Zahev helps you be consistent by providing you easy input of your
              spendings.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-center w-15 h-15 bg-gray-100 rounded-full mx-auto mb-6">
              <p className="text-2xl">&#x1F50D;</p>
            </div>

            <h2 className="text-xl font-medium text-slate-800 text-center pb-3">
              Easy Tracking
            </h2>

            <p className="text-sm font-medium text-gray-500 text-center">
              View all your spending history in one clean, organized place.
            </p>
          </div>
        </div>

        <div className="hidden sm:flex gap-8 max-w-7xl mx-auto px-6 justify-center">
          <div className="mb-9">
            <div className="flex items-center justify-center w-15 h-15 bg-gray-100 rounded-full mx-auto mb-6">
              <p className="text-2xl">&#10002;</p>
            </div>

            <h2 className="text-xl font-medium text-slate-800 text-center pb-3">
              Be Consistent
            </h2>

            <p className="text-sm font-medium text-gray-500 text-center">
              Zahev helps you be consistent by providing you easy input of your
              spendings.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-center w-15 h-15 bg-gray-100 rounded-full mx-auto mb-6">
              <p className="text-2xl">&#x1F50D;</p>
            </div>

            <h2 className="text-xl font-medium text-slate-800 text-center pb-3">
              Easy Tracking
            </h2>

            <p className="text-sm font-medium text-gray-500 text-center">
              View all your spending history in one clean, organized place.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-slate-50 border-b border-gray-300 shadow-xs py-4 lg:py-6">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="font-light text-xs text-gray-500">
            &#x00A9; 2026 Zahev - Albin von Ivandito-Versternberg. All rights
            Reserved
          </p>
        </div>
      </footer>
    </main>
  );
}

export default Home;