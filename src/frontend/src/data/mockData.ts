import type {
  ClassItem,
  Feature,
  Note,
  Quiz,
  Subject,
  TeamMember,
  Testimonial,
  VideoLesson,
} from "../types";

export const CLASSES: ClassItem[] = [
  {
    id: "prep",
    name: "Prep",
    slug: "prep",
    level: 0,
    description: "Foundation learning for the youngest students",
    studentCount: 520,
    subjectCount: 4,
    icon: "🌱",
  },
  {
    id: "class-1",
    name: "Class 1",
    slug: "class-1",
    level: 1,
    description: "Begin the journey of formal education",
    studentCount: 680,
    subjectCount: 4,
    icon: "📚",
  },
  {
    id: "class-2",
    name: "Class 2",
    slug: "class-2",
    level: 2,
    description: "Build on core reading and numeracy skills",
    studentCount: 710,
    subjectCount: 4,
    icon: "✏️",
  },
  {
    id: "class-3",
    name: "Class 3",
    slug: "class-3",
    level: 3,
    description: "Expand vocabulary and problem solving",
    studentCount: 695,
    subjectCount: 4,
    icon: "🔢",
  },
  {
    id: "class-4",
    name: "Class 4",
    slug: "class-4",
    level: 4,
    description: "Deepen subject knowledge and curiosity",
    studentCount: 720,
    subjectCount: 4,
    icon: "🔬",
  },
  {
    id: "class-5",
    name: "Class 5",
    slug: "class-5",
    level: 5,
    description: "Strengthen fundamentals across all subjects",
    studentCount: 750,
    subjectCount: 4,
    icon: "🌍",
  },
  {
    id: "class-6",
    name: "Class 6",
    slug: "class-6",
    level: 6,
    description: "Transition to middle-school level content",
    studentCount: 690,
    subjectCount: 4,
    icon: "🧩",
  },
  {
    id: "class-7",
    name: "Class 7",
    slug: "class-7",
    level: 7,
    description: "Advanced topics in Math and Science",
    studentCount: 665,
    subjectCount: 4,
    icon: "⚗️",
  },
  {
    id: "class-8",
    name: "Class 8",
    slug: "class-8",
    level: 8,
    description: "Pre-board exam preparation begins",
    studentCount: 640,
    subjectCount: 4,
    icon: "🧮",
  },
  {
    id: "class-9",
    name: "Class 9",
    slug: "class-9",
    level: 9,
    description: "Critical thinking and exam strategies",
    studentCount: 610,
    subjectCount: 4,
    icon: "📐",
  },
  {
    id: "matric",
    name: "Matric (Class 10)",
    slug: "matric",
    level: 10,
    description: "Final year — board exam excellence",
    studentCount: 580,
    subjectCount: 4,
    icon: "🎓",
  },
];

export const SUBJECTS: Subject[] = [
  {
    id: "math",
    name: "Mathematics",
    slug: "math",
    icon: "🔢",
    color: "purple",
    description:
      "Numbers, algebra, geometry, and problem-solving skills for every grade level.",
    classIds: CLASSES.map((c) => c.id),
    lessonCount: 120,
    noteCount: 48,
    quizCount: 36,
  },
  {
    id: "english",
    name: "English",
    slug: "english",
    icon: "📖",
    color: "cyan",
    description:
      "Grammar, comprehension, literature, and creative writing from basics to advanced.",
    classIds: CLASSES.map((c) => c.id),
    lessonCount: 110,
    noteCount: 44,
    quizCount: 30,
  },
  {
    id: "science",
    name: "Science",
    slug: "science",
    icon: "🔬",
    color: "green",
    description:
      "Biology, Chemistry, and Physics concepts made visual, interactive, and engaging.",
    classIds: CLASSES.map((c) => c.id),
    lessonCount: 95,
    noteCount: 38,
    quizCount: 28,
  },
  {
    id: "computer",
    name: "Computer Science",
    slug: "computer",
    icon: "💻",
    color: "orange",
    description:
      "Coding, digital literacy, IT skills, and computational thinking for the modern world.",
    classIds: CLASSES.map((c) => c.id),
    lessonCount: 80,
    noteCount: 32,
    quizCount: 24,
  },
];

