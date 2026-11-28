import { Link, NavLink } from "react-router-dom";
import siyakhaWordmark from "@/assets/siyakha-wordmark.png";
import LanguageToggle from "@/components/LanguageToggle";
import { useTranslation } from "react-i18next";
import { ChevronDown, Menu } from "lucide-react";
import WhatsAppChooser, { WhatsAppChoiceList } from "@/components/site/WhatsAppChooser";
import { CONTACT } from "@/lib/contact";
import { DIVISIONS } from "@/content/divisions";
import { BRAND } from "@/lib/brand";
import { enquiryHref } from "@/lib/leadForm";
import CartDrawer from "@/components/shop/CartDrawer";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";



const Header = () => {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const serviceLinks = DIVISIONS.map((d) => ({ to: `/services/${d.slug}`, label: d.title }));

  const companyLinks = [
    { to: "/about", label: "About" },
    { to: "/projects", label: "Cases" },
    { to: "/partner-engineers", label: "Partner Engineers" },
    { to: "/shop", label: "Shop" },
  ];

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-foreground text-background">
        <div className="container mx-auto px-6 lg:px-10 py-2.5">
          <div className="flex items-center justify-center gap-x-5 gap-y-1.5 flex-wrap text-center">
            <WhatsAppChooser className="text-sm md:text-base font-medium tracking-wide hover:text-background/80" />
          </div>
        </div>
      </div>

      <div className="bg-background/90 border-b border-border backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-3 h-20 md:h-28">
            <Link to="/" aria-label={`${BRAND.name} home`} className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground">
              <img
                src={siyakhaWordmark}
                alt={`${BRAND.name} logo`}
                className="w-28 h-auto sm:w-auto sm:h-8 md:h-12 flex-shrink-0"
                decoding="async"
              />
              <span className="sr-only">{BRAND.name}</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-4 xl:gap-6 flex-1 justify-center [&_a]:min-h-11 [&_a]:inline-flex [&_a]:items-center [&_a]:focus-visible:outline-none [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-foreground">
              <div className="relative group">
                <button className="flex items-center gap-1 min-h-11 text-[11px] uppercase tracking-[0.22em] text-foreground/75 hover:text-foreground transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground">
                  Services <ChevronDown className="h-3 w-3" />
                </button>
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50">
                  <div className="bg-background border border-border shadow-lg min-w-[260px] py-2">
                    {serviceLinks.map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        className="block px-4 py-2 text-xs uppercase tracking-[0.18em] text-foreground/75 hover:text-foreground hover:bg-muted transition-colors"
                      >
                        {l.label}
                      </Link>
                    ))}
                    <Link
                      to="/services"
                      className="block px-4 py-2 text-xs uppercase tracking-[0.18em] text-foreground/55 hover:text-foreground hover:bg-muted transition-colors border-t border-border mt-1 pt-2"
                    >
                      All services
                    </Link>
                  </div>
                </div>
              </div>

              <NavLink
                to="/projects"
                className="text-[11px] uppercase tracking-[0.22em] text-foreground/75 hover:text-foreground transition-colors aria-[current=page]:text-foreground aria-[current=page]:underline underline-offset-4"
              >
                Cases
              </NavLink>

              <Link
                to="/about"
                className="text-[11px] uppercase tracking-[0.22em] text-foreground/75 hover:text-foreground transition-colors"
              >
                About
              </Link>

              <Link
                to={enquiryHref("Managed IT Services")}
                className="text-[11px] uppercase tracking-[0.22em] bg-foreground text-background px-4 py-2.5 hover:bg-foreground/90 transition-colors"
              >
                Get Help
              </Link>

              <Link
                to={enquiryHref("Office Networking & Structured Cabling")}
                className="text-[11px] uppercase tracking-[0.22em] border border-border px-4 py-2 text-foreground/85 hover:bg-muted transition-colors"
              >
                Request Assessment
              </Link>

              <Link
                to="/sign-in"
                className="text-[11px] uppercase tracking-[0.22em] text-foreground/70 hover:text-foreground transition-colors"
              >
                Login
              </Link>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 md:gap-5 flex-shrink-0">
              <span className="hidden sm:block text-[10px] md:text-[11px] uppercase tracking-[0.18em] md:tracking-[0.22em] text-foreground/80 text-right">
                <span className="hidden sm:inline">{t("header.selectYourLanguage")}</span>
                <span className="sm:hidden">{t("header.language")}</span>
              </span>
              <LanguageToggle />
              <CartDrawer />

              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open menu"
                    className="lg:hidden border border-border min-h-11 min-w-11 flex items-center justify-center hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                  >
                    <Menu className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full sm:max-w-xs flex flex-col">
                  <SheetHeader className="flex-shrink-0">
                    <SheetTitle className="font-display font-light text-2xl tracking-tight">Menu</SheetTitle>
                    <SheetDescription className="sr-only">Site navigation</SheetDescription>
                  </SheetHeader>
                  <div className="flex flex-col gap-6 pt-8 overflow-y-auto">
                    <div className="border border-border">
                      <p className="px-3 pt-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">WhatsApp {CONTACT.whatsappDisplay}</p>
                      <WhatsAppChoiceList onPick={() => setMenuOpen(false)} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Link
                        to={enquiryHref("Managed IT Services")}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-center min-h-[48px] bg-foreground text-background px-4 text-sm uppercase tracking-[0.18em]"
                      >
                        Get IT help
                      </Link>
                      <Link
                        to={enquiryHref("Office Networking & Structured Cabling")}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-center min-h-[48px] border border-border px-4 text-sm uppercase tracking-[0.18em] text-foreground"
                      >
                        Request assessment
                      </Link>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Services</p>
                      {serviceLinks.map((l) => (
                        <Link
                          key={l.to}
                          to={l.to}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center min-h-[44px] text-sm uppercase tracking-[0.18em] text-foreground/80 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                        >
                          {l.label}
                        </Link>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Company</p>
                      {companyLinks.map((l) => (
                        <NavLink
                          key={l.to}
                          to={l.to}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center min-h-11 text-sm uppercase tracking-[0.18em] text-foreground/80 hover:text-foreground transition-colors py-1 aria-[current=page]:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                        >
                          {l.label}
                        </NavLink>
                      ))}
                    </div>
                    <Link
                      to="/shop"
                      onClick={() => setMenuOpen(false)}
                      className="block text-sm uppercase tracking-[0.18em] text-foreground/80 hover:text-foreground transition-colors py-1"
                    >
                      Shop
                    </Link>
                    <Link
                      to="/sign-in"
                      onClick={() => setMenuOpen(false)}
                      className="block border border-border px-4 py-3 text-sm uppercase tracking-[0.18em] text-foreground hover:bg-muted transition-colors"
                    >
                      Login
                    </Link>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
