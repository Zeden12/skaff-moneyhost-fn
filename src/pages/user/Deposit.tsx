import React from "react";
import UserDepositForm from "../../components/user-deposit/UserDepositForm";
import UserDepositStatCards from "../../components/user-deposit/UserDepositStatCards";
import UserDepositsTable from "../../components/user-deposit/UserDepositsTable";

const Deposit: React.FC = () => {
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
        Deposit Funds
      </h1>
      <UserDepositStatCards />
      <div style={{ marginTop: 32 }}>
        <UserDepositForm />
        <UserDepositsTable />
      </div>
    </div>
  );
};

export default Deposit;
