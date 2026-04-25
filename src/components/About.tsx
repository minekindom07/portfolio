"use client";

import { ScrollReveal } from "./ScrollReveal";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="relative py-16 md:py-24 lg:py-32 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-accent font-mono text-sm">01.</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              About me
            </h2>
            <div className="flex-1 h-px bg-border ml-4 max-w-[200px]" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-5 gap-12 mt-12">
          {/* Text content */}
          <div className="md:col-span-3 space-y-6">
            <ScrollReveal delay={0.1}>
              <p className="text-muted leading-relaxed text-lg">
                I&apos;m a passionate full-stack developer who thrives on turning
                complex problems into elegant, user-centric solutions. With a
                deep love for clean code and modern design, I build applications
                that not only work flawlessly but also look stunning.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-muted leading-relaxed text-lg">
                My journey in development has taken me across the entire stack —
                from crafting pixel-perfect interfaces with{" "}
                <span className="text-foreground font-medium">React</span> and{" "}
                <span className="text-foreground font-medium">Next.js</span>, to
                architecting robust backends with{" "}
                <span className="text-foreground font-medium">Node.js</span> and{" "}
                <span className="text-foreground font-medium">AWS</span>. I also
                bring a creative edge with skills in video editing and design.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-muted leading-relaxed text-lg">
                When I&apos;m not coding, you&apos;ll find me exploring new technologies,
                contributing to open-source projects, or crafting visual content
                that tells a story.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="flex flex-wrap gap-3 pt-4">
                {["Problem Solver", "Clean Code Advocate", "UI/UX Enthusiast", "Continuous Learner"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 text-xs font-mono text-accent bg-accent/5 border border-accent/10 rounded-lg"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Profile card */}
          <div className="md:col-span-2">
            <ScrollReveal delay={0.3}>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-br from-accent/20 to-indigo-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative rounded-2xl border border-border bg-card p-6 space-y-6">
                  <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-accent/10 to-indigo-500/10 border border-border flex items-center justify-center overflow-hidden relative">
                    <Image
                      src="/myPfp.jpeg"
                      alt="Amirdesh LB"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg">Amirdesh LB</h3>
                    <p className="text-sm text-muted">Full-Stack Developer</p>
                    <div className="section-divider" />
                    <div className="space-y-2 text-sm text-muted">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0 1 15 0Z" />
                        </svg>
                        India
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>
                        Open to work
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
