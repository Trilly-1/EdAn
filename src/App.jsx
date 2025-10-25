import React from "react";
import { Routes, Route } from "react-router-dom";

import WalletCard from "./Main/WalletCard";
import QuickActions from "./Main/QuickActions";
import AssetsList from "./Main/AssetsList";
import Login from "./Home/Login";

function WalletPage() {
  return (
    <div className="app">
      <WalletCard />
      <QuickActions />
      <AssetsList />

      <footer className="bottom-menu">
        <button className="active">Home</button>
        <button>Deposit</button>
        <button>Withdraw</button>
        <button>Profile</button>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/wallet" element={<WalletPage />} />
    </Routes>
  );
}
