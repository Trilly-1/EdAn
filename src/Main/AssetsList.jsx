export default function AssetsList() {
  const assets = [
    {
      name: "Stellar XLM",
      amount: "5000.34 XLM",
      value: "$86.00",
      change: "+3.2%",
    },
    {
      name: "USDC",
      amount: "5,400.00 USDC",
      value: "$340.00",
      change: "+0.8%",
    },
  ];

  return (
    <div className="assets-list">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
        <h2 className="yellow">Your Assets</h2>
        <small className="yellow">View All</small>
      </div>

      {assets.map((asset, i) => (
        <div className="asset" key={i}>
          <div>
            <h3>{asset.name}</h3>
            <p style={{ color: "#aaa" }}>{asset.amount}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p>{asset.value}</p>
            <p className="green">{asset.change}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
