import React from "react";
import TransferStatCards from "../../components/user-transfer/TransferStatCards";
import TransferForm from "../../components/user-transfer/TransferForm";
import TransferButtonWithModal from "../../components/user-transfer/TransferButtonWithModal";
import TransferHistoryTable from "../../components/user-transfer/TransferHistoryTable";

const Transfer: React.FC = () => {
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
        Transfer Funds
      </h1>
      <TransferStatCards />
      <div style={{ marginTop: 32 }}>
        <TransferButtonWithModal />
        <TransferHistoryTable />
      </div>
    </div>
  );
};

export default Transfer;
