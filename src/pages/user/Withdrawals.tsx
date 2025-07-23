import React from "react";
import WithdrawalsStatCards from "../../components/user-withdrawals/WithdrawalsStatCards";
import WithdrawMethods from "../../components/user-withdrawals/WithdrawMethods";
import WithdrawalsTable from "../../components/user-withdrawals/WithdrawalsTable";

const Withdrawals: React.FC = () => {
  return (
    <div style={{ padding: 32 }}>
      <h1
        style={{
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 28,
        }}
      >
        Withdraw Funds
      </h1>
      <WithdrawalsStatCards />
      <div style={{ marginTop: 32 }}>
        <WithdrawMethods />
        <WithdrawalsTable />
      </div>
    </div>
  );
};

export default Withdrawals;
