import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={cn("py-20 md:py-28", className)}>{children}</section>;
}

export function SectionHeader({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="max-w-3xl mx-auto text-center mb-16"
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-mono uppercase tracking-widest text-muted-foreground mb-5">
          <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.85_0.18_200)] animate-pulse" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-gradient leading-tight">
        {title}
      </h2>
      {sub && <p className="mt-5 text-base md:text-lg text-muted-foreground">{sub}</p>}
    </motion.div>
  );
}
