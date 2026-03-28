"use client";

import { useEffect } from "react";

export default function PaymentPage() {
  {/* 
    * EVENT LISTENER HOOK
    * We attach a message listener to the window so we can catch any events 
    * emitted by the NOWPayments iframe when a transaction completes.
    */}
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // NOTE: Because NOWPayments widget embeds handle success logic internally, 
      // they might emit a specific status message to the parent frame.
      // We check for generic success indicators here and perform the redirect to Google.
      try {
        if (event.data && typeof event.data === 'string') {
          if (event.data.includes('success') || event.data.includes('completed')) {
            window.location.href = "https://www.google.com";
          }
        } else if (event.data && typeof event.data === 'object') {
          // Additional fallback checks for common postMessage object structures
          if (event.data.status === 'success' || event.data.paymentStatus === 'finished') {
            window.location.href = "https://www.google.com";
          }
        }
      } catch (error) {
         console.error("Iframe msg error", error);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <div style={{ width: "100vw", minHeight: "100vh", backgroundColor: "#090909", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* 
        * PAGE HEADER
        * Simple return navigation and branding for the checkout page.
        */}
      <div style={{ width: "100%", padding: "24px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1E1E1E", backgroundColor: "#090909" }}>
        <a href="/" style={{ color: "#F5C518", textDecoration: "none", fontWeight: "bold", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "8px" }}>
           ← Return
        </a>
        <div style={{ color: "#fff", fontWeight: "bold", letterSpacing: "2px", fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem" }}>
          SECURE CHECKOUT
        </div>
      </div>

      {/* 
        * NOWPAYMENTS IFRAME WIDGET
        * This iframe loads the direct payment gateway link provided by the user.
        * It is sandboxed effectively to handle the crypto payment workflow seamlessly.
        */}
      <div style={{ width: "100%", maxWidth: "600px", height: "800px", marginTop: "40px", marginBottom: "40px", borderRadius: "16px", overflow: "hidden", backgroundColor: "#111", border: "1px solid #2A2A2A" }}>
        <iframe 
          src="https://nowpayments.io/payment/?iid=5271480492"
          width="100%"
          height="100%"
          frameBorder="0"
          title="NOWPayments Checkout"
          allow="payment"
        ></iframe>
      </div>
    </div>
  );
}
