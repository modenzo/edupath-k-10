import { EduBadge } from "@/components/ui/EduBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CLASSES, SUBJECTS } from "@/data/mockData";
import type { Subject } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Beaker,
  BookOpen,
  Calculator,
  ChevronDown,
  ChevronUp,
  type LucideIcon,
  Monitor,
  Users,
  Zap,
} from "lucide-react";
import type { Variants } from "motion/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

// ─── subject metadata ──────────────────────────────────────────────────────────

type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

interface SubjectMeta {
  Icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  difficulty: DifficultyLevel;
  studentCount: number;
  topics: string[];
}

const SUBJECT_META: Record<string, SubjectMeta> = {
  math: {
    Icon: Calculator,
    iconBg: "bg-primary/20",
    iconColor: "text-primary",
    difficulty: "Intermediate",
    studentCount: 4820,
    topics: [
      "Number Systems & Operations",
      "Algebra & Linear Equations",
      "Geometry & Mensuration",
      "Fractions, Decimals & Percentages",
      "Statistics & Data Handling",
      "Quadratic Equations",
      "Trigonometry",
      "Coordinate Geometry",
    ],
  },
  english: {
    Icon: BookOpen,
    iconBg: "bg-accent/20",
    iconColor: "text-accent",
    difficulty: "Beginner",
    studentCount: 5140,
    topics: [
      "Grammar & Parts of Speech",
      "Reading Comprehension",
      "Creative Writing",
      "Tenses & Voice",
      "Direct & Indirect Speech",
      "Essay & Letter Writing",
      "Poetry & Prose",
      "Vocabulary Building",
    ],
  },
  science: {
    Icon: Beaker,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    difficulty: "Advanced",
    studentCount: 4360,
    topics: [
      "Cell Biology & Genetics",
      "Photosynthesis & Respiration",
      "Newton's Laws of Motion",
      "Electricity & Circuits",
      "Chemical Bonding",
      "The Periodic Table",
      "Human Body Systems",
      "Ecosystems & Environment",
    ],
  },
  computer: {
    Icon: Monitor,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    difficulty: "Beginner",
    studentCount: 3910,
    topics: [
      "Digital Literacy & Hardware",
      "Microsoft Office Suite",
      "Introduction to Python",
      "HTML & CSS Basics",
      "Data Structures & Algorithms",
      "Internet Safety & Ethics",
      "Spreadsheets & Databases",
      "Computational Thinking",
    ],
  },
};

const DIFFICULTY_BADGE: Record<DifficultyLevel, "cyan" | "orange" | "purple"> =
  {
    Beginner: "cyan",
    Intermediate: "purple",
    Advanced: "orange",
  };

const COLOR_BADGE: Record<string, "purple" | "cyan" | "green" | "orange"> = {
  purple: "purple",
  cyan: "cyan",
  green: "green",
  orange: "orange",
};

// ─── helpers ───────────────────────────────────────────────────────────────────

function readSearchParams() {
  const p = new URLSearchParams(window.location.search);
  return {
    classId: p.get("class") ?? "all",
    subjectId: p.get("subject") ?? "",
  };
}

// ─── main page ─────────────────────────────────────────────────────────────────

