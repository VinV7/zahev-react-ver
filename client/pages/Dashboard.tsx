import { useState } from "react";

import Sidebar from "../components/dashboard/sidebar";
import DashboardPanel from "../components/dashboard/DashboardPanel";
import TransactionPanel from "../components/dashboard/TransactionPanel";

function Dashboard() {
  const [activePanel, setActivePanel] = useState("main");

  return (
    <main className="flex lg:flex-row flex-col p-3 md:p-0">
      <Sidebar activePanel={activePanel} setActivePanel={setActivePanel} />
      <div className="flex-1">
        <div className={activePanel === "main" ? "block" : "hidden"}>
            <DashboardPanel />
        </div>
        <div className={activePanel === "transaction" ? "block" : "hidden"}>
            <TransactionPanel />
        </div>
      </div>

    </main>
  );
}

export default Dashboard;
