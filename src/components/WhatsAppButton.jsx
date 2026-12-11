import React from "react";

const WhatsAppButton = () => {
  const phoneNumber = "2349038614081";

  const message =
    "Hello Kingware Technologies, I would like to make an enquiry about your services.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message,
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kingware Technologies on WhatsApp"
      title="Chat with us on WhatsApp"
      className="whatsapp-float fixed bottom-6 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#20BA5A] hover:shadow-xl"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="h-8 w-8"
        aria-hidden="true"
      >
        <path d="M16.02 3C8.85 3 3.02 8.83 3.02 16c0 2.29.6 4.44 1.66 6.3L3 29l6.87-1.64A12.94 12.94 0 0 0 16.02 29C23.19 29 29.02 23.17 29.02 16S23.19 3 16.02 3Zm0 23.65c-2.04 0-4.04-.55-5.78-1.6l-.41-.24-4.08.98 1.02-3.98-.27-.42A10.61 10.61 0 0 1 5.38 16c0-5.87 4.77-10.64 10.64-10.64S26.66 10.13 26.66 16s-4.77 10.65-10.64 10.65Zm5.84-7.97c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.58-1.6-.95-.84-1.6-1.88-1.79-2.2-.19-.32-.02-.49.14-.65.15-.15.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.62-.52-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7s1.17 3.13 1.33 3.34c.16.22 2.3 3.5 5.57 4.91.78.34 1.39.55 1.86.7.78.25 1.49.22 2.05.13.63-.1 1.9-.78 2.17-1.54.27-.75.27-1.4.19-1.54-.08-.13-.3-.21-.62-.37Z" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;
