export { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';

export function ShopeeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8.5 8V6.8C8.5 4.98 10.07 3.5 12 3.5C13.93 3.5 15.5 4.98 15.5 6.8V8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M4.6 8.2H19.4L18.45 19.3C18.36 20.32 17.5 21.1 16.48 21.1H7.52C6.5 21.1 5.64 20.32 5.55 19.3L4.6 8.2Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M14.2 12.15C13.75 11.72 13 11.45 12.1 11.45C10.95 11.45 10.1 12 10.1 12.82C10.1 13.7 10.95 14 12.2 14.3C13.55 14.62 14.4 15.05 14.4 16.05C14.4 17.05 13.45 17.75 12.05 17.75C10.9 17.75 10.05 17.4 9.55 16.92"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TokopediaIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.1 7.6C9.1 5.75 10.4 4.2 12 4.2C13.6 4.2 14.9 5.75 14.9 7.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect
        x="4.5"
        y="7.6"
        width="15"
        height="12.6"
        rx="3.2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="9.6" cy="12.6" r="1.9" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="14.4" cy="12.6" r="1.9" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M10.4 16.3C10.9 16.85 11.45 17.1 12 17.1C12.55 17.1 13.1 16.85 13.6 16.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
