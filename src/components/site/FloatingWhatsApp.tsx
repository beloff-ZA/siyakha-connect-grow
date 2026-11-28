import { useLocation } from "react-router-dom";
import WhatsAppChooser from "./WhatsAppChooser";
import { hasMobileContactBar } from "@/lib/stickyContactRoutes";

/** Mounted by the public footer only; mobile sticky-bar pages reuse their existing slot. */
const FloatingWhatsApp = () => {
  const { pathname } = useLocation();
  const visibility = hasMobileContactBar(pathname) ? "hidden lg:block" : "block";
  return (
    <>
      <div className={`${visibility} h-[calc(5rem+env(safe-area-inset-bottom))]`} aria-hidden="true" />
      <div className={`${visibility} fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-40`} data-floating-whatsapp>
        <WhatsAppChooser
          label="WhatsApp"
          compact
          side="top"
          className="min-h-11 min-w-11 justify-center rounded-full bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp-hover px-3 lg:px-4 shadow-md focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
      </div>
    </>
  );
};

export default FloatingWhatsApp;