export function SubjectsPage() {
  const shouldReduceMotion = useReducedMotion();

  const [classFilter, setClassFilter] = useState(
    () => readSearchParams().classId,
  );
  const [expandedId, setExpandedId] = useState<string | null>(
    () => readSearchParams().subjectId || null,
  );

  // Sync URL whenever filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (classFilter !== "all") params.set("class", classFilter);
    if (expandedId) params.set("subject", expandedId);
    const search = params.toString();
    const newUrl = search
      ? `${window.location.pathname}?${search}`
      : window.location.pathname;
    window.history.replaceState(null, "", newUrl);
  }, [classFilter, expandedId]);

  // Read URL on mount only (handles external links with params)
  useEffect(() => {
    const { classId, subjectId } = readSearchParams();
    setClassFilter(classId);
    if (subjectId) setExpandedId(subjectId);
  }, []);

  const filteredSubjects =
    classFilter === "all"
      ? SUBJECTS
      : SUBJECTS.filter((s) => s.classIds.includes(classFilter));

  const handleCardClick = (id: string) =>
    setExpandedId((prev) => (prev === id ? null : id));

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <SectionTitle
          title="Explore Subjects"
          subtitle="Curriculum-aligned content for Mathematics, English, Science, and Computer Science — from Prep through Matric."
        />
      </motion.div>

      {/* Class Filter */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-10"
      >
        <div
          className="flex items-center gap-3 flex-wrap justify-center"
          data-ocid="subjects-class-filter"
        >
          <span className="text-sm text-muted-foreground font-medium mr-1 hidden sm:block">
            Filter by Class:
          </span>
          <ClassFilterButton
            value="all"
            current={classFilter}
            label="All Classes"
            onSelect={setClassFilter}
          />
          {CLASSES.map((cls) => (
            <ClassFilterButton
              key={cls.id}
              value={cls.id}
              current={classFilter}
              label={cls.name}
              onSelect={setClassFilter}
            />
          ))}
        </div>
      </motion.div>

      {/* Subject Cards Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-7"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence>
          {filteredSubjects.length === 0 && (
            <motion.div
              className="col-span-2 text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              data-ocid="subjects-empty"
            >
              <Zap className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">
                No subjects available for this class yet.
              </p>
              <GradientButton
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => setClassFilter("all")}
              >
                Show All Subjects
              </GradientButton>
            </motion.div>
          )}
        </AnimatePresence>

        {filteredSubjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            subject={subject}
            meta={SUBJECT_META[subject.id]}
            expanded={expandedId === subject.id}
            onToggle={() => handleCardClick(subject.id)}
            variants={cardVariants}
          />
        ))}
      </motion.div>
    </div>
  );
}

// ─── class filter button ───────────────────────────────────────────────────────

interface ClassFilterButtonProps {
  value: string;
  current: string;
  label: string;
  onSelect: (v: string) => void;
}

function ClassFilterButton({
  value,
  current,
  label,
  onSelect,
}: ClassFilterButtonProps) {
  const active = value === current;
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      data-ocid={`class-filter-${value}`}
      className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
        active
          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30 scale-105"
          : "bg-white/5 border border-white/10 text-muted-foreground hover:bg-white/10 hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}

// ─── subject card ──────────────────────────────────────────────────────────────

interface SubjectCardProps {
  subject: Subject;
  meta: SubjectMeta | undefined;
  expanded: boolean;
  onToggle: () => void;
  variants: Variants;
}

function SubjectCard({
  subject,
  meta,
  expanded,
  onToggle,
  variants,
}: SubjectCardProps) {
  const Icon = meta?.Icon ?? BookOpen;
  const difficulty = meta?.difficulty ?? "Beginner";
  const studentCount = meta?.studentCount ?? 0;
  const topics = meta?.topics ?? [];
  const iconBg = meta?.iconBg ?? "bg-primary/20";
  const iconColor = meta?.iconColor ?? "text-primary";

  return (
    <motion.div variants={variants} data-ocid={`subject-card-${subject.id}`}>
      <GlassCard hover className="overflow-hidden" onClick={onToggle}>
        {/* Card main body */}
        <div className="p-7">
          <div className="flex items-start gap-5">
            {/* Icon */}
            <div
              className={`w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center flex-shrink-0 shadow-lg`}
            >
              <Icon className={`w-7 h-7 ${iconColor}`} />
            </div>

            {/* Title & badges */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h2 className="font-display font-bold text-xl leading-tight">
                  {subject.name}
                </h2>
                <EduBadge variant={DIFFICULTY_BADGE[difficulty]}>
                  {difficulty}
                </EduBadge>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Users className="w-3.5 h-3.5" />
                <span>{studentCount.toLocaleString()} students</span>
                <span className="mx-1 opacity-40">·</span>
                <EduBadge variant={COLOR_BADGE[subject.color] ?? "purple"}>
                  {subject.classIds.length} classes
                </EduBadge>
              </div>
            </div>

            {/* Expand toggle */}
            <button
              type="button"
              aria-label={expanded ? "Collapse" : "Expand details"}
              onClick={(e) => {
                e.stopPropagation();
                onToggle();
              }}
              className="ml-auto flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/20 transition-all duration-200"
              data-ocid={`subject-expand-${subject.id}`}
            >
              {expanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed mt-4 text-sm">
            {subject.description}
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mt-5">
            <StatChip icon="📹" value={subject.lessonCount} label="Videos" />
            <StatChip icon="📄" value={subject.noteCount} label="Notes" />
            <StatChip icon="🎯" value={subject.quizCount} label="Quizzes" />
          </div>
        </div>

        {/* Expandable detail panel */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-7 pb-7 border-t border-white/10 pt-5">
                <h3 className="font-display font-semibold text-base mb-4 gradient-text">
                  Topics Covered
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                  {topics.map((topic, i) => (
                    <motion.li
                      key={topic}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.25 }}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {topic}
                    </motion.li>
                  ))}
                </ul>

                {/* CTA buttons */}
                <div className="flex gap-3 flex-wrap">
                  <Link
                    to="/notes"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 min-w-[100px]"
                  >
                    <GradientButton
                      size="sm"
                      variant="outline"
                      className="w-full"
                      data-ocid={`subject-notes-${subject.id}`}
                    >
                      <BookOpen className="w-4 h-4" /> Notes
                    </GradientButton>
                  </Link>
                  <Link
                    to="/videos"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 min-w-[100px]"
                  >
                    <GradientButton
                      size="sm"
                      variant="outline"
                      className="w-full"
                      data-ocid={`subject-videos-${subject.id}`}
                    >
                      📹 Videos
                    </GradientButton>
                  </Link>
                  <Link
                    to="/quiz"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 min-w-[100px]"
                  >
                    <GradientButton
                      size="sm"
                      className="w-full"
                      data-ocid={`subject-quiz-${subject.id}`}
                    >
                      🎯 Start Quiz
                    </GradientButton>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </motion.div>
  );
}

// ─── stat chip ─────────────────────────────────────────────────────────────────

function StatChip({
  icon,
  value,
  label,
}: { icon: string; value: number; label: string }) {
  return (
    <div className="text-center bg-white/5 rounded-xl py-2.5 px-2 border border-white/5">
      <div className="text-lg mb-0.5">{icon}</div>
      <div className="font-bold text-sm font-display">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
