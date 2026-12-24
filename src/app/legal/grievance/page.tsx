import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Grievance Redressal",
  description: "Grievance redressal mechanism as required under Indian law.",
};

export default function GrievancePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 prose prose-slate">
      <h1>
        <span className="lang-en">Grievance redressal</span>
        <span className="lang-hi">शिकायत निवारण</span>
      </h1>
      <p className="lang-en">
        In accordance with the Information Technology (Intermediary Guidelines
        and Digital Media Ethics Code) Rules, 2021 and the Digital Personal
        Data Protection Act, 2023, Digitarth Foundation has appointed a Grievance
        Officer.
      </p>
      <p className="lang-hi">
        Information Technology (Intermediary Guidelines and Digital Media
        Ethics Code) Rules, 2021 और Digital Personal Data Protection Act, 2023
        के अनुसार, Digitarth Foundation ने एक Grievance Officer नियुक्त किया है।
      </p>
      <div className="lang-en">
        <p>
          <strong>Grievance Officer:</strong> CS Charu Goel (Company Secretary)
          <br />
          <strong>Email:</strong>{" "}
          <a href="mailto:grievance@digitarth.in">grievance@digitarth.in</a>
          <br />
          <strong>Postal:</strong> Digitarth Foundation, Shahdara, Delhi  -  110032
          <br />
          <strong>Working hours:</strong> Mon - Fri, 10:00 - 18:00 IST
        </p>
      </div>
      <div className="lang-hi">
        <p>
          <strong>Grievance Officer:</strong> CS Charu Goel (Company Secretary)
          <br />
          <strong>Email:</strong>{" "}
          <a href="mailto:grievance@digitarth.in">grievance@digitarth.in</a>
          <br />
          <strong>डाक पता:</strong> Digitarth Foundation, शाहदरा, दिल्ली  -  110032
          <br />
          <strong>कार्य समय:</strong> सोम - शुक्र, 10:00 - 18:00 IST
        </p>
      </div>
      <p className="lang-en">
        Grievances are acknowledged within 24 hours and resolved within 15
        days.
      </p>
      <p className="lang-hi">
        शिकायतों की पावती 24 घंटे के भीतर दी जाती है और समाधान 15 दिनों के
        भीतर किया जाता है।
      </p>
    </div>
  );
}
