import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CLASSES } from "@/data/mockData";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { BookOpen, GraduationCap, Users } from "lucide-react";
import { AnimatePresence, type Variants, motion } from "motion/react";

// Filter options matching Prep + Class 1–10 (matric maps to class-10)
const FILTER_OPTIONS = [
  { label: "All Classes", value: "all" },
  { label: "Prep", value: "prep" },
  ...Array.from({ length: 10 }, (_, i) => ({
    label: `Class ${i + 1}`,
    value: `class-${i + 1}`,
  })),
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.38, ease: "easeOut" },
  },
  exit: { opacity: 0, scale: 0.93, transition: { duration: 0.2 } },
};

export function ClassesPage() {
  const navigate = useNavigate();
  // Read ?class= from URL search params via TanStack Router
  const search = useSearch({ strict: false }) as Record<string, string>;
  const activeFilter: string = (search?.class as string) || "all";

  function setFilter(value: string) {
    navigate({
      to: "/classes",
      search: value === "all" ? {} : { class: value },
      replace: true,
    });
  }

  // matric slug maps to "class-10" filter value
  const filteredClasses = CLASSES.filter((cls) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "class-10") {
      return cls.slug === "matric" || cls.slug === "class-10";
    }
    return cls.slug === activeFilter;
  });

  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <SectionTitle
            title="All Classes"
            subtitle="From Prep to Matric — choose your class and explore structured lessons, downloadable notes, and smart quizzes."
          />
        </motion.div>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
          data-ocid="classes-filter-bar"
        >
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              data-ocid={`filter-${opt.value}`}
              onClick={() => setFilter(opt.value)}
              className={[
                "px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border",
                activeFilter === opt.value
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/30 scale-105"
                  : "bg-white/5 border-white/15 text-muted-foreground hover:bg-white/10 hover:text-foreground hover:border-white/25 backdrop-blur-sm",
              ].join(" ")}
            >
              {opt.label}
            </button>
          ))}
        </motion.div>

        {/* Result count */}
        <motion.p
          key={`count-${activeFilter}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-center text-sm text-muted-foreground mb-8"
        >
          {filteredClasses.length === 0
            ? "No classes found"
            : `Showing ${filteredClasses.length} class${filteredClasses.length !== 1 ? "es" : ""}`}
        </motion.p>

        {/* Grid or empty state */}
        <AnimatePresence mode="wait">
          {filteredClasses.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center py-24 gap-4"
              data-ocid="classes-empty-state"
            >
              <span className="text-6xl">🔍</span>
              <h3 className="text-xl font-display font-semibold text-foreground">
                No classes match this filter
              </h3>
              <p className="text-muted-foreground text-center max-w-xs">
                Try a different filter or browse all available classes.
              </p>
              <GradientButton
                variant="outline"
                size="sm"
                onClick={() => setFilter("all")}
                data-ocid="empty-reset-btn"
              >
                Show All Classes
              </GradientButton>
            </motion.div>
          ) : (
            <motion.div
              key={`grid-${activeFilter}`}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              data-ocid="classes-grid"
            >
              {filteredClasses.map((cls, index) => (
                <ClassCard key={cls.id} cls={cls} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// ——— ClassCard ———
interface ClassCardProps {
  cls: (typeof CLASSES)[number];
  index: number;
}

function ClassCard({ cls, index }: ClassCardProps) {
  const navigate = useNavigate();
  // Simulate course count from level
  const courseCount = 4 + cls.level * 2;

  function handleExplore() {
    navigate({ to: "/subjects", search: { class: cls.slug } });
  }

  return (
    <motion.div
      variants={cardVariants}
      className="h-full"
      data-ocid={`class-card-${cls.slug}`}
    >
      <GlassCard
        hover
        className="h-full flex flex-col p-0 overflow-hidden group"
      >
        {/* Top accent stripe with gradient */}
        <div
          className="h-1.5 w-full"
          style={{
            background: `linear-gradient(90deg, oklch(0.72 0.28 ${283 + index * 8}) 0%, oklch(0.75 0.25 200) 100%)`,
          }}
        />

        <div className="flex flex-col flex-1 p-5 gap-4">
          {/* Icon + level badge */}
          <div className="flex items-start justify-between">
            <div className="w-13 h-13 w-[52px] h-[52px] rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center text-2xl shadow-inner transition-transform duration-300 group-hover:scale-110">
              {cls.icon}
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-accent/15 text-accent border border-accent/25">
              {cls.level === 0 ? "Pre-school" : `Grade ${cls.level}`}
            </span>
          </div>

          {/* Name & description */}
          <div>
            <h3 className="text-lg font-display font-bold text-foreground mb-1 leading-tight">
              {cls.name}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {cls.description}
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-2 mt-auto flex-wrap">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>{cls.subjectCount} subjects</span>
            </div>
            <span className="text-border text-xs">·</span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <GraduationCap className="w-3.5 h-3.5 text-accent shrink-0" />
              <span>{courseCount} courses</span>
            </div>
            <span className="text-border text-xs">·</span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{cls.studentCount.toLocaleString()}</span>
            </div>
          </div>

          {/* CTA */}
          <GradientButton
            variant="primary"
            size="sm"
            onClick={handleExplore}
            data-ocid={`explore-subjects-${cls.slug}`}
            className="w-full mt-1"
          >
            Explore Subjects
          </GradientButton>
        </div>
      </GlassCard>
    </motion.div>
  );
}
