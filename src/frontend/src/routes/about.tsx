import { PageLayout } from "@/components/layout/PageLayout";
import { EduBadge } from "@/components/ui/EduBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FEATURES, TEAM_MEMBERS } from "@/data/mockData";
import {
  BookOpen,
  Eye,
  Globe,
  GraduationCap,
  Layers,
  Rocket,
  ShieldCheck,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub, SiX } from "react-icons/si";

// ─── Animated Counter ──────────────────────────────────────────────────────────
function AnimatedCounter({
  target,
  suffix = "",
  duration = 2000,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!started) return;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [started, target, duration]);

  return (
    <motion.span
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true }}
    >
      {display.toLocaleString()}
      {suffix}
    </motion.span>
  );
}

// ─── Stats Data ──────────────────────────────────────────────────────────────
const STATS = [
  { icon: Users, label: "Active Students", value: 10000, suffix: "+" },
  { icon: BookOpen, label: "Total Courses", value: 500, suffix: "+" },
  { icon: GraduationCap, label: "Expert Teachers", value: 50, suffix: "+" },
  { icon: Layers, label: "Core Subjects", value: 4, suffix: "" },
];

// ─── Why Choose Us Icons ──────────────────────────────────────────────────────
const WHY_ICONS: Record<string, React.FC<{ className?: string }>> = {
  f1: Target,
  f2: Rocket,
  f3: ShieldCheck,
  f4: Zap,
  f5: Globe,
  f6: Users,
};

const AVATAR_GRADIENTS = [
  "from-purple-600 via-violet-500 to-indigo-600",
  "from-cyan-500 via-blue-500 to-indigo-600",
  "from-pink-500 via-rose-500 to-fuchsia-600",
  "from-emerald-500 via-teal-500 to-cyan-600",
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export function AboutPage() {
  return (
    <PageLayout>
      {/* ── Hero Banner ─────────────────────────────────────────────────── */}
      <section
        className="relative rounded-3xl overflow-hidden mb-20 py-20 px-6 md:px-16 text-center"
        data-ocid="about-hero"
      >
        {/* Background gradient layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/20 pointer-events-none" />
        <div className="absolute inset-0 backdrop-blur-3xl bg-white/[0.02] pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <EduBadge variant="purple" className="mb-6 text-sm px-4 py-1">
              Est. 2022 · Pakistan's #1 K-10 Platform
            </EduBadge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold gradient-text mb-6 leading-tight"
          >
            About EduPath
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8"
          >
            We're on a mission to make world-class, curriculum-aligned education
            accessible to every student in Pakistan — from Prep to Matric —
            completely free, beautifully designed, and always within reach.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <GlassCard className="inline-block px-8 py-4 max-w-2xl">
              <p className="text-muted-foreground text-base leading-relaxed">
                Founded in 2022 by educators and engineers, EduPath has grown
                into Pakistan's most-loved learning platform — serving 10,000+
                students across all provinces with expert video lessons,
                downloadable notes, and interactive quizzes.
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* ── Mission & Vision ────────────────────────────────────────────── */}
      <section className="mb-20" data-ocid="about-mission-vision">
        <SectionTitle
          title="Mission & Vision"
          subtitle="Two guiding stars that shape every decision we make at EduPath."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard
              hover
              className="h-full p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />
              <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <EduBadge variant="purple" className="mb-4">
                Our Mission
              </EduBadge>
              <h3 className="font-display font-bold text-2xl mb-4">
                Making Quality Education Universal
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our mission is to eliminate the education gap between urban and
                rural Pakistan by delivering premium, curriculum-aligned
                learning resources to every student from Prep to Matric —
                absolutely free.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We do this through expert-crafted video lessons, comprehensive
                notes, and adaptive quizzes that meet students exactly where
                they are.
              </p>
            </GlassCard>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <GlassCard
              hover
              className="h-full p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />
              <div className="w-14 h-14 rounded-2xl bg-accent/20 border border-accent/30 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-accent" />
              </div>
              <EduBadge variant="cyan" className="mb-4">
                Our Vision
              </EduBadge>
              <h3 className="font-display font-bold text-2xl mb-4">
                A Literate, Empowered Pakistan
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We envision a Pakistan where every child — regardless of
                geography, income, or circumstance — has the tools and
                confidence to excel academically and contribute to the nation's
                future.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By 2030, we aim to reach 1 million students, partner with 500+
                schools, and become the gold standard for K-10 digital education
                across South Asia.
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* ── Platform Stats ──────────────────────────────────────────────── */}
      <section className="mb-20" data-ocid="about-stats">
        <div className="relative rounded-3xl overflow-hidden py-16 px-6">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/10 to-accent/20 pointer-events-none" />
          <div className="absolute inset-0 backdrop-blur-sm bg-white/[0.01] pointer-events-none" />

          <div className="relative z-10">
            <SectionTitle
              title="EduPath by the Numbers"
              subtitle="Real impact, real students, real results."
            />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                >
                  <GlassCard className="p-6 text-center" hover>
                    <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto mb-4">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-4xl md:text-5xl font-display font-bold gradient-text mb-2">
                      <AnimatedCounter
                        target={stat.value}
                        suffix={stat.suffix}
                        duration={1.8}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground font-medium">
                      {stat.label}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ───────────────────────────────────────────────── */}
      <section className="mb-20" data-ocid="about-why-us">
        <SectionTitle
          title="Why Choose EduPath?"
          subtitle="Built for students, by educators — with love for Pakistan's next generation."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.slice(0, 4).map((feature, i) => {
            const Icon = WHY_ICONS[feature.id] ?? Target;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                data-ocid={`why-card-${feature.id}`}
              >
                <GlassCard hover className="p-6 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-accent/20 border border-primary/20 flex items-center justify-center mb-4 flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── Team ────────────────────────────────────────────────────────── */}
      <section className="mb-20" data-ocid="about-team">
        <SectionTitle
          title="Meet the Team"
          subtitle="Passionate educators and engineers working to transform learning in Pakistan."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              data-ocid={`team-card-${member.id}`}
            >
              <GlassCard hover className="p-6 text-center h-full flex flex-col">
                {/* Gradient avatar */}
                <div
                  className={`w-20 h-20 rounded-full bg-gradient-to-br ${AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]} mx-auto mb-4 flex items-center justify-center ring-2 ring-primary/30 flex-shrink-0`}
                >
                  <span className="text-2xl font-display font-bold text-white select-none">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg mb-1 min-w-0 truncate">
                  {member.name}
                </h3>
                <EduBadge variant="purple" className="mb-3 mx-auto">
                  {member.role}
                </EduBadge>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                  {member.bio}
                </p>
                <div className="flex items-center justify-center gap-3">
                  {member.socials.linkedin && (
                    <a
                      href={member.socials.linkedin}
                      aria-label={`${member.name} on LinkedIn`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <FaLinkedin className="w-4 h-4" />
                    </a>
                  )}
                  {member.socials.twitter && (
                    <a
                      href={member.socials.twitter}
                      aria-label={`${member.name} on X`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <SiX className="w-4 h-4" />
                    </a>
                  )}
                  {member.socials.github && (
                    <a
                      href={member.socials.github}
                      aria-label={`${member.name} on GitHub`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <SiGithub className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
