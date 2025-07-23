import React from "react";
import AppealStatCards from "../../components/user-appeal/AppealStatCards";
import AppealForm from "../../components/user-appeal/AppealForm";
import AppealHistoryTable from "../../components/user-appeal/AppealHistoryTable";

const Appeal: React.FC = () => {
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
        Appeals
      </h1>
      <AppealStatCards />
      <div style={{ marginTop: 32 }}>
        <AppealForm />
        <AppealHistoryTable />
      </div>
    </div>
  );
};

export default Appeal;
