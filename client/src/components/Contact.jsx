import { useState, useRef } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { request, apiConfigured } from "../utils/api";
export const address = "aniketkumar821108@gmail.com";
export default function Contact() {
  const lock = useRef(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  async function submit(event) {
    event.preventDefault();
    if (lock.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (
      ["name", "email", "subject", "message"].some(
        (key) => !String(data[key]).trim() || /[<>]/.test(String(data[key])),
      ) ||
      String(data.message).trim().length < 20 ||
      !/[\p{L}]/u.test(String(data.name))
    ) {
      setResult({
        success: false,
        message:
          "Fill in every field using plain text without angle brackets. Include at least 20 characters in your message.",
      });
      return;
    }
    lock.current = true;
    setBusy(true);
    setResult(null);
    try {
      const response = await request("contact", data);
      setResult(response);
      if (response.success) form.reset();
    } catch {
      setResult({
        success: false,
        message:
          "I couldn’t confirm receipt. Please email me directly or retry later.",
      });
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <section id="contact" className="split">
      <div>
        <small>05 / Contact</small>
        <h2>
          Get in touch<span>.</span>
        </h2>
        <p>Have a project in mind or an opportunity to discuss?</p>
        <a className="textlink" href={"mailto:" + address}>
          {address} <ArrowUpRight />
        </a>
      </div>
      {!apiConfigured ? (
        <p>
          The contact form is offline. Please use the email link to reach me
          directly.
        </p>
      ) : (
        <form onSubmit={submit} onChange={() => setResult(null)}>
          <fieldset disabled={busy}>
            <legend className="sr">Send a message</legend>
            <label>
              Name
              <input name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Email
              <input
                name="email"
                autoComplete="email"
                type="email"
                required
                maxLength={254}
              />
            </label>
            <label hidden>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <label>
              Subject
              <input name="subject" required maxLength={200} />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={5}
                minLength={20}
                maxLength={2000}
                required
                placeholder="20–2,000 characters"
              />
            </label>
            <button className="btn primary">
              {busy ? "Sending…" : "Send message"} <Send />
            </button>
          </fieldset>
          <div role="status" className={result?.success ? "ok" : "error"}>
            {result?.message}
          </div>
        </form>
      )}
    </section>
  );
}
