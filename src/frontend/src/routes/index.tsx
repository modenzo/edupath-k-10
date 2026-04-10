import { EduBadge } from "@/components/ui/EduBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
  FEATURES,
  NOTES,
  SUBJECTS,
  TESTIMONIALS,
  VIDEOS,
} from "@/data/mockData";
import type { Note, Subject, Testimonial, VideoLesson } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Play,
  Star,
  Trophy,
  Users,
  Video,
} from "lucide-react";
import { motion } from "motion/react";

/* ─────────────────────────── helpers ────────────────────────── */

const STATS = [
  { icon: Users, value: "10,000+", label: "Students" },
  { icon: BookOpen, value: "500+", label: "Courses" },
  { icon: GraduationCap, value: "50+", label: "Teachers" },
  { icon: Trophy, value: "4", label: "Subjects" },
];

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  f1: <GraduationCap className="w-7 h-7 text-primary" />,
  f2: <Video className="w-7 h-7 text-accent" />,
  f3: <BookOpen className="w-7 h-7 text-emerald-400" />,
  f4: <Trophy className="w-7 h-7 text-yellow-400" />,
  f5: <Play className="w-7 h-7 text-pink-400" />,
  f6: <Users className="w-7 h-7 text-orange-400" />,
};

const SUBJECT_COLORS: Record<string, string> = {
  math: "from-purple-500/20 to-purple-500/5 border-purple-500/20",
  english: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/20",
  science: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20",
  computer: "from-orange-500/20 to-orange-500/5 border-orange-500/20",
};

const SUBJECT_BADGE_VARIANT: Record<
  string,
  "purple" | "cyan" | "green" | "orange"
> = {
  math: "purple",
  english: "cyan",
  science: "green",
  computer: "orange",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          // biome-ignore lint/suspicious/noArrayIndexKey: stable star index
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  );
}

/* ───────────────── Course card (note or video) ───────────────── */

interface CourseCardProps {
  title: string;
  description: string;
  subjectId: string;
  classId: string;
  meta: string;
  icon: React.ReactNode;
  rating: number;
  href: string;
}

function CourseCard({
  title,
  description,
  subjectId,
  classId,
  meta,
  icon,
  rating,
  href,
}: CourseCardProps) {
  const variant = SUBJECT_BADGE_VARIANT[subjectId] ?? "purple";
  const classLabel = classId
    .replace("class-", "Class ")
    .replace("matric", "Matric")
    .replace("prep", "Prep");

  return (
    <Link to={href}>
      <GlassCard
        hover
        data-ocid={`course-card-${title.toLowerCase().replace(/\s+/g, "-")}`}
        className="p-5 h-full flex flex-col gap-3"
      >
        <div className="flex items-start justify-between gap-2">
          <EduBadge variant={variant} className="capitalize">
            {classLabel}
          </EduBadge>
          <div className="p-2 rounded-lg bg-white/5 border border-white/10 flex-shrink-0">
            {icon}
          </div>
        </div>
        <div className="flex-1">
          <h3 className="font-display font-semibold text-base leading-snug mb-2 line-clamp-2">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <StarRating rating={rating} />
          <span className="text-xs text-muted-foreground">{meta}</span>
        </div>
      </GlassCard>
    </Link>
  );
}

/* ─────────────────────── Top courses data ───────────────────── */

interface CourseEntry {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  classId: string;
  meta: string;
  rating: number;
  href: "/notes" | "/videos";
  icon: React.ReactNode;
}

function buildCourses(notes: Note[], videos: VideoLesson[]): CourseEntry[] {
  const fromNotes: CourseEntry[] = notes.slice(0, 3).map((n) => ({
    id: n.id,
    title: n.title,
    description: n.description,
    subjectId: n.subjectId,
    classId: n.classId,
    meta: `${n.pages} pages`,
    rating: 5,
    href: "/notes",
    icon: <BookOpen className="w-4 h-4 text-primary" />,
  }));
  const fromVideos: CourseEntry[] = videos.slice(0, 3).map((v) => ({
    id: v.id,
    title: v.title,
    description: v.description,
    subjectId: v.subjectId,
    classId: v.classId,
    meta: v.duration,
    rating: 5,
    href: "/videos",
    icon: <Play className="w-4 h-4 text-accent" />,
  }));
  return [...fromNotes, ...fromVideos];
}

/* ─────────────────────────── HomePage ────────────────────────── */

