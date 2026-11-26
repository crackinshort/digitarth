import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Digitarth Foundation",
  description: "Reach the Digitarth Foundation team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 grid md:grid-cols-2 gap-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Contact us</h1>
        <p className="mt-4 text-slate-700">
          We respond to most enquiries within two working days.
        </p>
        <div className="mt-8 space-y-4 text-slate-800">
          <div>
            <div className="text-sm text-slate-500">Registered office</div>
            <div>[Street address, City, State, PIN]</div>
          </div>
          <div>
            <div className="text-sm text-slate-500">General</div>
            <a className="text-sky-700" href="mailto:hello@digitarth.org">hello@digitarth.org</a>
          </div>
          <div>
            <div className="text-sm text-slate-500">Partnerships &amp; CSR</div>
            <a className="text-sky-700" href="mailto:partners@digitarth.org">partners@digitarth.org</a>
          </div>
          <div>
            <div className="text-sm text-slate-500">Grievance Officer (DPDP Act, 2023)</div>
            <a className="text-sky-700" href="mailto:grievance@digitarth.org">grievance@digitarth.org</a>
          </div>
          <div>
            <div className="text-sm text-slate-500">Phone</div>
            <div>+91-XXXXX-XXXXX (Mon–Fri, 10:00–18:00 IST)</div>
          </div>
        </div>
      </div>
      <form
        className="rounded-2xl border border-slate-200 p-6 bg-white"
        action="mailto:hello@digitarth.org"
        method="post"
        encType="text/plain"
      >
        <div className="grid gap-4">
          <label className="text-sm">
            <span className="text-slate-700">Your name</span>
            <input
              required
              name="name"
              type="text"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="text-sm">
            <span className="text-slate-700">Email</span>
            <input
              required
              name="email"
              type="email"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="text-sm">
            <span className="text-slate-700">I am a</span>
            <select
              name="role"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            >
              <option>Individual supporter</option>
              <option>School / College</option>
              <option>Government body</option>
              <option>CSR / Foundation</option>
              <option>Media</option>
            </select>
          </label>
          <label className="text-sm">
            <span className="text-slate-700">Message</span>
            <textarea
              required
              name="message"
              rows={4}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="flex items-start gap-2 text-xs text-slate-600">
            <input type="checkbox" required className="mt-1" />
            <span>
              I consent to Digitarth Foundation processing my data for this enquiry under
              the Digital Personal Data Protection Act, 2023.
            </span>
          </label>
          <button
            type="submit"
            className="rounded-md bg-sky-700 text-white px-4 py-2 font-medium hover:bg-sky-800"
          >
            Send message
          </button>
        </div>
      </form>
    </div>
  );
}
