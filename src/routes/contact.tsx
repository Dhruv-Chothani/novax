import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import SiteLayout from "@/components/site/SiteLayout";
import { Section } from "@/components/site/Section";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — NovaX" },
      { name: "description", content: "Let's build something extraordinary. Reach out to the NovaX team." },
      { property: "og:title", content: "Contact NovaX" },
      { property: "og:description", content: "Talk to the NovaX team about your AI project." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <SiteLayout>
      <Section className="pt-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-mono uppercase tracking-widest text-muted-foreground mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.85_0.18_200)] animate-pulse" />
              Get in touch
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-gradient leading-tight">Let's build something extraordinary</h1>
            <p className="mt-5 text-muted-foreground">
              Tell us about your project. We'll respond within one business day.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="lg:col-span-2 glass rounded-3xl p-8 space-y-6"
            >
              <div>
                <h3 className="text-2xl font-bold text-gradient-neon mb-2">Reach us</h3>
                <p className="text-sm text-muted-foreground">We're a remote-first team across SF, Berlin and Tokyo.</p>
              </div>
              {[
                { icon: Mail, label: "Email", v: "hello@novax.ai" },
                { icon: Phone, label: "Phone", v: "+1 (415) 555-0142" },
                { icon: MapPin, label: "HQ", v: "San Francisco, CA" },
              ].map((c) => (
                <div key={c.label} className="flex gap-4 items-start">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[oklch(0.7_0.22_250)] to-[oklch(0.7_0.25_300)] grid place-items-center shrink-0">
                    <c.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</div>
                    <div className="font-medium mt-0.5">{c.v}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="lg:col-span-3 glass-strong rounded-3xl p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" required className="glass border-white/10 h-11" placeholder="Ada Lovelace" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required className="glass border-white/10 h-11" placeholder="ada@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" className="glass border-white/10 h-11" placeholder="NovaX Industries" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="msg">Tell us about your project</Label>
                <Textarea id="msg" required rows={6} className="glass border-white/10 resize-none" placeholder="We want to build…" />
              </div>
              <button
                type="submit"
                disabled={sent}
                className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[oklch(0.6_0.22_250)] to-[oklch(0.6_0.25_300)] glow-blue hover:shadow-[0_0_60px_oklch(0.7_0.25_290/0.9)] transition-all disabled:opacity-70"
              >
                {sent ? (<><CheckCircle2 className="h-4 w-4" /> Message sent</>) : (<>Send message <Send className="h-4 w-4" /></>)}
              </button>
            </motion.form>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
