"use client";

import { useState } from "react";

const industries = [
  {
    name: "Startups",
    points: ["MVP for Android, iOS, or both", "A scoped first release", "Room to add features after launch"],
  },
  {
    name: "Healthcare",
    points: ["Appointments and patient records", "Staff workflows", "Secure access for clinics"],
  },
  {
    name: "Dental",
    points: ["Chair schedules and visits", "Treatment and billing records", "Clinic operations in one app"],
  },
  {
    name: "Fertility",
    points: ["Cycle and visit tracking", "Treatment step updates", "Clinic and patient coordination"],
  },
  {
    name: "E-commerce",
    points: ["Catalog, cart, and checkout", "Orders and inventory", "Customer accounts"],
  },
  {
    name: "Education",
    points: ["Courses and enrollment", "Student progress", "Admin and teacher tools"],
  },
  {
    name: "Real Estate",
    points: ["Listings and inquiries", "Site-visit scheduling", "Agent follow-up"],
  },
  {
    name: "Finance",
    points: ["Accounts and transactions", "Approvals and records", "Secure client access"],
  },
  {
    name: "Logistics",
    points: ["Dispatch and tracking", "Delivery status", "Fleet and route updates"],
  },
  {
    name: "Service Businesses",
    points: ["Bookings and job status", "Customer updates", "Team scheduling"],
  },
];

export default function IndustryList() {
  const [active, setActive] = useState<string | null>(null);
  const current = industries.find((item) => item.name === active) ?? null;

  function show(name: string) {
    setActive(name);
  }

  function hideIfHoverDevice() {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setActive(null);
    }
  }

  return (
    <div
      className="landing-industry"
      onMouseLeave={hideIfHoverDevice}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (!(next instanceof Node) || !event.currentTarget.contains(next)) {
          setActive(null);
        }
      }}
    >
      <ul className="landing-industry-grid">
        {industries.map((item) => {
          const selected = item.name === active;
          return (
            <li key={item.name}>
              <button
                type="button"
                className={selected ? "is-active" : undefined}
                aria-expanded={selected}
                aria-controls="industry-detail"
                onMouseEnter={() => show(item.name)}
                onFocus={() => show(item.name)}
                onClick={() => show(item.name)}
              >
                {item.name}
              </button>
            </li>
          );
        })}
      </ul>
      <div
        id="industry-detail"
        className={`landing-industry-detail${current ? " is-open" : ""}`}
        aria-live="polite"
      >
        {current ? (
          <>
            <h3>{current.name}</h3>
            <ul>
              {current.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </>
        ) : (
          <p>Hover an industry to see what we build for it.</p>
        )}
      </div>
    </div>
  );
}
