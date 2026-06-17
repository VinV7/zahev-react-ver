import dChevron from "../../assets/utilitiesImgs/d-chevron.svg";

import { useState } from "react";

function TransactionPanel() {
  const [showDropDown, setShowDropDown] = useState(false);

  return (
    <section
      className="panel px-5 py-5 md:px-10 md:py-8 lg:px-16 lg:py-10"
      id="panel-transaction"
    >
      <div className="mb-5 md:mb-8">
        <h1 className="text-3xl md:text-4xl font-medium text-slate-900 mb-2">
          Spending Records
        </h1>
        <p className="text-sm text-gray-400">
          View and manage all your spending history
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-6">
        <div className="w-full border border-gray-300 rounded-lg shadow-md pt-4 px-5 pb-6 flex flex-col justify-between gap-6">
          <p className="font-medium text-gray-700">
            Spending Summary This Month
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-between">
            <div className="flex flex-row gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex justify-center items-center">
                <p className="text-xl">$</p>
              </div>
              <div className="flex flex-col">
                <p className="text-sm font-medium text-gray-400">Total Spent</p>
                <p
                  className="text-lg font-medium text-gray-700"
                  id="totalSpentAmount"
                >
                  0
                </p>
              </div>
            </div>

            <div className="flex flex-row gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex justify-center items-center">
                <p className="text-2xl">&#x2637;</p>
              </div>
              <div className="flex flex-col">
                <p className="text-sm font-medium text-gray-400">
                  Total Records
                </p>
                <p
                  className="text-lg font-medium text-gray-700"
                  id="totalRecords"
                >
                  0
                </p>
              </div>
            </div>

            <div className="flex flex-row gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex justify-center items-center">
                <p className="text-xl">&#x219d;</p>
              </div>
              <div className="flex flex-col">
                <p className="text-sm font-medium text-gray-400">
                  Average Spending
                </p>
                <p
                  className="text-lg font-medium text-gray-700"
                  id="averagedSpending"
                ></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-6">
        <div className="w-full border border-gray-300 rounded-lg shadow-md pt-4 px-5 pb-6 flex flex-col justify-between gap-6">
          <p className="font-medium text-gray-700">All Spendings</p>

          <div className="flex flex-row gap-3">
            <div>
              <button
                className="w-24 rounded-lg border border-gray-400 flex items-center justify-between px-4 py-2.5 font-medium hover:cursor-pointer hover:bg-gray-100"
                onClick={() => setShowDropDown(!showDropDown)}
              >
                <p>Month</p>
                <img src={dChevron} className="h-4 w-auto" alt="Dropdown" />
              </button>

              <div
                className={showDropDown === true ? "absolute w-32 border border-gray-400 bg-white rounded-lg flex flex-col mt-2 p-1" : "hidden"}
                id="dropdown-month"
              >
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(1)}
                >
                  January
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(2)}
                >
                  February
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(3)}
                >
                  March
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(4)}
                >
                  April
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(5)}
                >
                  May
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(6)}
                >
                  June
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(7)}
                >
                  July
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(8)}
                >
                  August
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(9)}
                >
                  September
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(10)}
                >
                  October
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(11)}
                >
                  November
                </button>
                <button
                  className="h-8 bg-white rounded-lg hover:bg-gray-200 font-medium"
                  onClick={() => selectMonth(12)}
                >
                  December
                </button>
              </div>
            </div>
          </div>

          <div
            className="hidden w-full flex justify-center items-center"
            id="notFound"
          >
            <h1 className="font-medium text-gray-400">No Records Found!</h1>
          </div>

          <div
            className="overflow-x-auto md:overflow-visible"
            id="spendingHistoryTab"
          >
            <div className="flex flex-col border divide-y divide-gray-300 border-gray-300 rounded-lg min-w-max md:min-w-full">
              <div className="grid grid-cols-4 gap-4 p-2 font-semibold text-center">
                <p>Date</p>
                <p>Description</p>
                <p>Amount</p>
                <p>Action</p>
              </div>

              <div id="transactionsContainer"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TransactionPanel;
