import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import { INTERNSHIP_WA_MESSAGE, waMessageWithRef } from "@/components/landing/constants";

function stickyActionBarIsVisible() {
  if (typeof document === "undefined") return false;
  const nodes = document.querySelectorAll<HTMLElement>("[data-sticky-action-bar]");
  for (const el of nodes) {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    if (Number.parseFloat(cs.opacity) < 0.2) continue;
    if (cs.pointerEvents === "none") continue;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) continue;
    return true;
  }
  return false;
}

/**
 * Floating WhatsApp contact button, mobile only.
 * Sits above sticky action bars (workshop register, role-page bars, home CTA)
 * so tap targets never collide on viewports under 430px.
 *
 * - Visible from first load on every public page, including the homepage and
 *   course pages. It hides only while a hero WhatsApp button
 *   (`[data-hero-wa]`) is on screen, so two WhatsApp buttons never compete.
 * - Opens WhatsApp directly. The callback form is a fallback, never a gate.
 * - Hidden on flows where conversation would interrupt the task (apply, learn,
 *   dashboard, admin). The contact page already has WhatsApp surfaced inline.
 */
export function MobileWhatsAppFAB() {
  const loc = useLocation();
  const [visible, setVisible] = useState(false);
  const [avoiding, setAvoiding] = useState(false);
  const [liftForBar, setLiftForBar] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const scrollRoot = document.getElementById("app-scroll-root");
    const updateFabState = () => {
      // Visible from first load; hide only while a hero WhatsApp button is on screen.
      const heroBtn = document.querySelector<HTMLElement>("[data-hero-wa]");
      let heroInView = false;
      if (heroBtn) {
        const hr = heroBtn.getBoundingClientRect();
        heroInView = hr.bottom > 0 && hr.top < window.innerHeight;
      }
      setVisible(!heroInView);

      // Check collision with avoid targets
      const targets = document.querySelectorAll<HTMLElement>("[data-fab-avoid]");
      const winH = window.innerHeight;
      let collision = false;
      for (const t of targets) {
        const r = t.getBoundingClientRect();
        // Sits in bottom 120px collision zone
        if (r.bottom > winH - 120 && r.top < winH) {
          collision = true;
          break;
        }
      }
      setAvoiding(collision);
    };

    updateFabState();
    scrollRoot?.addEventListener("scroll", updateFabState, { passive: true });
    window.addEventListener("scroll", updateFabState, { passive: true });
    window.addEventListener("resize", updateFabState, { passive: true });
    return () => {
      scrollRoot?.removeEventListener("scroll", updateFabState);
      window.removeEventListener("scroll", updateFabState);
      window.removeEventListener("resize", updateFabState);
    };
  }, [loc.pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const read = () => setLiftForBar(stickyActionBarIsVisible());
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "data-sticky-action-bar", "aria-hidden"],
    });
    window.addEventListener("resize", read);
    return () => {
      mo.disconnect();
      window.removeEventListener("resize", read);
    };
  }, [loc.pathname]);

  const p = loc.pathname;
  const hidden =
    p.startsWith("/apply") ||
    p.startsWith("/enrol") ||
    p.startsWith("/learn/") ||
    p.startsWith("/admin") ||
    p.startsWith("/healthcare-career-workshop") ||
    p === "/dashboard" ||
    p === "/contact" ||
    p.startsWith("/career-engine") ||
    p.startsWith("/acri");
  if (hidden) return null;

  const shown = visible && !avoiding;
  const bottom = liftForBar
    ? "calc(env(safe-area-inset-bottom) + 5.5rem)"
    : "calc(env(safe-area-inset-bottom) + 1.25rem)";

  const refKey = p === "/" ? "HOME" : p.replace(/^\//, "").split("/")[0].toUpperCase().slice(0, 18) || "SITE";
  const message =
    p.startsWith("/internships")
      ? INTERNSHIP_WA_MESSAGE
      : "Hi, I'm interested in Arzon's training programme. Please share the program details, curriculum, duration, fees, and enrollment process.";

  return (
    <WhatsAppLink
      message={waMessageWithRef(message, `FAB-${refKey}`)}
      source={`fab_${refKey.toLowerCase()}`}
      logLead={false}
      trackProps={{ pathname: p, surface: "mobile_fab" }}
      aria-label="Chat with Arzon on WhatsApp"
      data-event="wa_fab_click"
      data-testid="mobile-sticky-cta"
      className={`fixed right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--arzon-navy-950)] text-slate-50 shadow-[0_10px_30px_-6px_rgba(7,26,74,0.35)] ring-1 ring-white/15 transition-all duration-300 md:hidden max-[430px]:right-3 sm:h-14 sm:w-14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 cursor-pointer ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      } ${liftForBar ? "bottom-20" : ""}`}
      style={{ bottom, color: "#fff" }}
    >
      <MessageCircle className="relative h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.25} />
      <span className="sr-only">Chat on WhatsApp</span>
    </WhatsAppLink>
  );
}
