import React, { useState } from "react";
import { transferFunds } from "../../api/transaction";
import { VIP_TRANSFER_THRESHOLD } from "../../types/vip";
import { VIP_CONFIG } from "../../config/app.config";
import VipRequestModal from "./VipRequestModal";
import OTPModal from "../common/OTPModal";
import { showErrorToast, showSuccessToast } from "../../utils/errorHandler";
import { getDashboardStats } from "../../api/wallet";

const TransferForm: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const [amount, setAmount] = useState("");
  const [receiverProfileShareId, setReceiverProfileShareId] = useState("");
  const [note, setNote] = useState("");
  const [showVipModal, setShowVipModal] = useState(false);
  const [showVipRequestModal, setShowVipRequestModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);

  const handleReceiverIdChange = (value: string) => {
    setReceiverProfileShareId(value.trim());
    // Optionally, add validation or suggestions logic here if needed
  };

  const checkBalanceAndShowVipModal = async (requestAmount: number) => {
    try {
      const balanceResponse = await getDashboardStats();
      if (balanceResponse.success) {
        const { walletBalance } = balanceResponse.data;
        
        // Check if user has sufficient balance for VIP request
        if (walletBalance < requestAmount) {
          showErrorToast("You don't have enough money in your wallet for this VIP transfer request.");
          return;
        }
        
        // User has sufficient balance, show VIP modal
        setShowVipRequestModal(true);
      } else {
        showErrorToast("Unable to check your wallet balance. Please try again.");
      }
    } catch (error) {
      console.error("Error checking balance:", error);
      showErrorToast("Unable to check your wallet balance. Please try again.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiverProfileShareId) {
      showErrorToast("Please enter a valid receiver profile share ID.");
      return;
    }
    if (!amount || amount.trim() === "") {
      showErrorToast("Please enter an amount.");
      return;
    }
    
    const numericAmount = Number(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      showErrorToast("Please enter a valid amount.");
      return;
    }
    
    // Check VIP threshold (200,000 RWF)
    if (numericAmount > VIP_TRANSFER_THRESHOLD) {
      await checkBalanceAndShowVipModal(numericAmount);
      return;
    }
    
    // For regular transfers, show OTP modal
    setShowOtpModal(true);
  };

  const handleOtpSuccess = async () => {
    // Close OTP modal
    setShowOtpModal(false);
    
    // Proceed with transfer
    try {
      const res = await transferFunds({
        receiverProfileShareId,
        amount: Number(amount),
        description: note,
      });

      if (res.success) {
        showSuccessToast("Transfer completed successfully!");
        // Reset form
        setAmount("");
        setReceiverProfileShareId("");
        setNote("");
      } else {
        showErrorToast(res.message || "Transfer failed");
      }
    } catch (err: any) {
      console.error("Transfer error:", err);
      if (err.response?.data?.error === "VIP_REQUIRED") {
        await checkBalanceAndShowVipModal(Number(amount));
      } else {
        // Use error handler to get user-friendly message
        showErrorToast(err);
      }
    }
  };

  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        zIndex: 3000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: 12,
          padding: 24,
          border: "1px solid #334155",
          maxWidth: 420,
          width: "100%",
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: 600,
            marginBottom: 18,
          }}
        >
          Transfer Funds
        </h3>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 18 }}
        >
          <div>
            <label
              style={{
                color: "#94a3b8",
                fontWeight: 500,
                marginBottom: 6,
                display: "block",
              }}
            >
              Amount (RWF)
            </label>
            <input
              type="number"
              min={1000}
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 8,
                border: "1.5px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
              }}
            />
          </div>
          <div>
            <label
              style={{
                color: "#94a3b8",
                fontWeight: 500,
                marginBottom: 6,
                display: "block",
              }}
            >
              Receiver Profile Share ID
            </label>
            <input
              type="text"
              value={receiverProfileShareId}
              onChange={(e) => handleReceiverIdChange(e.target.value)}
              placeholder="Enter receiver profile share ID"
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 8,
                border: "1.5px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
              }}
            />
          </div>
          <div>
            <label
              style={{
                color: "#94a3b8",
                fontWeight: 500,
                marginBottom: 6,
                display: "block",
              }}
            >
              Note (optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note (optional)"
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 8,
                border: "1.5px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "10px 0",
              fontWeight: 700,
              fontSize: 16,
              cursor: "pointer",
              marginTop: 8,
            }}
          >
            Transfer
          </button>
        </form>
        {showVipModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.5)",
              zIndex: 3000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={() => setShowVipModal(false)}
          >
            <div
              style={{
                background: "#23263a",
                color: "#fff",
                borderRadius: 12,
                padding: 32,
                minWidth: 320,
                boxShadow: "0 4px 32px #0004",
                textAlign: "center",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
                VIP Room Suggestion
              </div>
              <div style={{ color: "#fff", fontSize: 15, marginBottom: 18 }}>
                Your transfer amount exceeds 200,000 RWF.
                <br />
                For large transactions, we recommend using the <b>
                  VIP Room
                </b>{" "}
                for higher limits and priority processing.
                <br />
                Would you like to visit the VIP Room page?
              </div>
              <button
                style={{
                  padding: "8px 24px",
                  borderRadius: 8,
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                  marginRight: 8,
                }}
                onClick={() => (window.location.href = "/user/vip-room")}
              >
                Go to VIP Room
              </button>
              <button
                style={{
                  padding: "8px 24px",
                  borderRadius: 8,
                  background: "#334155",
                  color: "#fff",
                  border: "none",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                }}
                onClick={() => setShowVipModal(false)}
              >
                Continue Anyway
              </button>
            </div>
          </div>
        )}

        {/* New OTP Modal */}
        <OTPModal
          isOpen={showOtpModal}
          onClose={() => setShowOtpModal(false)}
          onSuccess={handleOtpSuccess}
          title="Transfer Verification"
          description="To complete your transfer, please verify your identity with the OTP sent to your registered email address."
          purpose="transfer"
        />

        <button
          onClick={onClose}
          style={{
            background: "#334155",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "8px 16px",
            fontSize: 15,
            cursor: "pointer",
          }}
        >
          Close
        </button>

        {/* VIP Request Modal */}
        <VipRequestModal
          open={showVipRequestModal}
          onClose={() => setShowVipRequestModal(false)}
          initialData={{
            receiverProfileShareId,
            amount: Number(amount) || 0,
            note,
          }}
          onSuccess={() => {
            setShowVipRequestModal(false);
            showSuccessToast(VIP_CONFIG.MESSAGES.REQUEST_SUBMITTED);
            // Reset form
            setAmount("");
            setReceiverProfileShareId("");
            setNote("");
          }}
        />
      </div>
    </div>
  );
};

export default TransferForm;
