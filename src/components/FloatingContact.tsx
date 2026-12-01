import { SITE_PHONE, SITE_PHONE_DISPLAY } from "@/lib/site";

const whatsappHref = `https://wa.me/${SITE_PHONE.replace(/\D/g, "")}`;

export default function FloatingContact() {
  return (
    <div className="site-floating" aria-label="Quick contact">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="site-floating-btn site-floating-wa"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 3.2a8.6 8.6 0 0 0-7.4 13l-1.1 4 4.1-1.1A8.6 8.6 0 1 0 12 3.2Zm4.7 12.1c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.2.2-3.5-.8-3-1.3-4.9-4.4-5-4.6-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .5 0 .7.6.2.5.8 1.9.9 2 .1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.1.5.1.7-.1l.9-1.1c.2-.2.4-.3.7-.2.3.1 2 .9 2.3 1 .3.2.5.2.6.4.1.1.1.8-.2 1.4Z"
            fill="currentColor"
          />
        </svg>
        <span className="site-floating-label">WhatsApp</span>
      </a>
      <a
        href={`tel:${SITE_PHONE}`}
        className="site-floating-btn site-floating-call"
        aria-label={`Call ${SITE_PHONE_DISPLAY}`}
        title={`Call ${SITE_PHONE_DISPLAY}`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M6.6 4.8h2.6c.4 0 .7.3.8.6l.7 3.1c.1.3 0 .7-.3.9l-1.6 1.6a13.8 13.8 0 0 0 4.2 4.2l1.6-1.6c.2-.2.6-.3.9-.3l3.1.7c.4.1.6.4.6.8v2.6c0 .5-.4.9-.9 1A14.9 14.9 0 0 1 5.6 5.7c.1-.5.5-.9 1-.9Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="site-floating-label">Call</span>
      </a>
    </div>
  );
}
