import { useState } from "react";
import { base44 } from "@/api/base44Client";

export function useCheckout() {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (window.self !== window.top) {
      alert("Checkout is only available from the published app, not the preview.");
      return;
    }
    setLoading(true);
    const response = await base44.functions.invoke("createCheckout", {
      origin: window.location.origin,
    });
    setLoading(false);
    if (response.data?.url) {
      window.location.href = response.data.url;
    }
  };

  return { handleCheckout, loading };
}