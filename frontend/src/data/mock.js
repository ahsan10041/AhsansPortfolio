// Mock data for Ahsan Ali's Portfolio
// Source: LinkedIn Profile & Resume Documents

export const profileData = {
  name: "Ahsan Ali",
  title: "Software Engineer & ML Specialist",
  tagline: "MSc Computer Science @ Sapienza | Backend & AI Engineer",
  location: "Rome, Italy",
  email: "ahsan10041@gmail.com",
  phone: "+393935139789",
  linkedin: "https://www.linkedin.com/in/ahsanq41/",
  github: "https://github.com/ahsan10041",
  bio: "MSc Computer Science student at Sapienza University of Rome with expertise in machine learning, data science, and software engineering. Building intelligent systems at the intersection of deep learning and scalable backend architectures."
};

export const skills = [
  { name: "Python", level: 95, category: "languages" },
  { name: "Java", level: 90, category: "languages" },
  { name: "PyTorch", level: 88, category: "ml" },
  { name: "TensorFlow", level: 85, category: "ml" },
  { name: "Spring Boot", level: 82, category: "backend" },
  { name: "SQL", level: 85, category: "data" },
  { name: "OpenCV", level: 80, category: "ml" },
  { name: "Docker", level: 75, category: "devops" },
  { name: "MongoDB", level: 78, category: "data" },
  { name: "REST APIs", level: 88, category: "backend" },
  { name: "CNNs", level: 85, category: "ml" },
  { name: "Transfer Learning", level: 82, category: "ml" }
];

export const skillCategories = [
  { id: "languages", name: "Languages", color: "#00FFD1" },
  { id: "ml", name: "ML / AI", color: "#00FF88" },
  { id: "backend", name: "Backend", color: "#00D4FF" },
  { id: "data", name: "Data", color: "#FF00D4" },
  { id: "devops", name: "DevOps", color: "#FFD100" }
];

export const projects = [
  {
    id: 1,
    title: "Cotton Plant Disease Classification",
    shortTitle: "Disease AI",
    description: "Multi-class image classification system using ResNet50 transfer learning for detecting 6 types of cotton plant diseases.",
    problem: "Agricultural losses due to undetected plant diseases cost billions annually. Early detection is crucial for crop protection.",
    solution: "Developed CNN-based classifier with ResNet50 backbone, achieving ~80% validation accuracy on 4,800+ augmented images.",
    models: ["ResNet50", "Transfer Learning", "CNNs"],
    tech: ["Python", "TensorFlow", "Keras", "OpenCV"],
    metrics: ["80% Accuracy", "4,800 Images", "6 Classes"],
    github: "https://github.com/ahsan10041",
    category: "Computer Vision"
  },
  {
    id: 2,
    title: "Automated Car Damage Assessment",
    shortTitle: "Damage AI",
    description: "Multi-stage deep learning pipeline for car validation, damage detection, localization, and severity estimation.",
    problem: "Insurance claims require manual damage assessment which is time-consuming and prone to human error.",
    solution: "Implemented modular CNN classifiers using VGG16 transfer learning for automated multi-stage damage analysis.",
    models: ["VGG16", "CNNs", "Multi-stage Pipeline"],
    tech: ["Python", "PyTorch", "OpenCV"],
    metrics: ["4-Stage Pipeline", "Real-time Detection"],
    github: "https://github.com/ahsan10041",
    category: "Computer Vision"
  },
  {
    id: 3,
    title: "Face Anti-Spoofing Detection",
    shortTitle: "Spoof Guard",
    description: "Vision-based system to detect spoofing attacks in face recognition scenarios for enhanced security.",
    problem: "Face recognition systems are vulnerable to spoofing attacks using photos or videos.",
    solution: "Developing deep learning model to distinguish real faces from printed photos and screen displays.",
    models: ["CNNs", "Liveness Detection"],
    tech: ["Python", "PyTorch", "OpenCV"],
    metrics: ["Real-time", "Multi-attack Detection"],
    github: "https://github.com/ahsan10041",
    category: "Computer Vision",
    status: "In Progress"
  },
  {
    id: 4,
    title: "UML ↔ SQL Transformation Tool",
    shortTitle: "Model Transform",
    description: "Bidirectional model-to-model transformation system converting UML class diagrams to normalized SQL schemas.",
    problem: "Manual conversion between UML diagrams and database schemas is error-prone and time-consuming.",
    solution: "Built parser for XMI 2.1 with reverse engineering capabilities ensuring round-trip consistency.",
    models: ["Parser", "Model Transformation"],
    tech: ["Python", "XMI", "SQL", "DDL"],
    metrics: ["Bidirectional", "Round-trip Consistent"],
    github: "https://github.com/ahsan10041",
    category: "Software Engineering"
  },
  {
    id: 5,
    title: "NLP-Wizards AI Chatbot",
    shortTitle: "NLP Bot",
    description: "AI-powered chatbot with optimized LLM integration, improving response latency by 20%.",
    problem: "Slow response times in chatbots lead to poor user experience and abandonment.",
    solution: "Led 4-member team using Agile practices to identify and fix LLM integration bottleneck.",
    models: ["LLM", "NLP", "Optimization"],
    tech: ["Python", "LLM APIs", "Agile"],
    metrics: ["20% Faster", "Team Lead"],
    github: "https://github.com/ahsan10041",
    category: "NLP"
  },
  {
    id: 6,
    title: "Bishop Swap Puzzle Game",
    shortTitle: "Puzzle Game",
    description: "Challenging puzzle game with JavaFX UI and JSON-based score persistence.",
    problem: "Create an engaging puzzle game with rich user experience and data persistence.",
    solution: "Implemented OOP design patterns with JavaFX framework and JSON storage.",
    models: ["OOP", "Design Patterns"],
    tech: ["Java", "JavaFX", "JSON"],
    metrics: ["Rich UI", "Score Tracking"],
    github: "https://github.com/ahsan10041",
    category: "Software Engineering"
  }
];