export function HomePage() {
  const courses = buildCourses(NOTES, VIDEOS);

  return (
    <div className="overflow-x-hidden">
      {/* ═══════════════════════ Hero ═══════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/assets/generated/hero-education.dim_1200x600.jpg"
            alt=""
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-background/85 to-accent/25" />
        </div>
        {/* Floating blobs */}
        <div className="absolute top-24 left-8 w-72 h-72 bg-primary/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div
          className="absolute bottom-24 right-8 w-96 h-96 bg-accent/15 rounded-full blur-3xl pointer-events-none animate-pulse"
          style={{ animationDelay: "1.5s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <EduBadge variant="purple" className="mb-6 text-sm px-5 py-1.5">
              🎓 Pakistan's #1 K–10 Learning Platform
            </EduBadge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6 leading-[1.08]"
          >
            Learn Smarter,{" "}
            <span className="gradient-text block sm:inline">Achieve More</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Premium video lessons, downloadable notes, and interactive quizzes —
            perfectly aligned to the national curriculum from{" "}
            <span className="text-foreground font-semibold">
              Prep to Matric
            </span>
            .
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/classes">
              <GradientButton size="lg" data-ocid="hero-cta-get-started">
                Get Started <ArrowRight className="w-5 h-5" />
              </GradientButton>
            </Link>
            <Link to="/subjects">
              <GradientButton
                size="lg"
                variant="outline"
                data-ocid="hero-cta-browse"
              >
                Browse Courses
              </GradientButton>
            </Link>
          </motion.div>

          {/* Floating badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-14 flex flex-wrap items-center justify-center gap-3"
          >
            {["Math", "English", "Science", "Computer"].map((s) => (
              <span
                key={s}
                className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 backdrop-blur-sm text-muted-foreground"
              >
                {s}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════ Stats ═══════════════════════ */}
      <section className="bg-muted/30 py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-6 text-center hover:border-primary/20 transition-colors duration-300">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="text-3xl md:text-4xl font-display font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1 font-medium">
                    {stat.label}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ Features ═══════════════════════ */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Everything You Need to Excel"
            subtitle="A complete learning toolkit designed specifically for Pakistani students from Prep to Matric."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.slice(0, 4).map((feature, i) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
              >
                <GlassCard hover className="p-6 h-full flex flex-col gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                    {FEATURE_ICONS[feature.id] ?? (
                      <Trophy className="w-7 h-7 text-primary" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ Top Courses ═══════════════════════ */}
      <section className="py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
            <SectionTitle
              title="Top Courses"
              subtitle="Expert-curated lessons, notes, and quizzes across all subjects."
              centered={false}
              className="mb-0"
            />
            <Link to="/subjects">
              <GradientButton
                variant="outline"
                size="sm"
                data-ocid="courses-view-all"
              >
                View All <ArrowRight className="w-4 h-4" />
              </GradientButton>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <CourseCard {...course} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ Popular Subjects ═══════════════════════ */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Popular Subjects"
            subtitle="Comprehensive content across all four core subjects with expert-curated material."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUBJECTS.map((subject: Subject, i) => {
              const colorClass =
                SUBJECT_COLORS[subject.id] ??
                "from-primary/20 to-primary/5 border-primary/20";
              const badgeVariant =
                SUBJECT_BADGE_VARIANT[subject.id] ?? "purple";
              return (
                <motion.div
                  key={subject.id}
                  initial={{ opacity: 0, scale: 0.93 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <Link to="/subjects">
                    <div
                      data-ocid={`subject-card-${subject.slug}`}
                      className={`group rounded-2xl border bg-gradient-to-br ${colorClass} p-6 text-center h-full flex flex-col items-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer backdrop-blur-xl`}
                    >
                      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                        {subject.icon}
                      </div>
                      <h3 className="font-display font-bold text-lg mb-2">
                        {subject.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2 leading-relaxed">
                        {subject.description}
                      </p>
                      <div className="flex flex-wrap justify-center gap-2 mt-auto">
                        <EduBadge variant={badgeVariant}>
                          {subject.lessonCount} Lessons
                        </EduBadge>
                        <EduBadge variant="outline">
                          {subject.noteCount} Notes
                        </EduBadge>
                      </div>
                      <div className="mt-3 text-xs text-muted-foreground">
                        {(subject.lessonCount * 12).toLocaleString()} enrolled
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ Testimonials ═══════════════════════ */}
      <section className="py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Student Reviews"
            subtitle="Real results from real students across Pakistan."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((t: Testimonial, i) => (
              <motion.div
                key={t.id}
                initial={{
                  opacity: 0,
                  x: i === 0 ? -24 : i === 2 ? 24 : 0,
                  y: i === 1 ? 20 : 0,
                }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.45 }}
              >
                <GlassCard
                  data-ocid={`testimonial-${t.id}`}
                  className="p-6 h-full flex flex-col gap-4 hover:border-primary/20 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between">
                    <StarRating rating={t.rating} />
                    <EduBadge variant="outline">{t.subject}</EduBadge>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/30 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-semibold text-sm truncate">
                        {t.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {t.class}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ CTA Banner ═══════════════════════ */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-accent/15" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <EduBadge variant="purple" className="mb-6 text-sm px-5 py-1.5">
              🚀 Start for Free Today
            </EduBadge>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
              Ready to <span className="gradient-text">Level Up</span>
              <br />
              Your Studies?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Join over{" "}
              <span className="text-foreground font-semibold">
                10,000 students
              </span>{" "}
              already achieving their best results with EduPath.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login">
                <GradientButton size="lg" data-ocid="cta-signup">
                  Get Started Free <ArrowRight className="w-5 h-5" />
                </GradientButton>
              </Link>
              <Link to="/about">
                <GradientButton
                  size="lg"
                  variant="outline"
                  data-ocid="cta-learn-more"
                >
                  Learn More
                </GradientButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
