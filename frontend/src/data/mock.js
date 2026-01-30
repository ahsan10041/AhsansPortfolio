// Real data from Ahsan Ali's Resume
// Source: Ahsan_resume_.pdf

export const profileData = {
  name: "Ahsan Ali",
  title: "Software Engineer & ML Specialist",
  tagline: "MSc Computer Science @ Sapienza | Full-Stack & AI Engineer",
  location: "Rome, Italy",
  email: "ahsan10041@gmail.com",
  phone: "+393935139789",
  linkedin: "https://www.linkedin.com/in/ahsanq41/",
  github: "https://github.com/ahsan10041",
  resumePath: "/assets/Ahsan_resume.pdf",
  bio: "MSc Computer Science student at Sapienza University of Rome with a strong foundation in software engineering, system design, and applied machine learning. Highly driven, analytical, and motivated to simplify complex systems while delivering reliable, scalable solutions."
};

export const skills = [
  // Programming Languages
  { name: "Python", level: 95, category: "languages" },
  { name: "Java", level: 92, category: "languages" },
  { name: "C++", level: 85, category: "languages" },
  { name: "JavaScript", level: 88, category: "languages" },
  { name: "HTML/CSS", level: 90, category: "languages" },
  
  // ML / AI
  { name: "TensorFlow", level: 88, category: "ml" },
  { name: "PyTorch", level: 86, category: "ml" },
  { name: "Keras", level: 88, category: "ml" },
  { name: "CNNs", level: 90, category: "ml" },
  { name: "Transfer Learning", level: 88, category: "ml" },
  { name: "Computer Vision", level: 85, category: "ml" },
  { name: "OpenCV", level: 85, category: "ml" },
  { name: "Deep Learning", level: 86, category: "ml" },
  { name: "NLP", level: 80, category: "ml" },
  { name: "Data Augmentation", level: 85, category: "ml" },
  { name: "Model Evaluation", level: 88, category: "ml" },
  
  // Backend
  { name: "Spring Boot", level: 88, category: "backend" },
  { name: "REST APIs", level: 92, category: "backend" },
  { name: "System Design", level: 82, category: "backend" },
  { name: "JavaFX", level: 80, category: "backend" },
  { name: "Streamlit", level: 78, category: "backend" },
  
  // Data & Databases
  { name: "PostgreSQL", level: 88, category: "data" },
  { name: "MySQL", level: 86, category: "data" },
  { name: "MongoDB", level: 85, category: "data" },
  { name: "NumPy", level: 90, category: "data" },
  { name: "Pandas", level: 88, category: "data" },
  { name: "SQL", level: 90, category: "data" },
  
  // DevOps & Tools
  { name: "Git", level: 92, category: "devops" },
  { name: "Docker", level: 82, category: "devops" },
  { name: "CI/CD", level: 78, category: "devops" },
  { name: "Maven", level: 80, category: "devops" },
  { name: "JUnit", level: 82, category: "devops" },
  { name: "Selenium", level: 75, category: "devops" },
  { name: "Agile/Scrum", level: 88, category: "devops" }
];

export const skillCategories = [
  { id: "languages", name: "Languages", color: "#4F46E5" },
  { id: "ml", name: "ML / AI", color: "#D1FAE5" },
  { id: "backend", name: "Backend", color: "#818CF8" },
  { id: "data", name: "Data", color: "#A5B4FC" },
  { id: "devops", name: "DevOps", color: "#C4B5FD" }
];

export const projects = [
  {
    id: 1,
    title: "Cotton Plant Disease Classification",
    shortTitle: "Disease AI",
    description: "Multi-class image classification system using ResNet50 transfer learning for detecting 6 types of cotton plant diseases.",
    problem: "Agricultural losses due to undetected plant diseases cost billions annually. Manual inspection is time-consuming and requires expert knowledge. Early automated detection is crucial for crop protection and yield optimization.",
    solution: "Developed a CNN-based classifier with ResNet50 backbone. Curated and augmented ~4,800 RGB images from Kaggle. Applied feature extraction and fine-tuning techniques to achieve robust classification across 6 disease classes.",
    models: ["ResNet50", "Transfer Learning", "CNNs", "Data Augmentation"],
    tech: ["Python", "TensorFlow", "Keras", "OpenCV", "NumPy"],
    metrics: ["~80% Validation Accuracy", "4,800 Images", "6 Classes", "Precision/Recall/F1 Evaluated"],
    github: "https://github.com/ahsan10041",
    category: "Computer Vision"
  },
  {
    id: 2,
    title: "Automated Car Damage Assessment",
    shortTitle: "Damage AI",
    description: "Multi-stage deep learning pipeline for car validation, damage detection, localization, and severity estimation.",
    problem: "Insurance claims require manual damage assessment which is time-consuming, subjective, and prone to human error. This delays claim processing and increases operational costs for insurance companies.",
    solution: "Designed a multi-stage deep learning pipeline with modular CNN classifiers. Implemented VGG16 transfer learning for each stage: car validation, damage detection, damage localization, and severity estimation.",
    models: ["VGG16", "CNNs", "Transfer Learning", "Multi-stage Pipeline"],
    tech: ["Python", "PyTorch", "OpenCV", "PIL"],
    metrics: ["4-Stage Pipeline", "Real-time Detection", "Modular Architecture"],
    github: "https://github.com/ahsan10041",
    category: "Computer Vision"
  },
  {
    id: 3,
    title: "UML ↔ SQL Transformation Tool",
    shortTitle: "Model Transform",
    description: "Bidirectional model-to-model transformation system converting UML class diagrams to normalized SQL schemas and back.",
    problem: "Manual conversion between UML diagrams and database schemas is error-prone, time-consuming, and often results in inconsistencies. Round-trip engineering is particularly challenging to maintain.",
    solution: "Built a bidirectional parser for XMI 2.1 format. Implemented forward transformation to generate normalized SQL schemas and executable DDL. Created reverse engineering capability from SQL back to UML with structural consistency.",
    models: ["Model Transformation", "Parser Design", "Schema Normalization"],
    tech: ["Python", "XMI 2.1", "SQL", "DDL", "Software Engineering"],
    metrics: ["Bidirectional", "Round-trip Consistent", "XMI 2.1 Compliant"],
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
      "Integrated APIs and optimized database interactions for improved performance",
      "Adapted quickly to new frameworks in a production-oriented environment"
    ],
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"]
  },
  {
    id: 2,
    role: "Java Developer Intern",
    company: "LetsGrowMore",
    location: "Remote",
    period: "Jun 2023 - Aug 2023",
    description: "Built backend features using Java and Spring Boot with clean architecture principles.",
    highlights: [
      "Built backend features using Java and Spring Boot with clean architecture",
      "Debugged and optimized application logic for performance and reliability",
      "Participated in daily Scrum meetings and sprint-based delivery"
    ],
    tech: ["Java", "Spring Boot", "REST APIs", "Agile/Scrum"]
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