export const NOTES: Note[] = [
  {
    id: "n1",
    title: "Algebra Fundamentals",
    subjectId: "math",
    classId: "class-8",
    description:
      "Complete notes on linear equations, polynomials and quadratic expressions.",
    pages: 24,
    fileSize: "2.4 MB",
    downloadUrl: "#",
    tags: ["algebra", "equations"],
    dateAdded: "2024-01-10",
  },
  {
    id: "n2",
    title: "English Grammar Mastery",
    subjectId: "english",
    classId: "class-7",
    description:
      "Tenses, active-passive voice, direct-indirect speech with exercises.",
    pages: 32,
    fileSize: "3.1 MB",
    downloadUrl: "#",
    tags: ["grammar", "tenses"],
    dateAdded: "2024-01-15",
  },
  {
    id: "n3",
    title: "Human Body Systems",
    subjectId: "science",
    classId: "class-9",
    description:
      "Detailed diagrams and notes on circulatory, respiratory, and nervous systems.",
    pages: 28,
    fileSize: "4.2 MB",
    downloadUrl: "#",
    tags: ["biology", "human body"],
    dateAdded: "2024-01-20",
  },
  {
    id: "n4",
    title: "Introduction to Python",
    subjectId: "computer",
    classId: "class-9",
    description:
      "Variables, loops, functions and basic data structures in Python 3.",
    pages: 36,
    fileSize: "2.8 MB",
    downloadUrl: "#",
    tags: ["python", "programming"],
    dateAdded: "2024-01-25",
  },
  {
    id: "n5",
    title: "Geometry Theorems",
    subjectId: "math",
    classId: "class-9",
    description:
      "Proofs and applications of key geometry theorems for board exams.",
    pages: 20,
    fileSize: "1.9 MB",
    downloadUrl: "#",
    tags: ["geometry", "theorems"],
    dateAdded: "2024-02-01",
  },
  {
    id: "n6",
    title: "Chemical Bonding",
    subjectId: "science",
    classId: "class-10",
    description:
      "Ionic, covalent and metallic bonds explained with orbital diagrams.",
    pages: 18,
    fileSize: "2.2 MB",
    downloadUrl: "#",
    tags: ["chemistry", "bonding"],
    dateAdded: "2024-02-05",
  },
  {
    id: "n7",
    title: "Reading Comprehension Strategies",
    subjectId: "english",
    classId: "class-5",
    description:
      "Techniques for summarizing, inferring, and analysing passages.",
    pages: 16,
    fileSize: "1.5 MB",
    downloadUrl: "#",
    tags: ["reading", "comprehension"],
    dateAdded: "2024-02-10",
  },
  {
    id: "n8",
    title: "Electricity and Circuits",
    subjectId: "science",
    classId: "class-8",
    description:
      "Ohm's Law, series/parallel circuits, and practical lab notes.",
    pages: 22,
    fileSize: "2.7 MB",
    downloadUrl: "#",
    tags: ["physics", "electricity"],
    dateAdded: "2024-02-15",
  },
];

export const VIDEOS: VideoLesson[] = [
  {
    id: "v1",
    title: "Solving Quadratic Equations",
    subjectId: "math",
    classId: "class-9",
    description:
      "Step-by-step solutions using factoring, completing the square, and the quadratic formula.",
    duration: "18:24",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=480&q=80",
    videoId: "dQw4w9WgXcQ",
    views: 14200,
    tags: ["quadratic", "algebra"],
  },
  {
    id: "v2",
    title: "Parts of Speech Explained",
    subjectId: "english",
    classId: "class-6",
    description:
      "Nouns, verbs, adjectives and adverbs illustrated with real-world examples.",
    duration: "14:10",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=480&q=80",
    videoId: "dQw4w9WgXcQ",
    views: 9800,
    tags: ["grammar", "parts of speech"],
  },
  {
    id: "v3",
    title: "Photosynthesis Deep Dive",
    subjectId: "science",
    classId: "class-7",
    description:
      "Light reactions, Calvin cycle, and factors affecting photosynthesis rate.",
    duration: "22:05",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1530968033775-2c92736b131e?w=480&q=80",
    videoId: "dQw4w9WgXcQ",
    views: 11500,
    tags: ["biology", "plants"],
  },
  {
    id: "v4",
    title: "HTML & CSS Crash Course",
    subjectId: "computer",
    classId: "class-8",
    description:
      "Build your first webpage: HTML structure, CSS styling, and responsive design basics.",
    duration: "35:40",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=480&q=80",
    videoId: "dQw4w9WgXcQ",
    views: 18600,
    tags: ["html", "css", "web"],
  },
  {
    id: "v5",
    title: "Fractions Made Easy",
    subjectId: "math",
    classId: "class-4",
    description:
      "Adding, subtracting, multiplying and dividing fractions with visual models.",
    duration: "12:30",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=480&q=80",
    videoId: "dQw4w9WgXcQ",
    views: 7300,
    tags: ["fractions", "arithmetic"],
  },
  {
    id: "v6",
    title: "Newton's Laws of Motion",
    subjectId: "science",
    classId: "class-9",
    description:
      "All three laws explained with animations, real-world demonstrations, and worked problems.",
    duration: "26:15",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?w=480&q=80",
    videoId: "dQw4w9WgXcQ",
    views: 13100,
    tags: ["physics", "mechanics"],
  },
];

