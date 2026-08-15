// Isolates "what happens when a quote is submitted" from the wizard UI.
// In production this posts to a real endpoint; the form only needs to
// know it gets back a reference number or throws.
const LATENCY_MS = 400;
const delay = (v) => new Promise((resolve) => setTimeout(() => resolve(v), LATENCY_MS));

function generateReference() {
  return `AO-${Math.floor(10000 + Math.random() * 89999)}`;
}

export async function submitQuoteRequest(payload) {
  // payload: { category, layout, width, depth, height, unit, name, email, phone, files }
  const reference = generateReference();
  return delay({ ok: true, reference, submittedAt: new Date().toISOString() });
}
