import Link from "next/link";
import GitHubActivity from "@/components/GitHubActivity";
import { experience } from "@/data/portfolio";

export default function Hero() {
  const wilcon = experience.find((company) => company.id === "wilcon")!;
  const aboitiz = experience.find((company) => company.id === "aboitiz-foods")!;
  const schneider = experience.find((company) => company.id === "schneider-electric")!;

  return (
    <section className="bio" aria-labelledby="bio-tab">
      <p>
        Based in Manila, I build enterprise applications and automate everyday workflows
        at <Link href={`/companies/${wilcon.id}`}>{wilcon.company}</Link>, and I'm currently
        a <Link href="/companies/devcon-manila">Frontend Developer</Link> in DEVCON Manila's Technology Office, where I lead the UI/UX and 
        workflow design of Built in Manila.
      </p>
      <p>
        Previously, I worked as a software developer intern at{" "}
        <Link href={`/companies/${aboitiz.id}`}>{aboitiz.company}</Link>,
        building a payment request application. Before that, I joined{" "}
        <Link href={`/companies/${schneider.id}`}>{schneider.company}</Link>{" "}
        as a digital transformation intern, working on an interactive
        container-filling simulation.
      </p>
      <p>
        I enjoy turning everyday problems into useful software. I don't have a
        niche yet. My focus is software development, and I'm curious about
        AI models and the cloud, so I'm exploring where they fit.
      </p>
      <GitHubActivity />
    </section>
  );
}
