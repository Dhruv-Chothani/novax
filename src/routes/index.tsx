import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Bot, Cpu, Sparkles, Zap, Shield, LineChart, Workflow } from "lucide-react";
import { lazy, Suspense } from "react";
import SiteLayout from "@/components/site/SiteLayout";
import { Section, SectionHeader } from "@/components/site/Section";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NovaX — Cinematic AI for Ambitious Teams" },
      { name: "description", content: "NovaX builds futuristic AI systems: agents, vision, and intelligent automation engineered for scale." },
      { property: "og:title", content: "NovaX — Cinematic AI" },
      { property: "og:description", content: "Futuristic AI products for ambitious teams." },
    ],
  }),
  component: Home,
});

const features = [
  { icon: Brain, title: "Neural Reasoning", desc: "Transformer-grade reasoning tuned for production workloads with sub-second latency." },
  { icon: Bot, title: "Autonomous Agents", desc: "Goal-driven agents that plan, retrieve, and execute across your stack — safely." },
  { icon: Cpu, title: "Edge Inference", desc: "Run models at the edge with GPU-accelerated runtimes and zero cold-start." },
  { icon: Shield, title: "Enterprise Trust", desc: "SOC 2 ready. Private VPC, audit logs, and policy-aware data routing." },
  { icon: LineChart, title: "Realtime Analytics", desc: "Stream-grade observability across prompts, tools, agents, and outcomes." },
  { icon: Workflow, title: "Composable Workflows", desc: "Drop-in primitives for orchestration: tools, retrievers, evaluators, gates." },
];

const stats = [
  { v: "120ms", l: "Median latency" },
  { v: "99.99%", l: "Uptime SLA" },
  { v: "8.4B", l: "Tokens / day" },
  { v: "230+", l: "Enterprises" },
];

function Home() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-0 bg-[var(--gradient-glow)]" />
        <Suspense fallback={null}>
          <HeroScene className="opacity-90" />
        </Suspense>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-mono uppercase tracking-widest mb-8"
          >
            <Sparkles className="h-3.5 w-3.5 text-[oklch(0.85_0.18_200)]" />
            Introducing NovaX OS — v4.0
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.05] text-gradient max-w-5xl mx-auto"
          >
            Engineering the future of intelligence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-7 text-base md:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            A cinematic AI platform for autonomous agents, vision, and reasoning —
            engineered to ship, scale, and astonish.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link
              to="/services"
              className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[oklch(0.6_0.22_250)] to-[oklch(0.6_0.25_300)] glow-blue hover:shadow-[0_0_60px_oklch(0.7_0.25_290/0.9)] transition-all"
            >
              Explore the platform
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold glass hover:bg-white/10 transition-colors"
            >
              Book a demo
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {stats.map((s) => (
              <div key={s.l} className="glass rounded-2xl p-5">
                <div className="text-2xl md:text-3xl font-bold text-gradient-neon">{s.v}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <Section>
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Capabilities"
            title="Everything you need to ship intelligent products"
            sub="A modular AI stack engineered from the silicon up — composable, observable, and production-grade."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.06, duration: 0.6 }}
                className="group relative rounded-3xl glass border-gradient p-7 hover:bg-white/[0.06] transition-colors"
              >
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[oklch(0.7_0.22_250)] to-[oklch(0.7_0.25_300)] grid place-items-center mb-5 group-hover:scale-110 transition-transform">
                  <f.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[2rem] glass-strong p-10 md:p-16 text-center"
          >
            <div className="absolute inset-0 bg-[var(--gradient-glow)] opacity-70" />
            <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[oklch(0.7_0.22_250)] blur-[120px] opacity-30" />
            <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[oklch(0.7_0.25_300)] blur-[120px] opacity-30" />
            <div className="relative">
              <Zap className="h-10 w-10 mx-auto text-[oklch(0.85_0.18_200)] animate-pulse-glow rounded-full" />
              <h3 className="mt-6 text-3xl md:text-5xl font-bold text-gradient max-w-3xl mx-auto">
                Ready to build the future?
              </h3>
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
                Talk to our team. We'll architect, prototype, and ship your AI product in weeks.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[oklch(0.6_0.22_250)] to-[oklch(0.6_0.25_300)] glow-primary"
              >
                Start a conversation <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>
    </SiteLayout>
  );
}
