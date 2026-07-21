"use client";

import { portfolio } from "@/data/portfolio";

import ContactCard from "./ContactCard";
import ContactForm from "./ContactForm";

export default function Contact() {
  const contact = portfolio.contact;

  return (
    <section
      id="contact"
      className="py-28 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold">
            Contact
          </p>

          <h2 className="text-5xl font-bold mt-6">
            {contact.title}
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-slate-600 leading-8">
            {contact.subtitle}
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          <div className="space-y-6">

            <ContactCard
              icon="email"
              title="Email"
              value={contact.email}
              href={`mailto:${contact.email}`}
            />

            <ContactCard
              icon="phone"
              title="Phone"
              value={contact.phone}
              href={`tel:${contact.phone}`}
            />

            <ContactCard
              icon="location"
              title="Location"
              value={contact.location}
            />

            <ContactCard
              icon="github"
              title="GitHub"
              value={contact.github}
              href={contact.github}
            />

            <ContactCard
              icon="linkedin"
              title="LinkedIn"
              value={contact.linkedin}
              href={contact.linkedin}
            />

          </div>

          <ContactForm />

        </div>

      </div>
    </section>
  );
}