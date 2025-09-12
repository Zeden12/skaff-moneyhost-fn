import React from "react";
import AppealStatCards from "../../components/user-appeal/AppealStatCards";
import AppealForm from "../../components/user-appeal/AppealForm";
import AppealHistoryTable from "../../components/user-appeal/AppealHistoryTable";

const Appeal: React.FC = () => {
  return (
    <div className="p-4 md:p-8 w-full max-w-4xl mx-auto">
      <h1 className="text-white text-xl md:text-2xl font-bold mb-5">Appeals</h1>
      <AppealStatCards />
      <div className="mt-6 w-full flex flex-col gap-6">
        <AppealForm />
        <AppealHistoryTable />
      </div>
    </div>
  );
};

export default Appeal;
