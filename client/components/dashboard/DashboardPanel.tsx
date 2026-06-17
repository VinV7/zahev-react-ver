function DashboardPanel() {
  return (
    <section
      className="panel px-5 py-5 md:px-10 md:py-8 lg:px-16 lg:py-10"
      id="panel-main"
    >
      <div className="mb-5 md:mb-8">
        <h1 className="text-3xl md:text-4xl font-medium text-slate-900">
          Dashboard
        </h1>
        <p className="text-sm text-gray-400">
          Manage your balance and track spending
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="w-full h-34 border border-gray-300 rounded-lg shadow-md pt-4 px-5 pb-8 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Current Balance</p>
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200">
              <p className="text-lg">$</p>
            </div>
          </div>
          <h1 className="text-4xl" id="balanceAmount">
            0
          </h1>
        </div>

        <div className="w-full h-34 border border-gray-300 rounded-lg shadow-md pt-4 px-5 pb-8 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Total Spent</p>
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200">
              <p className="text-lg">&#x21f2;</p>
            </div>
          </div>
          <h1 className="text-4xl" id="spentAmount">
            0
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="w-full border border-gray-300 rounded-lg shadow-md pt-4 px-5 pb-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-400">Add Spending</p>

            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200">
              <p className="text-lg">&#9998;</p>
            </div>
          </div>

          <form id="addSpendingForm" className="flex flex-col gap-2">
            <div>
              <div className="flex flex-row items-center gap-2">
                <p className="text-sm font-medium text-gray-900">Amount</p>
                <p
                  className="text-sm font-medium text-red-700"
                  id="addSpendingError"
                ></p>
              </div>

              <input
                type="text"
                placeholder="e.g 10000"
                id="amountSpentInput"
                className="w-full h-9 pl-2 rounded-md border border-gray-400 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-900">Description</p>
              <input
                type="text"
                placeholder="e.g Spent 10,000 on lunch"
                id="descriptionInput"
                className="w-full h-9 pl-2 rounded-md border border-gray-400 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            <button
              type="submit"
              className="w-full h-9 bg-gray-900 text-neutral-50 text-center text-sm font-medium rounded-lg mt-2 cursor-pointer hover:bg-gray-700 transition-colors"
            >
              &#x2b; Add Spending
            </button>
          </form>
        </div>

        <div className="w-full border border-gray-300 rounded-lg shadow-md pt-4 px-5 pb-6 flex flex-col justify-between lg:justify-start">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-400">Edit your Balance</p>

            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200">
              <p className="text-lg">&#9998;</p>
            </div>
          </div>

          <form id="updateBalanceForm" className="flex flex-col gap-2">
            <div>
              <div className="flex flex-row items-center gap-2">
                <p className="text-sm font-medium text-gray-900">Amount</p>
                <p
                  className="text-sm font-medium text-red-700"
                  id="editBalsError"
                ></p>
              </div>

              <input
                type="text"
                placeholder="e.g 10000"
                id="balanceInput"
                className="w-full h-9 pl-2 rounded-md border border-gray-400 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            <button
              type="submit"
              className="w-full h-9 bg-gray-900 text-neutral-50 text-center text-sm font-medium rounded-lg mt-2 cursor-pointer hover:bg-gray-700 transition-colors"
            >
              &#x2b; Update Balance
            </button>

            <p className="font-medium text-xs">
              Warning : This will reset the total amount of spent saved!
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default DashboardPanel