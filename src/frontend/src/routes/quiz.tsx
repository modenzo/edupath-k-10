import { EduBadge } from "@/components/ui/EduBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CLASSES, QUIZZES, SUBJECTS } from "@/data/mockData";
import type { Quiz } from "@/types";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  HelpCircle,
  RotateCcw,
  Star,
  Trophy,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Phase = "select" | "quiz" | "result";

function getGrade(pct: number): {
  letter: string;
  label: string;
  color: string;
} {
  if (pct >= 90)
    return { letter: "A", label: "Excellent!", color: "text-emerald-400" };
  if (pct >= 75)
    return { letter: "B", label: "Good Job!", color: "text-cyan-400" };
  if (pct >= 60)
    return { letter: "C", label: "Keep Practicing", color: "text-yellow-400" };
  return { letter: "D", label: "Needs Improvement", color: "text-red-400" };
}

function getCelebrationEmoji(pct: number): string {
  if (pct >= 90) return "🏆";
  if (pct >= 75) return "🎉";
  if (pct >= 60) return "👍";
  return "📚";
}

const DIFFICULTY_VARIANT = {
  easy: "green",
  medium: "cyan",
  hard: "orange",
} as const;

export function QuizPage() {
  const [phase, setPhase] = useState<Phase>("select");
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [answered, setAnswered] = useState(false);

  const score = selectedQuiz
    ? selectedAnswers.filter(
        (ans, i) => ans === selectedQuiz.questions[i]?.correctIndex,
      ).length
    : 0;
  const percent = selectedQuiz
    ? Math.round((score / selectedQuiz.questions.length) * 100)
    : 0;

  const startQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setCurrentQ(0);
    setSelectedAnswers([]);
    setAnswered(false);
    setPhase("quiz");
  };

  const selectAnswer = (idx: number) => {
    if (answered || !selectedQuiz) return;
    const next = [...selectedAnswers];
    next[currentQ] = idx;
    setSelectedAnswers(next);
    setAnswered(true);
  };

  const nextQuestion = () => {
    if (!selectedQuiz) return;
    if (currentQ < selectedQuiz.questions.length - 1) {
      setCurrentQ((q) => q + 1);
      setAnswered(false);
    } else {
      setPhase("result");
    }
  };

  const getSubjectName = (id: string) =>
    SUBJECTS.find((s) => s.id === id)?.name ?? id;
  const getClassName = (id: string) =>
    CLASSES.find((c) => c.id === id)?.name ?? id;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <AnimatePresence mode="wait">
        {/* ── SELECT ── */}
        {phase === "select" && (
          <motion.div
            key="select"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            data-ocid="quiz-select-screen"
          >
            <SectionTitle
              title="Interactive Quizzes"
              subtitle="Choose a quiz, answer MCQs, and see your score instantly with detailed feedback."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {QUIZZES.map((quiz, i) => (
                <motion.div
                  key={quiz.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, ease: "easeOut" }}
                  data-ocid={`quiz-card-${quiz.id}`}
                >
                  <GlassCard hover className="p-6 h-full flex flex-col gap-3">
                    {/* Top row */}
                    <div className="flex items-center justify-between">
                      <EduBadge
                        variant={DIFFICULTY_VARIANT[quiz.difficulty]}
                        className="capitalize"
                      >
                        {quiz.difficulty}
                      </EduBadge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {quiz.timeLimit} min
                      </span>
                    </div>

                    {/* Title + meta */}
                    <div>
                      <h3 className="font-display font-bold text-xl mb-0.5 leading-snug">
                        {quiz.title}
                      </h3>
                      <p className="text-sm font-medium text-primary/80">
                        {getSubjectName(quiz.subjectId)} ·{" "}
                        {getClassName(quiz.classId)}
                      </p>
                    </div>

                    <p className="text-muted-foreground text-sm flex-1 leading-relaxed">
                      {quiz.description}
                    </p>

                    {/* Question count badge */}
                    <div className="flex items-center gap-2">
                      <EduBadge variant="purple">
                        <HelpCircle className="w-3 h-3" />
                        {quiz.questions.length} Questions
                      </EduBadge>
                    </div>

                    <GradientButton
                      size="sm"
                      className="w-full mt-1"
                      onClick={() => startQuiz(quiz)}
                      data-ocid={`quiz-start-${quiz.id}`}
                    >
                      Start Quiz <ChevronRight className="w-4 h-4" />
                    </GradientButton>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── QUIZ ── */}
        {phase === "quiz" && selectedQuiz && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="max-w-2xl mx-auto"
            data-ocid="quiz-question-screen"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between mb-5">
              <EduBadge variant="purple">{selectedQuiz.title}</EduBadge>
              {/* Live score counter */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/20">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-bold text-yellow-400">
                  {score} / {selectedQuiz.questions.length}
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-muted-foreground font-medium">
                  Q{currentQ + 1} / {selectedQuiz.questions.length}
                </span>
                <span className="text-sm text-muted-foreground">
                  {Math.round(
                    ((currentQ + 1) / selectedQuiz.questions.length) * 100,
                  )}
                  %
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                  initial={false}
                  animate={{
                    width: `${((currentQ + 1) / selectedQuiz.questions.length) * 100}%`,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Question card with slide animation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <GlassCard className="p-7 mb-5">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                    Question {currentQ + 1}
                  </p>
                  <h2 className="font-display font-bold text-lg md:text-xl mb-6 leading-snug">
                    {selectedQuiz.questions[currentQ].question}
                  </h2>

                  <div className="space-y-3">
                    {selectedQuiz.questions[currentQ].options.map((option) => {
                      const idx =
                        selectedQuiz.questions[currentQ].options.indexOf(
                          option,
                        );
                      const isCorrect =
                        idx === selectedQuiz.questions[currentQ].correctIndex;
                      const isSelected = selectedAnswers[currentQ] === idx;
                      const isWrong = answered && isSelected && !isCorrect;

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => selectAnswer(idx)}
                          data-ocid={`answer-option-${idx}`}
                          disabled={answered}
                          className={[
                            "w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 text-sm font-medium",
                            !answered
                              ? "border-white/10 bg-white/5 hover:bg-primary/10 hover:border-primary/30 active:scale-[0.99]"
                              : isCorrect
                                ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-400"
                                : isWrong
                                  ? "border-red-500/60 bg-red-500/15 text-red-400"
                                  : "border-white/5 bg-white/[0.02] opacity-40",
                          ].join(" ")}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={[
                                "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                                answered && isCorrect
                                  ? "border-emerald-500 bg-emerald-500"
                                  : answered && isWrong
                                    ? "border-red-500 bg-red-500"
                                    : "border-current opacity-60",
                              ].join(" ")}
                            >
                              {answered && isCorrect && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                              )}
                              {answered && isWrong && (
                                <XCircle className="w-3.5 h-3.5 text-white" />
                              )}
                            </div>
                            <span>{option}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation */}
                  <AnimatePresence>
                    {answered && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-5 p-4 rounded-xl bg-primary/10 border border-primary/20 overflow-hidden"
                      >
                        <p className="text-sm text-primary font-medium leading-relaxed">
                          💡 {selectedQuiz.questions[currentQ].explanation}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </motion.div>
            </AnimatePresence>

            {/* Next button */}
            <AnimatePresence>
              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-end"
                >
                  <GradientButton onClick={nextQuestion} data-ocid="quiz-next">
                    {currentQ < selectedQuiz.questions.length - 1
                      ? "Next Question"
                      : "See Results"}
                    <ChevronRight className="w-4 h-4" />
                  </GradientButton>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── RESULT ── */}
        {phase === "result" && selectedQuiz && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="max-w-2xl mx-auto"
            data-ocid="quiz-result-screen"
          >
            {/* Score card */}
            <GlassCard className="p-8 mb-6 text-center">
              <motion.div
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 180 }}
                className="text-6xl mb-4 select-none"
              >
                {getCelebrationEmoji(percent)}
              </motion.div>

              <h2 className="font-display font-bold text-3xl mb-1">
                Quiz Complete!
              </h2>
              <p className="text-muted-foreground mb-7">{selectedQuiz.title}</p>

              {/* Score ring */}
              <div className="flex items-center justify-center gap-8 mb-7">
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-4 border-primary/40 flex flex-col items-center justify-center">
                  <span className="text-3xl font-display font-bold gradient-text">
                    {percent}%
                  </span>
                  <span className="text-xs text-muted-foreground mt-0.5">
                    {score}/{selectedQuiz.questions.length}
                  </span>
                </div>
                <div className="text-left">
                  <div
                    className={`text-5xl font-display font-black ${getGrade(percent).color}`}
                  >
                    {getGrade(percent).letter}
                  </div>
                  <div className="text-sm font-semibold mt-1 text-foreground/80">
                    {getGrade(percent).label}
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    {["t1", "t2", "t3", "t4", "t5"].map((tkey, i) => (
                      <Trophy
                        key={tkey}
                        className={`w-4 h-4 ${i < Math.ceil(score / 2) ? "text-yellow-400 fill-yellow-400" : "text-muted"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <GradientButton
                  variant="outline"
                  onClick={() => startQuiz(selectedQuiz)}
                  data-ocid="quiz-retry"
                >
                  <RotateCcw className="w-4 h-4" /> Retry Quiz
                </GradientButton>
                <GradientButton
                  onClick={() => setPhase("select")}
                  data-ocid="quiz-back-select"
                >
                  All Quizzes <ChevronRight className="w-4 h-4" />
                </GradientButton>
              </div>
            </GlassCard>

            {/* Question review */}
            <div className="mb-4">
              <h3 className="font-display font-semibold text-lg mb-4 text-foreground">
                Question Review
              </h3>
              <div className="space-y-3" data-ocid="quiz-review-list">
                {selectedQuiz.questions.map((q, i) => {
                  const chosen = selectedAnswers[i];
                  const isRight = chosen === q.correctIndex;
                  return (
                    <motion.div
                      key={q.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.07 }}
                    >
                      <GlassCard
                        className={`p-4 border-l-4 ${isRight ? "border-l-emerald-500/70" : "border-l-red-500/70"}`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              isRight
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-red-500/20 text-red-400"
                            }`}
                          >
                            {isRight ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              <XCircle className="w-4 h-4" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold mb-1.5 leading-snug">
                              Q{i + 1}. {q.question}
                            </p>
                            {!isRight && (
                              <p className="text-xs text-red-400/80 mb-1">
                                Your answer:{" "}
                                <span className="font-medium">
                                  {q.options[chosen]}
                                </span>
                              </p>
                            )}
                            <p
                              className={`text-xs font-medium ${isRight ? "text-emerald-400" : "text-emerald-400/70"}`}
                            >
                              ✓ {q.options[q.correctIndex]}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                              {q.explanation}
                            </p>
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="flex justify-center gap-3 pb-4">
              <GradientButton
                variant="outline"
                onClick={() => startQuiz(selectedQuiz)}
                data-ocid="quiz-retry-bottom"
              >
                <RotateCcw className="w-4 h-4" /> Retry Quiz
              </GradientButton>
              <GradientButton
                onClick={() => setPhase("select")}
                data-ocid="quiz-back-bottom"
              >
                All Quizzes <ChevronRight className="w-4 h-4" />
              </GradientButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
