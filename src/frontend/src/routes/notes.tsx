import { EduBadge } from "@/components/ui/EduBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { SearchBar } from "@/components/ui/SearchBar";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CLASSES, NOTES, SUBJECTS } from "@/data/mockData";
import type { Note } from "@/types";
import {
  BookOpen,
  Calendar,
  Download,
  Eye,
  FileText,
  Search as SearchIcon,
  Tag,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const LINE_WIDTHS = [
  "62%",
  "85%",
  "70%",
  "78%",
  "55%",
  "90%",
  "65%",
  "72%",
  "88%",
  "60%",
  "75%",
  "82%",
  "58%",
  "95%",
  "68%",
  "77%",
  "83%",
  "61%",
  "73%",
  "89%",
  "64%",
];

function getSubjectName(id: string) {
  return SUBJECTS.find((s) => s.id === id)?.name ?? id;
}
function getClassName(id: string) {
  return CLASSES.find((c) => c.id === id)?.name ?? id;
}
function getSubjectVariant(id: string): "purple" | "cyan" | "green" | "orange" {
  const map: Record<string, "purple" | "cyan" | "green" | "orange"> = {
    math: "purple",
    english: "cyan",
    science: "green",
    computer: "orange",
  };
  return map[id] ?? "purple";
}

// ─── Preview Modal ─────────────────────────────────────────────────────────────

interface PreviewModalProps {
  note: Note | null;
  onClose: () => void;
}

function PreviewModal({ note, onClose }: PreviewModalProps) {
  useEffect(() => {
    if (!note) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [note, onClose]);

  const handleDownload = (n: Note) => {
    toast.success("Download started!", {
      description: `${n.title} (${n.fileSize}) is downloading...`,
      duration: 4000,
    });
  };

  // Pages: 3 columns × 7 lines each
  const pages = [
    { col: 0, lines: LINE_WIDTHS.slice(0, 7) },
    { col: 1, lines: LINE_WIDTHS.slice(7, 14) },
    { col: 2, lines: LINE_WIDTHS.slice(14, 21) },
  ];

  return (
    <AnimatePresence>
      {note && (
        <>
          {/* Backdrop */}
          <motion.div
            key="preview-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50"
            style={{
              backdropFilter: "blur(12px)",
              backgroundColor: "rgba(0,0,0,0.65)",
            }}
            data-ocid="note-preview-overlay"
          />

          {/* Modal wrapper (centered) */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              key="preview-modal"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-modal="true"
              aria-label={`Preview: ${note.title}`}
              className="pointer-events-auto relative w-full max-w-2xl rounded-2xl border border-white/15 bg-card/90 backdrop-blur-2xl shadow-2xl overflow-hidden"
              data-ocid="note-preview-modal"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-white/10">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display font-bold text-lg text-foreground leading-tight mb-2">
                      {note.title}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      <EduBadge variant={getSubjectVariant(note.subjectId)}>
                        {getSubjectName(note.subjectId)}
                      </EduBadge>
                      <EduBadge variant="cyan">
                        {getClassName(note.classId)}
                      </EduBadge>
                      <EduBadge variant="outline">PDF</EduBadge>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all duration-200"
                  data-ocid="note-preview-close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 pb-6">
                {/* Simulated document pages */}
                <div
                  className="rounded-xl border border-white/10 bg-muted/30 overflow-hidden mb-5"
                  aria-label="Document preview placeholder"
                >
                  <div
                    className="flex items-stretch gap-px bg-white/5 overflow-hidden"
                    style={{ height: 200 }}
                  >
                    {pages.map(({ col, lines }) => (
                      <div
                        key={col}
                        className="flex-1 bg-card/60 flex flex-col p-3 gap-1.5"
                      >
                        {/* Page heading */}
                        <div className="h-2.5 rounded-full bg-primary/30 w-3/4 mb-1" />
                        {/* Content lines */}
                        {lines.map((w) => (
                          <div
                            key={`col${col}-w${w}`}
                            className="h-1.5 rounded-full bg-white/10"
                            style={{ width: w }}
                          />
                        ))}
                        {/* Diagram block on center column */}
                        {col === 1 && (
                          <div className="mt-2 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                            <BookOpen className="w-4 h-4 text-primary/50" />
                          </div>
                        )}
                        {/* Page number */}
                        <div className="mt-auto pt-1 text-center text-[10px] text-muted-foreground/40">
                          {col + 1} / {note.pages}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {note.pages} pages total
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {note.fileSize} · PDF
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {note.description}
                </p>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    {note.pages} pages
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    {note.fileSize}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    Added {note.dateAdded}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {note.tags.map((tag) => (
                    <EduBadge key={tag} variant="outline">
                      {tag}
                    </EduBadge>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <GradientButton
                    size="md"
                    className="flex-1"
                    onClick={() => handleDownload(note)}
                    data-ocid="note-preview-download"
                  >
                    <Download className="w-4 h-4" /> Download PDF
                  </GradientButton>
                  <GradientButton
                    variant="outline"
                    size="md"
                    onClick={onClose}
                    data-ocid="note-preview-cancel"
                  >
                    Close
                  </GradientButton>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Note Card ────────────────────────────────────────────────────────────────

interface NoteCardProps {
  note: Note;
  index: number;
  onPreview: (note: Note) => void;
}

function NoteCard({ note, index, onPreview }: NoteCardProps) {
  const handleDownload = () => {
    toast.success("Download started!", {
      description: `${note.title} (${note.fileSize}) is downloading...`,
      duration: 4000,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.06,
        duration: 0.35,
        ease: [0.4, 0, 0.2, 1],
      }}
      data-ocid={`note-card-${note.id}`}
    >
      <GlassCard hover className="p-6 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-base leading-snug mb-1.5 line-clamp-2">
              {note.title}
            </h3>
            <div className="flex gap-1.5 flex-wrap">
              <EduBadge variant={getSubjectVariant(note.subjectId)}>
                {getSubjectName(note.subjectId)}
              </EduBadge>
              <EduBadge variant="cyan">{getClassName(note.classId)}</EduBadge>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-3 line-clamp-3">
          {note.description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <FileText className="w-3 h-3" />
            {note.pages}pp
          </span>
          <span className="flex items-center gap-1">
            <Tag className="w-3 h-3" />
            {note.fileSize}
          </span>
          <span className="flex items-center gap-1 ml-auto">
            <Calendar className="w-3 h-3" />
            {note.dateAdded}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {note.tags.map((tag) => (
            <EduBadge key={tag} variant="outline">
              {tag}
            </EduBadge>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-auto">
          <GradientButton
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onPreview(note)}
            data-ocid={`note-preview-btn-${note.id}`}
          >
            <Eye className="w-3.5 h-3.5" /> Preview
          </GradientButton>
          <GradientButton
            size="sm"
            className="flex-1"
            onClick={handleDownload}
            data-ocid={`note-download-${note.id}`}
          >
            <Download className="w-3.5 h-3.5" /> Download
          </GradientButton>
        </div>
      </GlassCard>
    </motion.div>
  );
}

// ─── Notes Page ───────────────────────────────────────────────────────────────

export function NotesPage() {
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [classFilter, setClassFilter] = useState("all");
  const [previewNote, setPreviewNote] = useState<Note | null>(null);

  const filtered = NOTES.filter((note) => {
    const q = search.toLowerCase();
    const matchSearch =
      note.title.toLowerCase().includes(q) ||
      note.description.toLowerCase().includes(q) ||
      note.tags.some((t) => t.toLowerCase().includes(q));
    const matchSubject =
      subjectFilter === "all" || note.subjectId === subjectFilter;
    const matchClass = classFilter === "all" || note.classId === classFilter;
    return matchSearch && matchSubject && matchClass;
  });

  const clearFilters = () => {
    setSearch("");
    setSubjectFilter("all");
    setClassFilter("all");
  };

  const hasActiveFilters =
    search.length > 0 || subjectFilter !== "all" || classFilter !== "all";

  const selectCls =
    "px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 min-w-[160px] backdrop-blur-md transition-all duration-200 hover:border-white/20";

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <SectionTitle
            title="Study Notes"
            subtitle="Download comprehensive, curriculum-aligned notes for every class and subject."
          />
        </motion.div>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="flex flex-col sm:flex-row gap-3 mb-8"
        >
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by title, topic, or tag..."
            className="flex-1"
            data-ocid="notes-search"
          />
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            data-ocid="notes-subject-filter"
            className={selectCls}
          >
            <option value="all">All Subjects</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            data-ocid="notes-class-filter"
            className={selectCls}
          >
            <option value="all">All Classes</option>
            {CLASSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </motion.div>

        {/* Results summary */}
        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-between mb-5"
          >
            <p className="text-sm text-muted-foreground">
              {filtered.length === 0
                ? "No notes found"
                : `${filtered.length} note${filtered.length !== 1 ? "s" : ""} found`}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs text-primary hover:text-primary/80 transition-colors underline underline-offset-2"
              data-ocid="notes-clear-filters"
            >
              Clear filters
            </button>
          </motion.div>
        )}

        {/* Notes grid or empty state */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="text-center py-24"
              data-ocid="notes-empty"
            >
              <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
                <SearchIcon className="w-7 h-7 text-muted-foreground" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">
                No notes found
              </h3>
              <p className="text-muted-foreground text-sm max-w-sm mx-auto mb-6">
                Try adjusting your search or filters. There are {NOTES.length}{" "}
                notes available across all subjects.
              </p>
              <GradientButton
                variant="outline"
                size="sm"
                onClick={clearFilters}
              >
                Clear Filters
              </GradientButton>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((note, i) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  index={i}
                  onPreview={setPreviewNote}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Preview modal (portal-style, rendered outside main container) */}
      <PreviewModal note={previewNote} onClose={() => setPreviewNote(null)} />
    </>
  );
}
