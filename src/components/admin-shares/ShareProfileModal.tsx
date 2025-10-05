import React from "react";

type Share = {
  id: string;
  name: string;
  company: string;
  value: number;
  status: "enabled" | "disabled";
  transactions: number;
};

type ShareProfileModalProps = {
  share: Share;
  onClose: () => void;
};

const ShareProfileModal: React.FC<ShareProfileModalProps> = ({
  share,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-transparent bg-opacity-60">
      <div className="bg-slate-800 rounded-xl p-6 min-w-[260px] max-w-md w-full text-white shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 bg-none border-none text-white text-xl cursor-pointer"
        >
          &times;
        </button>
        <h2 className="text-lg md:text-xl font-bold mb-4">Share Profile</h2>
        <div className="mb-2">
          <span className="font-semibold">Name:</span> {share.name}
        </div>
        <div className="mb-2">
          <span className="font-semibold">Company:</span> {share.company}
        </div>
        <div className="mb-2">
         <span className="font-semibold">Value:</span> RWF&nbsp;
         {share.value.toLocaleString()}
        </div>
        <div className="mb-2">
          <span className="font-semibold">Status:</span> {share.status}
        </div>
        <div className="mb-2">
          <span className="font-semibold">Transactions:</span>{" "}
          {share.transactions}
        </div>
      </div>
    </div>
  );
};

export default ShareProfileModal;
