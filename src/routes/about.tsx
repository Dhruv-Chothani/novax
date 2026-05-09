import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Rocket, Eye, Heart, Users } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import { Section, SectionHeader } from "@/components/site/Section";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — NovaX" },
      { name: "description", content: "We're a team of researchers and engineers building cinematic AI from first principles." },
      { property: "og:title", content: "About NovaX" },
      { property: "og:description", content: "Researchers and engineers building cinematic AI." },
    ],
  }),
  component: About,
});

const values = [
  { icon: Rocket, title: "Velocity", desc: "We ship daily. Bold ideas, calm execution." },
  { icon: Eye, title: "Vision", desc: "We design for the next decade, not the next quarter." },
  { icon: Heart, title: "Craft", desc: "Pixels, prompts, performance — every detail matters." },
  { icon: Users, title: "People", desc: "Diverse minds. Shared mission. Quiet ambition." },
];

const milestones = [
  { y: "2022", t: "NovaX founded", d: "Three friends, one mission: production AI without the friction." },
  { y: "2023", t: "Series A — $42M", d: "Backed by leading deep-tech investors. Team grows to 38." },
  { y: "2024", t: "NovaX OS launched", d: "Our agent operating system goes GA across 11 industries." },
  { y: "2026", t: "Global scale", d: "Serving 230+ enterprises across 40 countries with 8.4B daily tokens." },
];

function About() {
  return (
    <SiteLayout>
      <Section className="pt-12">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Our story"
            title="We build intelligence with intention"
            sub="NovaX is a research-led AI lab and product studio. We believe the next generation of software will think — and we're engineering the substrate."
          />

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="glass rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold text-gradient-neon mb-3">Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                Make advanced AI a calm, dependable layer of every product — invisible when it should be, brilliant when it counts.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="glass rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold text-gradient-neon mb-3">Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                A world where every team has access to autonomous, trustworthy intelligence — composable like Lego, reliable like infrastructure.
              </p>
            </motion.div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container mx-auto px-4">
          <SectionHeader eyebrow="What we believe" title="Values that compound" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }}
                className="glass rounded-3xl p-6 hover:bg-white/[0.06] transition-colors"
              >
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[oklch(0.7_0.22_250)] to-[oklch(0.7_0.25_300)] grid place-items-center mb-4">
                  <v.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-lg mb-2">{v.title}</h4>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="container mx-auto px-4">
          <SectionHeader eyebrow="Timeline" title="Built in public, scaled with care" />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[oklch(0.7_0.22_265)] to-transparent" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.y}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`relative grid md:grid-cols-2 gap-6 mb-10 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
              >
                <div className={`pl-12 md:pl-0 ${i % 2 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"}`}>
                  <div className="text-sm font-mono text-[oklch(0.85_0.18_200)]">{m.y}</div>
                  <h4 className="text-xl font-semibold mt-1">{m.t}</h4>
                  <p className="text-sm text-muted-foreground mt-2">{m.d}</p>
                </div>
                <div className="hidden md:block" />
                <span className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2 h-3 w-3 rounded-full bg-gradient-to-r from-[oklch(0.7_0.22_250)] to-[oklch(0.7_0.25_300)] glow-primary" />
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
