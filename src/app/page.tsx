import { AboutSection } from "@/components/home/about-section";
import { ContactSection } from "@/components/home/contact-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { FeaturedWork } from "@/components/home/featured-work";
import { Hero } from "@/components/home/hero";
import { ProjectIndex } from "@/components/home/project-index";
import { Section } from "@/components/section";
import { education } from "@/content/about";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  image: `${siteUrl}/opengraph-image`,
  sameAs: Object.values(profile.links),
  alumniOf: education.map((e) => ({
    "@type": "CollegeOrUniversity",
    name: e.school,
  })),
  worksFor: experience
    .filter((r) => r.period.includes("now"))
    .map((r) => ({ "@type": "Organization", name: r.org })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <FeaturedWork />
      <Section
        id="projects"
        title="All projects"
        intro="Everything I've built, newest first. Filter by topic or search for a technology."
      >
        <ProjectIndex />
      </Section>
      <ExperienceSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
