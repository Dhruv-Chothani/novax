import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Cpu, Eye, MessageSquare, Network, ShieldCheck } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import { Section, SectionHeader } from "@/components/site/Section";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — NovaX" },
      { name: "description", content: "AI agents, computer vision, conversational systems, and edge inference — engineered for production." },
      { property: "og:title", content: "NovaX Services" },
      { property: "og:description", content: "Production AI services: agents, vision, conversation, edge." },
    ],
  }),
  component: Services,
});

const services = [
  { icon: Bot, title: "Autonomous Agents", desc: "Multi-step agents with tool-use, memory, and policy gates. Production-ready from day one.", tags: ["LangGraph", "RAG", "Tool-use"] },
  { icon: Eye, title: "Computer Vision", desc: "Detection, segmentation, and OCR pipelines tuned for real-world latency and accuracy.", tags: ["YOLO v9", "SAM", "Edge"] },
  { icon: MessageSquare, title: "Conversational AI", desc: "Voice and chat experiences with sub-second TTFB and brand-perfect persona alignment.", tags: ["Voice", "Streaming", "RTC"] },
  { icon: Cpu, title: "Edge Inference", desc: "GPU and ASIC-accelerated runtimes for on-device and private-cloud deployments.", tags: ["TensorRT", "ONNX", "WASM"] },
  { icon: Network, title: "Data & RAG", desc: "Hybrid retrieval, vector + keyword + reranker, with evals you can trust.", tags: ["Vectors", "Reranking", "Eval"] },
  { icon: ShieldCheck, title: "AI Governance", desc: "Audit trails, red-teaming, and policy engines for safe enterprise rollout.", tags: ["SOC 2", "Audit", "PII"] },
];

const process = [
  { n: "01", t: "Discover", d: "Workshop your goals, constraints, and data landscape." },
  { n: "02", t: "Design", d: "Architecture, models, and UX defined in a 2-week sprint." },
  { n: "03", t: "Build", d: "Production-grade build with weekly demos and continuous evals." },
  { n: "04", t: "Scale", d: "Observability, optimization, and 24/7 reliability operations." },
];

function Services() {
  return (
    <SiteLayout>
      <Section className="pt-12">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="What we do"
            title="AI services engineered for outcomes"
            sub="From research prototypes to globally distributed agents — we deliver the full stack."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.6 }}
                className="group relative rounded-3xl glass border-gradient p-7 hover:bg-white/[0.06] transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[oklch(0.7_0.22_250)] to-[oklch(0.7_0.25_300)] grid place-items-center">
                    <s.icon className="h-6 w-6 text-white" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider glass text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="container mx-auto px-4">
          <SectionHeader eyebrow="Process" title="From idea to scale in weeks" />
          <div className="grid md:grid-cols-4 gap-5">
            {process.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }}
                className="relative glass rounded-3xl p-6"
              >
                <div className="text-5xl font-bold text-gradient-neon">{p.n}</div>
                <h4 className="mt-3 text-lg font-semibold">{p.t}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[oklch(0.6_0.22_250)] to-[oklch(0.6_0.25_300)] glow-blue"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
