export interface ClassItem {
  id: string;
  name: string;
  slug: string;
  level: number;
  description: string;
  studentCount: number;
  subjectCount: number;
  icon: string;
}

export interface Subject {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  description: string;
  classIds: string[];
  lessonCount: number;
  noteCount: number;
  quizCount: number;
}

export interface Note {
  id: string;
  title: string;
  subjectId: string;
  classId: string;
  description: string;
  pages: number;
  fileSize: string;
  downloadUrl: string;
  tags: string[];
  dateAdded: string;
}

export interface VideoLesson {
  id: string;
  title: string;
  subjectId: string;
  classId: string;
  description: string;
  duration: string;
  thumbnailUrl: string;
  videoId: string;
  views: number;
  tags: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  subjectId: string;
  classId: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  questions: QuizQuestion[];
  timeLimit: number;
}

export interface Testimonial {
  id: string;
  name: string;
  class: string;
  avatar: string;
  rating: number;
  text: string;
  subject: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}
