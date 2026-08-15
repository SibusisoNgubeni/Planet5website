import { useState } from "react";
import { submitQuoteRequest } from "../services/quoteService";

export function useQuoteSubmit() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [reference, setReference] = useState(null);
  const [error, setError] = useState(null);

  const submit = async (payload) => {
    setStatus("submitting");
    setError(null);
    try {
      const result = await submitQuoteRequest(payload);
      setReference(result.reference);
      setStatus("success");
      return result;
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStatus("error");
      throw err;
    }
  };

  return { status, reference, error, submit, isSubmitting: status === "submitting" };
}
