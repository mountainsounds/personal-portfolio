import type { Metadata } from "next";
import Image from "next/image";

import ContactForm from "@/components/contact-form";
import SiteShell from "@/components/site-shell";
import portrait from "@/public/profile.jpg";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send Zack Sawyer a note about a project or a climb.",
};

export default function ContactPage() {
  return (
    <SiteShell page="contact">
      <section className="contact">
        <div className="contact__intro">
          <Image src={portrait} width={88} height={88} alt="Zack Sawyer" />
          <h1>
            Get in touch<span className="period">.</span>
          </h1>
          <p>
            Tell me what you’re working on, ask about a project here, or send me
            the name of a climb I ought to try.
          </p>
        </div>
        <ContactForm />
      </section>
    </SiteShell>
  );
}
