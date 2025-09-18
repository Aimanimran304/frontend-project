import React from "react";
import { Mail, Wallet } from "lucide-react";

const ManualPayment: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-8 text-center">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-[#FFD60A] p-4 rounded-full shadow-md">
            <Wallet className="w-8 h-8 text-black" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Manual Payment
        </h1>

        {/* Description */}
        <p className="text-gray-600 mb-6">
          Please contact the admin to purchase access via{" "}
          <span className="font-semibold">PayPal</span>. Once payment is
          confirmed, your account will be activated manually.
        </p>

        {/* Contact Button – no link now */}
        <button
          className="inline-flex items-center justify-center gap-2 w-full bg-[#FFD60A] hover:bg-yellow-400 text-black font-semibold py-3 rounded-xl shadow transition"
          onClick={() => alert("Please contact admin manually via email.")}
        >
          <Mail className="w-5 h-5" />
          Contact Admin
        </button>

        {/* Note */}
        <p className="text-xs text-gray-500 mt-4">
          Make sure to mention your account email in the message.
        </p>
      </div>
    </div>
  );
};

export default ManualPayment;
