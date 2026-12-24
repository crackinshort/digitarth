"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot  -  real users leave this empty; bots fill every field
    if ((formData.get("website") as string)?.length > 0) {
      setStatus("success"); // pretend success to the bot
      return;
    }

    if (!accessKey) {
      setStatus("error");
      setErrorMsg(
        "Form backend not configured yet. Please email info@digitarth.in directly."
      );
      return;
    }

    formData.append("access_key", accessKey);
    formData.append("subject", "New enquiry from digitarth.in");
    formData.append("from_name", "Digitarth Website");

    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(json.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-3xl border-2 p-8 text-center"
        style={{
          borderColor: "var(--teal)",
          background: "rgba(13,148,136,0.08)",
        }}
      >
        <div className="text-4xl">✅</div>
        <h2 className="mt-3 text-2xl font-bold" style={{ color: "var(--ink)" }}>
          Thank you · धन्यवाद
        </h2>
        <p className="mt-2" style={{ color: "rgba(26,34,56,0.75)" }}>
          Your message has reached us. We&apos;ll reply from info@digitarth.in within two
          working days.
        </p>
        <p className="mt-1 text-sm" style={{ color: "rgba(26,34,56,0.55)" }}>
          आपका संदेश हमें मिल गया है। हम दो कार्य-दिवसों में उत्तर देंगे।
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center rounded-full px-5 py-2 text-sm font-medium"
          style={{ background: "var(--coral)", color: "#fff" }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border p-6"
      style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}
    >
      {/* Honeypot  -  hidden from humans, visible to bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px]"
        aria-hidden="true"
      />

      <div className="grid gap-4">
        <Field label="Your name · आपका नाम" name="name" type="text" required />
        <Field label="Email · ईमेल" name="email" type="email" required />

        <label className="text-sm">
          <span style={{ color: "rgba(26,34,56,0.8)" }}>I am a · मैं हूँ</span>
          <select
            name="role"
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            style={{ borderColor: "rgba(26,34,56,0.2)" }}
            defaultValue="Individual supporter"
          >
            <option>Individual supporter</option>
            <option>Student</option>
            <option>Teacher / Educator</option>
            <option>School / College</option>
            <option>NGO / Partner</option>
            <option>Government body</option>
            <option>CSR / Foundation</option>
            <option>Media</option>
            <option>Volunteer applicant</option>
          </select>
        </label>

        <label className="text-sm">
          <span style={{ color: "rgba(26,34,56,0.8)" }}>Message · संदेश</span>
          <textarea
            required
            name="message"
            rows={5}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            style={{ borderColor: "rgba(26,34,56,0.2)" }}
          />
        </label>

        <label
          className="flex items-start gap-2 text-xs"
          style={{ color: "rgba(26,34,56,0.7)" }}
        >
          <input type="checkbox" required className="mt-1" />
          <span>
            I consent to Digitarth Foundation processing my data for this enquiry under
            the Digital Personal Data Protection Act, 2023.
            <br />
            <span style={{ color: "rgba(26,34,56,0.5)" }}>
              मैं DPDP अधिनियम 2023 के तहत Digitarth Foundation को अपना डेटा इस पूछताछ के
              लिए संसाधित करने की सहमति देता/देती हूँ।
            </span>
          </span>
        </label>

        {status === "error" && (
          <div
            className="rounded-lg p-3 text-sm"
            style={{ background: "rgba(249,112,98,0.1)", color: "var(--coral)" }}
          >
            ⚠️ {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full px-5 py-2.5 font-medium transition disabled:opacity-60"
          style={{ background: "var(--coral)", color: "#fff" }}
        >
          {status === "sending" ? "Sending..." : "Send message · भेजें"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <label className="text-sm">
      <span style={{ color: "rgba(26,34,56,0.8)" }}>{label}</span>
      <input
        required={required}
        name={name}
        type={type}
        className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
        style={{ borderColor: "rgba(26,34,56,0.2)" }}
      />
    </label>
  );
}