export const QUIZZES: Quiz[] = [
  {
    id: "q1",
    title: "Algebra Challenge",
    subjectId: "math",
    classId: "class-9",
    description: "Test your knowledge of linear and quadratic equations.",
    difficulty: "medium",
    timeLimit: 15,
    questions: [
      {
        id: "q1-1",
        question: "What is the solution of 2x + 6 = 14?",
        options: ["x = 3", "x = 4", "x = 5", "x = 7"],
        correctIndex: 1,
        explanation: "2x = 14 − 6 = 8, so x = 4.",
      },
      {
        id: "q1-2",
        question: "Which formula gives the roots of ax² + bx + c = 0?",
        options: [
          "x = -b/2a",
          "x = (-b ± √(b²-4ac)) / 2a",
          "x = b/a",
          "x = 4ac - b",
        ],
        correctIndex: 1,
        explanation: "The quadratic formula is x = (-b ± √(b²-4ac)) / 2a.",
      },
      {
        id: "q1-3",
        question: "Simplify: 3(x + 4) − 2x",
        options: ["x + 4", "x + 12", "5x + 4", "x − 12"],
        correctIndex: 1,
        explanation: "3x + 12 − 2x = x + 12.",
      },
      {
        id: "q1-4",
        question: "What is the slope-intercept form of a linear equation?",
        options: [
          "ax + by = c",
          "y = mx + b",
          "x/a + y/b = 1",
          "y − y₁ = m(x − x₁)",
        ],
        correctIndex: 1,
        explanation: "y = mx + b where m is slope and b is y-intercept.",
      },
      {
        id: "q1-5",
        question: "If f(x) = x² − 5x + 6, what are its roots?",
        options: ["2, 3", "−2, −3", "1, 6", "−1, −6"],
        correctIndex: 0,
        explanation: "(x−2)(x−3) = 0, so roots are 2 and 3.",
      },
    ],
  },
  {
    id: "q2",
    title: "English Grammar Quiz",
    subjectId: "english",
    classId: "class-7",
    description: "Tenses, voice, and sentence correction.",
    difficulty: "easy",
    timeLimit: 10,
    questions: [
      {
        id: "q2-1",
        question: "Which sentence is in the passive voice?",
        options: [
          "She baked a cake.",
          "The cake was baked by her.",
          "She will bake a cake.",
          "She has baked a cake.",
        ],
        correctIndex: 1,
        explanation: "Passive voice: subject receives the action.",
      },
      {
        id: "q2-2",
        question: "Choose the correct form: 'He ___ to school every day.'",
        options: ["go", "goes", "going", "gone"],
        correctIndex: 1,
        explanation: "Third-person singular simple present uses 'goes'.",
      },
      {
        id: "q2-3",
        question: "What is the plural of 'child'?",
        options: ["childs", "childes", "children", "childrens"],
        correctIndex: 2,
        explanation: "The irregular plural of 'child' is 'children'.",
      },
      {
        id: "q2-4",
        question: "Identify the adjective: 'The tall boy ran fast.'",
        options: ["boy", "ran", "tall", "fast"],
        correctIndex: 2,
        explanation: "'Tall' describes the noun 'boy', so it is an adjective.",
      },
    ],
  },
  {
    id: "q3",
    title: "Science: Biology Basics",
    subjectId: "science",
    classId: "class-8",
    description: "Cells, photosynthesis, and basic biology concepts.",
    difficulty: "medium",
    timeLimit: 12,
    questions: [
      {
        id: "q3-1",
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
        correctIndex: 1,
        explanation: "Mitochondria produce ATP through cellular respiration.",
      },
      {
        id: "q3-2",
        question: "Which gas do plants absorb during photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correctIndex: 2,
        explanation: "Plants absorb CO₂ and release O₂ during photosynthesis.",
      },
      {
        id: "q3-3",
        question: "What is the basic unit of life?",
        options: ["Tissue", "Organ", "Cell", "Organism"],
        correctIndex: 2,
        explanation:
          "The cell is the fundamental structural unit of all living things.",
      },
      {
        id: "q3-4",
        question: "Which type of cell has no nucleus?",
        options: [
          "Plant cell",
          "Animal cell",
          "Fungal cell",
          "Prokaryotic cell",
        ],
        correctIndex: 3,
        explanation:
          "Prokaryotic cells (like bacteria) lack a membrane-bound nucleus.",
      },
      {
        id: "q3-5",
        question: "DNA stands for:",
        options: [
          "Deoxyribose Nucleic Acid",
          "Deoxyribonucleic Acid",
          "Diribonucleic Acid",
          "Dynamic Nucleic Acid",
        ],
        correctIndex: 1,
        explanation: "DNA = Deoxyribonucleic Acid.",
      },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Ayesha Malik",
    class: "Class 9",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
    rating: 5,
    text: "EduPath changed how I study. The video lessons are so clear and the quizzes help me track my progress every week!",
    subject: "Mathematics",
  },
  {
    id: "t2",
    name: "Ahmed Raza",
    class: "Class 8",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
    rating: 5,
    text: "I scored 90% in my Science board exam after following EduPath notes and practicing the quizzes. Highly recommended!",
    subject: "Science",
  },
  {
    id: "t3",
    name: "Sara Khan",
    class: "Matric",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
    rating: 5,
    text: "The computer science lessons finally made programming click for me. The step-by-step approach is perfect for beginners.",
    subject: "Computer Science",
  },
  {
    id: "t4",
    name: "Omar Farooq",
    class: "Class 7",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    rating: 4,
    text: "English grammar used to be my weak point. Now I actually enjoy it. The explanations here are way better than my textbook.",
    subject: "English",
  },
  {
    id: "t5",
    name: "Zara Ahmed",
    class: "Class 10",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=80",
    rating: 5,
    text: "Best study platform for Pakistani students. All the content matches our curriculum perfectly. I use it every single day.",
    subject: "Mathematics",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm1",
    name: "Dr. Fatima Noor",
    role: "Founder & CEO",
    bio: "PhD in Education Technology from LUMS. 15 years building curriculum for K-10 students across Pakistan.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    socials: { linkedin: "#", twitter: "#" },
  },
  {
    id: "tm2",
    name: "Bilal Hussain",
    role: "Head of Curriculum",
    bio: "Former senior teacher at Beaconhouse. Specialist in STEM education and adaptive learning frameworks.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    socials: { linkedin: "#", github: "#" },
  },
  {
    id: "tm3",
    name: "Sana Ijaz",
    role: "Lead Designer",
    bio: "UI/UX designer passionate about making learning beautiful and accessible for every student.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
    socials: { linkedin: "#", twitter: "#" },
  },
  {
    id: "tm4",
    name: "Usman Tariq",
    role: "Tech Lead",
    bio: "Full-stack engineer with expertise in EdTech platforms. Loves clean code and fast interfaces.",
    avatar:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&q=80",
    socials: { github: "#", linkedin: "#" },
  },
];

export const FEATURES: Feature[] = [
  {
    id: "f1",
    icon: "🎯",
    title: "Curriculum-Aligned",
    description:
      "Every lesson, note, and quiz is aligned with the national Pakistan curriculum for Prep to Matric.",
  },
  {
    id: "f2",
    icon: "📹",
    title: "Video Lessons",
    description:
      "HD video lessons from expert teachers make complex topics visual, engaging, and easy to understand.",
  },
  {
    id: "f3",
    icon: "📝",
    title: "Printable Notes",
    description:
      "Downloadable PDF notes for every chapter — study offline, highlight, and annotate as you like.",
  },
  {
    id: "f4",
    icon: "🏆",
    title: "Smart Quizzes",
    description:
      "Interactive MCQ quizzes with instant feedback, score tracking, and performance analytics.",
  },
  {
    id: "f5",
    icon: "🔍",
    title: "Smart Search",
    description:
      "Find any topic, note, or lesson instantly with our powerful cross-subject search engine.",
  },
  {
    id: "f6",
    icon: "📱",
    title: "Mobile Friendly",
    description:
      "Fully responsive design — study on phone, tablet, or desktop without losing any functionality.",
  },
];
