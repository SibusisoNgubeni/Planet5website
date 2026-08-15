import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function QuoteConfirmation({ reference, email }) {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-paper text-ink">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="max-w-md text-center">
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6 bg-ink">
          <Check size={24} color="#F4EFE4" />
        </div>
        <h1 className="font-display text-3xl mb-3">Quote request received.</h1>
        <p className="font-body text-sm opacity-70 mb-1">Reference number</p>
        <p className="font-mono text-lg mb-6">{reference}</p>
        <p className="font-body text-sm opacity-70 mb-8">
          A designer will follow up at {email} within two business days with drawings and pricing.
        </p>
        <button onClick={() => navigate("/")} className="font-body text-sm px-6 py-3 rounded-full bg-ink text-paper">
          Return Home
        </button>
      </motion.div>
    </div>
  );
}
