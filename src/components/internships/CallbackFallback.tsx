import { useState, type FormEvent } from "react";
import { submitFastCounsellorLead } from "@/lib/workshop.functions";
import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import {
  COUNSELLOR_PHONE_DISPLAY,
  INTERNSHIP_WA_MESSAGE,
  waMessageWithRef,
} from "@/components/landing/constants";
import { track } from "@/lib/track";

/**
 * One-field callback fallback. It sits below the WhatsApp button and never
 * replaces it. The visitor types the number themselves, so the consent line
 * sits right above the button.
 */
export function CallbackFallback({ source = "int_final" }: { source?: string }) {
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").slice(-10);
    if (digits.length !== 10 || !/^[6-9]/.test(digits)) {
      setError("Enter a 10-digit Indian mobile number.");
      return;
    }
    setError("");
    setState("sending");
    try {
      await submitFastCounsellorLead({
        data: {
          phone: digits,
          source: `callback_${source}`,
          programName: "Internship callback request",
        },
      });
      try {
        track("callback_requested", { props: { source } });
      } catch {
        /* never block the form */
      }
      setState("done");
    } catch {
      setState("error");
      setError("That didn't send. Check your connection and try again, or chat with us directly on WhatsApp.");
    }
  }

  if (state === "done") {
    return (
      <div className="int-callback" role="status">
        <h3 className="int-h3">Got it. We'll message you on WhatsApp.</h3>
        <p className="int-sub">
          Save {COUNSELLOR_PHONE_DISPLAY} in your phone so our message doesn't get lost.
        </p>
        <div className="int-actions">
          <WhatsAppLink
            message={waMessageWithRef(INTERNSHIP_WA_MESSAGE, "INT-CALLBACK-DONE")}
            source="int_callback_done"
            logLead={false}
            className="arzon-button-primary"
          >
            Start the chat now
          </WhatsAppLink>
        </div>
      </div>
    );
  }

  return (
    <div className="int-callback">
      <p className="int-small">Prefer a callback? Enter your 10-digit WhatsApp number.</p>
      <form onSubmit={onSubmit} noValidate>
        <label htmlFor="int-cb-phone" className="sr-only">
          WhatsApp number
        </label>
        <input
          id="int-cb-phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="98765 43210"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-describedby="int-cb-note"
        />
        <button type="submit" className="int-cb-btn" disabled={state === "sending"}>
          {state === "sending" ? "Sending..." : "Request a callback"}
        </button>
      </form>
      {error ? (
        <p className="int-error" role="alert">
          {error}
        </p>
      ) : null}
      <p id="int-cb-note" className="int-small" style={{ marginTop: "0.5rem" }}>
        By sending your number you agree we may contact you on WhatsApp about this enquiry. We message
        you from {COUNSELLOR_PHONE_DISPLAY}. No marketing lists, no telemarketing.
      </p>
    </div>
  );
}
