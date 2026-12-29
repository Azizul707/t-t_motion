"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

const videoOptions = site.prices.map(
  (plan) => `${plan.summaryLabel} — ${plan.price}`
);

const inputClass =
  "mt-2 block min-h-[48px] w-full rounded-xl border border-border bg-bg px-4 py-3 text-base text-text placeholder:text-muted/60 focus:border-gold focus:outline-none focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2";

export function ContactForm() {
  const endpoint = site.contactFormUrl.trim();
  const isConfigured = endpoint.length > 0;

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [product, setProduct] = useState("");
  const [videos, setVideos] = useState<string>(videoOptions[0]);
  const [photoLink, setPhotoLink] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    const planParam = new URLSearchParams(window.location.search).get("plan");
    if (!planParam) return;
    const matchIdx = site.prices.findIndex((p) => p.id === planParam);
    if (matchIdx >= 0) {
      setVideos(videoOptions[matchIdx]);
    }
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isConfigured) {
      setStatus("error");
      setErrorText(
        "Form is not connected yet. Please message us on Messenger."
      );
      return;
    }

    if (!name.trim() || !contact.trim() || !product.trim()) {
      setStatus("error");
      setErrorText("Please fill in all required fields.");
      return;
    }

    // Honeypot triggered: act as success without sending
    if (website.trim()) {
      setStatus("success");
      setName("");
      setContact("");
      setProduct("");
      setPhotoLink("");
      setMessage("");
      setWebsite("");
      return;
    }

    setStatus("submitting");
    setErrorText("");

    try {
      // Use text/plain so browsers skip CORS preflight OPTIONS (which Apps Script does not handle).
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          product: product.trim(),
          videos,
          photoLink: photoLink.trim(),
          message: message.trim(),
          website: "",
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
      } | null;

      if (!res.ok || (data && data.ok === false)) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setName("");
      setContact("");
      setProduct("");
      setPhotoLink("");
      setMessage("");
      setVideos(videoOptions[0]);
    } catch {
      setStatus("error");
      setErrorText(
        "Could not send right now. Please message us on Messenger."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface p-6 md:p-8"
      noValidate={false}
    >
      {!isConfigured && (
        <p className="mb-6 rounded-xl border border-gold/40 bg-bg px-4 py-3 text-sm text-gold">
          Form is not connected yet. Please message us on Messenger.
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-text"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-info"
            className="block text-sm font-semibold text-text"
          >
            Phone, WhatsApp or Facebook page
          </label>
          <input
            id="contact-info"
            name="contact"
            type="text"
            required
            maxLength={200}
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-product"
            className="block text-sm font-semibold text-text"
          >
            What you sell
          </label>
          <input
            id="contact-product"
            name="product"
            type="text"
            required
            maxLength={120}
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-videos"
            className="block text-sm font-semibold text-text"
          >
            How many videos
          </label>
          <div className="relative mt-2">
            <select
              id="contact-videos"
              name="videos"
              value={videos}
              onChange={(e) => setVideos(e.target.value)}
              className="block h-[50px] w-full appearance-none rounded-xl border border-border bg-bg py-3 pr-10 pl-4 text-base text-text focus:border-gold focus:outline-none focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
            >
              {videoOptions.map((option) => (
                <option key={option} value={option} className="bg-bg text-text">
                  {option}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-gold"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-photo"
          className="block text-sm font-semibold text-text"
        >
          Product photo link (optional)
        </label>
        <input
          id="contact-photo"
          name="photoLink"
          type="url"
          maxLength={300}
          value={photoLink}
          onChange={(e) => setPhotoLink(e.target.value)}
          className={inputClass}
        />
        <p className="mt-1.5 text-sm text-muted">
          Or send product photos on Messenger.
        </p>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-text"
        >
          Message (optional)
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Honeypot spam trap — hidden from real visitors and screen readers */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary min-h-[48px] w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>

        {status === "success" && (
          <p role="status" className="text-base font-medium text-gold">
            Message sent. We will reply soon.
          </p>
        )}

        {status === "error" && (
          <p role="alert" className="text-base font-medium text-text">
            {errorText}
          </p>
        )}
      </div>
    </form>
  );
}
