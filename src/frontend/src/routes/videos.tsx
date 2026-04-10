import { EduBadge } from "@/components/ui/EduBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { SearchBar } from "@/components/ui/SearchBar";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CLASSES, SUBJECTS, VIDEOS } from "@/data/mockData";
import type { VideoLesson } from "@/types";
import { Clock, Eye, Play, Search as SearchIcon, Users, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Instructor names mapped to video IDs for realistic content
const INSTRUCTORS: Record<string, string> = {
  v1: "Mr. Tariq Hassan",
  v2: "Ms. Nadia Iqbal",
  v3: "Dr. Amna Siddiqui",
  v4: "Mr. Bilal Raza",
  v5: "Ms. Sana Yousuf",
  v6: "Dr. Khalid Mehmood",
};

// Subject-to-badge-variant map
const SUBJECT_VARIANT: Record<string, "purple" | "cyan" | "green" | "orange"> =
  {
    math: "purple",
    english: "cyan",
    science: "green",
    computer: "orange",
  };

// Gradient thumbnail overlays per subject
const THUMB_GRADIENT: Record<string, string> = {
  math: "from-purple-600/80 via-indigo-700/60 to-purple-900/80",
  english: "from-cyan-600/80 via-teal-700/60 to-cyan-900/80",
  science: "from-emerald-600/80 via-green-700/60 to-emerald-900/80",
  computer: "from-orange-600/80 via-amber-700/60 to-orange-900/80",
};

// ─── Filter Pill ────────────────────────────────────────────────────────────
function FilterPill({
  label,
  active,
  onClick,
  ocid,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  ocid: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
        active
          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
          : "bg-white/5 border border-white/10 text-muted-foreground hover:bg-white/10 hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}

// ─── Video Thumbnail ────────────────────────────────────────────────────────
function VideoThumbnail({
  video,
  onPlay,
}: {
  video: VideoLesson;
  onPlay: () => void;
}) {
  const gradient =
    THUMB_GRADIENT[video.subjectId] ?? "from-primary/80 to-secondary/80";
  const subjectIcon =
    SUBJECTS.find((s) => s.id === video.subjectId)?.icon ?? "📹";

  return (
    <button
      type="button"
      className="relative group w-full text-left overflow-hidden rounded-t-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      onClick={onPlay}
      aria-label={`Play ${video.title}`}
    >
      {/* Thumbnail image or gradient fallback */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        {/* Gradient overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-60 group-hover:opacity-40 transition-opacity duration-300`}
        />
        {/* Subject icon fallback when no image */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20 text-6xl select-none">
          {subjectIcon}
        </div>
        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center shadow-xl group-hover:bg-primary/80 transition-colors duration-300"
          >
            <Play
              className="w-6 h-6 text-white ml-1 drop-shadow"
              fill="currentColor"
            />
          </motion.div>
        </div>
        {/* Duration badge */}
        <div className="absolute bottom-2 right-2">
          <EduBadge variant="purple" className="text-xs backdrop-blur-sm">
            <Clock className="w-3 h-3" />
            {video.duration}
          </EduBadge>
        </div>
      </div>
    </button>
  );
}

// ─── Video Modal ─────────────────────────────────────────────────────────────
function VideoModal({
  video,
  onClose,
}: {
  video: VideoLesson;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const subjectName =
    SUBJECTS.find((s) => s.id === video.subjectId)?.name ?? video.subjectId;
  const className =
    CLASSES.find((c) => c.id === video.classId)?.name ?? video.classId;
  const instructor = INSTRUCTORS[video.id] ?? "EduPath Instructor";
  const badgeVariant = SUBJECT_VARIANT[video.subjectId] ?? "purple";

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => e.target === overlayRef.current && onClose()}
      data-ocid="video-modal-overlay"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

      <motion.div
        className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl"
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        data-ocid="video-modal"
      >
        {/* Glass background */}
        <div className="bg-card/90 backdrop-blur-2xl border border-white/10">
          {/* YouTube iframe */}
          <div className="relative aspect-video bg-black">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {/* Info panel */}
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex gap-2 mb-3 flex-wrap">
                  <EduBadge variant={badgeVariant}>{subjectName}</EduBadge>
                  <EduBadge variant="outline">{className}</EduBadge>
                </div>
                <h2 className="text-xl font-display font-bold text-foreground mb-2 leading-snug">
                  {video.title}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {video.description}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="font-medium text-foreground">
                      {instructor}
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-accent" />
                    {video.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4" />
                    {video.views.toLocaleString()} views
                  </span>
                </div>
              </div>
              {/* Close button */}
              <button
                type="button"
                onClick={onClose}
                data-ocid="video-modal-close"
                aria-label="Close video"
                className="shrink-0 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Video Card ───────────────────────────────────────────────────────────────
function VideoCard({
  video,
  index,
  onPlay,
}: {
  video: VideoLesson;
  index: number;
  onPlay: (v: VideoLesson) => void;
}) {
  const subjectName =
    SUBJECTS.find((s) => s.id === video.subjectId)?.name ?? video.subjectId;
  const className =
    CLASSES.find((c) => c.id === video.classId)?.name ?? video.classId;
  const instructor = INSTRUCTORS[video.id] ?? "EduPath Instructor";
  const badgeVariant = SUBJECT_VARIANT[video.subjectId] ?? "purple";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4, ease: "easeOut" }}
      data-ocid={`video-card-${video.id}`}
    >
      <GlassCard hover className="overflow-hidden h-full flex flex-col group">
        <VideoThumbnail video={video} onPlay={() => onPlay(video)} />

        {/* Card body */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex gap-2 mb-2.5 flex-wrap">
            <EduBadge variant={badgeVariant}>{subjectName}</EduBadge>
            <EduBadge variant="outline">{className}</EduBadge>
          </div>

          <h3 className="font-display font-semibold text-base mb-2 leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200">
            {video.title}
          </h3>

          <p className="text-muted-foreground text-sm flex-1 mb-4 line-clamp-2 leading-relaxed">
            {video.description}
          </p>

          {/* Footer meta */}
          <div className="flex items-center justify-between pt-3 border-t border-white/5">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Users className="w-3.5 h-3.5 text-primary/70" />
              <span className="truncate max-w-[120px]">{instructor}</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Eye className="w-3.5 h-3.5" />
              {video.views.toLocaleString()}
            </span>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export function VideosPage() {
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [classFilter, setClassFilter] = useState("all");
  const [activeVideo, setActiveVideo] = useState<VideoLesson | null>(null);

  const filtered = VIDEOS.filter((v) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      v.title.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q) ||
      v.tags.some((t) => t.toLowerCase().includes(q));
    const matchSubject =
      subjectFilter === "all" || v.subjectId === subjectFilter;
    const matchClass = classFilter === "all" || v.classId === classFilter;
    return matchSearch && matchSubject && matchClass;
  });

  // Stats
  const totalViews = VIDEOS.reduce((acc, v) => acc + v.views, 0);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle
            title="Video Lessons"
            subtitle="HD video lessons from expert teachers — learn at your own pace, anytime, anywhere."
          />
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="flex flex-wrap gap-6 justify-center mb-10 text-sm text-muted-foreground"
        >
          {[
            { label: "Total Lessons", value: VIDEOS.length },
            {
              label: "Total Views",
              value: `${(totalViews / 1000).toFixed(1)}K`,
            },
            { label: "Subjects Covered", value: SUBJECTS.length },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-2">
              <span className="font-display font-bold text-foreground text-lg">
                {stat.value}
              </span>
              <span>{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Search + Filters */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mb-8 space-y-4"
        >
          {/* Search */}
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search videos by title, topic, or tag..."
            className="max-w-xl"
            data-ocid="videos-search"
          />

          {/* Subject filters */}
          <div className="flex gap-2 flex-wrap items-center">
            <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mr-1 shrink-0">
              Subject:
            </span>
            <FilterPill
              label="All Subjects"
              active={subjectFilter === "all"}
              onClick={() => setSubjectFilter("all")}
              ocid="video-filter-subject-all"
            />
            {SUBJECTS.map((s) => (
              <FilterPill
                key={s.id}
                label={`${s.icon} ${s.name}`}
                active={subjectFilter === s.id}
                onClick={() => setSubjectFilter(s.id)}
                ocid={`video-filter-subject-${s.id}`}
              />
            ))}
          </div>

          {/* Class filters — dropdown-style scroll row */}
          <div className="flex gap-2 flex-wrap items-center">
            <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mr-1 shrink-0">
              Class:
            </span>
            <FilterPill
              label="All Classes"
              active={classFilter === "all"}
              onClick={() => setClassFilter("all")}
              ocid="video-filter-class-all"
            />
            {CLASSES.map((c) => (
              <FilterPill
                key={c.id}
                label={c.name}
                active={classFilter === c.id}
                onClick={() => setClassFilter(c.id)}
                ocid={`video-filter-class-${c.id}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Result count */}
        <motion.p
          key={filtered.length}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-muted-foreground mb-6"
        >
          {filtered.length === VIDEOS.length
            ? `Showing all ${VIDEOS.length} videos`
            : `${filtered.length} video${filtered.length !== 1 ? "s" : ""} found`}
        </motion.p>

        {/* Empty state */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center py-24 text-center"
              data-ocid="videos-empty"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                <SearchIcon className="w-9 h-9 text-primary/60" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">
                No videos found
              </h3>
              <p className="text-muted-foreground max-w-sm">
                Try a different search term, or clear your filters to browse all
                available lessons.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSubjectFilter("all");
                  setClassFilter("all");
                }}
                data-ocid="videos-clear-filters"
                className="mt-5 px-5 py-2.5 rounded-xl bg-primary/20 border border-primary/30 text-primary text-sm font-semibold hover:bg-primary/30 transition-colors duration-200"
              >
                Clear all filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((video, i) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  index={i}
                  onPlay={setActiveVideo}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <VideoModal
            video={activeVideo}
            onClose={() => setActiveVideo(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
