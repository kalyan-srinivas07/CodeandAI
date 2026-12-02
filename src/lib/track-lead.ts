declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function trackLeadSuccess(formLocation: "inline" | "popup") {
  window.dataLayer ??= [];
  window.dataLayer.push({
    event: "lead_form_success",
    form_location: formLocation,
  });
}
