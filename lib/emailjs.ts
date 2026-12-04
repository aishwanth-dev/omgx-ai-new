/**
 * Client side of enquiry delivery. The form posts to /api/enquiry, which
 * calls EmailJS on the server with the private key (the account runs in
 * strict mode). No EmailJS credentials ship to the browser.
 */
export type EnquiryParams = {
  name: string;
  email: string;
  company: string;
  category: string;
  budget: string;
  description: string;
  industry: string;
  time: string;
  reply_to: string;
};

export async function sendEnquiry(params: EnquiryParams) {
  const res = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; autoReplySent?: boolean; error?: string };
  if (!res.ok || !data.ok) throw new Error(data.error || `Enquiry failed (${res.status})`);
  return { autoReplySent: data.autoReplySent !== false };
}
