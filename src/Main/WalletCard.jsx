export default function WalletCard() {
  return (
    <div className="wallet-card">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>EdAn Wallet</h1>
        <span>⚙️</span>
      </div>
      <p>Total Balance</p>
      <h2>$10,400.80</h2>
      <p className="green">+12.5% this month</p>
    </div>
  );
}