export const experience = [
  {
    id: 1,
    role: "Web Developer Intern",
    company: "LimeLight Renhold",
    location: "Norway (Remote)",
    period: "Jan 2024 - Mar 2024",
    description: "Developed responsive web components and integrated APIs for production systems.",
    highlights: [
      "Built responsive web components using HTML, CSS, and JavaScript",
      "Integrated APIs and optimized database interactions",
      "Adapted quickly to new frameworks in production environment"
    ],
    tech: ["HTML", "CSS", "JavaScript", "APIs"]
  },
  {
    id: 2,
    role: "Java Developer Intern",
    company: "LetsGrowMore",
    location: "Remote",
    period: "Jun 2023 - Aug 2023",
    description: "Built backend features using Java and Spring Boot with clean architecture principles.",
    highlights: [
      "Built backend features using Java and Spring Boot",
      "Debugged and optimized application logic for performance",
      "Participated in daily Scrum meetings and sprint delivery"
    ],
    tech: ["Java", "Spring Boot", "REST APIs", "Agile"]
  },
  {
    id: 3,
    role: "Student Ambassador",
    company: "University of Debrecen",
    location: "Hungary",
    period: "Aug 2023 - Jul 2024",
    description: "Represented the university and supported international student community.",
    highlights: [
      "Represented university at international events",
      "Mentored incoming international students",
      "Organized community building activities"
    ],
    tech: ["Leadership", "Communication", "Event Management"]
  },
  {
    id: 4,
    role: "Mental Health Officer",
    company: "International Student Union",
    location: "Debrecen, Hungary",
    period: "Oct 2023 - Jun 2024",
    description: "Supported mental health initiatives and organized social events for international students.",
    highlights: [
      "Organized social events for international students",
      "Provided peer support and resources",
      "Promoted mental health awareness"
    ],
    tech: ["Leadership", "Event Planning", "Counseling"]
  }
];

export const education = [
  {
    degree: "MSc Computer Science",
    institution: "Sapienza University of Rome",
    period: "Sep 2024 - Present",
    courses: ["Advanced Machine Learning", "Data Science", "Computer Vision", "Advanced Software Engineering"]
  },
  {
    degree: "BSc Computer Science",
    institution: "University of Debrecen",
    period: "Sep 2021 - Jun 2024",
    scholarship: "Stipendium Hungaricum Scholarship",
    courses: ["Software Engineering", "Data Structures & Algorithms", "Databases", "Operating Systems"]
  }
];

export const certifications = [
  "Cisco Certified Support Technician - Cybersecurity",
  "IT Specialist - Cybersecurity",
  "Spring Boot For Beginners"
];

export const awards = [
  {
    title: "Stipendium Hungaricum Scholarship",
    description: "Prestigious Hungarian government scholarship for international students"
  },
  {
    title: "100% Scholarship Award",
    description: "Full scholarship for IGCSE and A-levels"
  },
  {
    title: "Dean's List of Honour",
    description: "Academic excellence recognition"
  }
];
