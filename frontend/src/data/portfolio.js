export const profileData = {
  name: "Ahsan Ali",
  title: "AI/ML & Software Engineer",
  location: "Rome, Italy",
  email: "ahsan.deb@gmail.com",
  phone: "+39 393 513 9789",
  phoneHref: "+393935139789",
  linkedin: "https://www.linkedin.com/in/ahsanq41/",
  github: "https://github.com/ahsan10041",
  resumes: [
    {
      label: "AI/ML Resume",
      shortLabel: "AI/ML CV",
      path: "/assets/Ahsan_Ali_Resume_AIML.pdf",
      fileName: "Ahsan_Ali_Resume_AIML.pdf"
    },
    {
      label: "Software Engineering Resume",
      shortLabel: "Software CV",
      path: "/assets/Ahsan_Ali_Resume_SoftwareEngineering.pdf",
      fileName: "Ahsan_Ali_Resume_SoftwareEngineering.pdf"
    }
  ],
  bio: "Master's student in Computer Science at Sapienza University of Rome, specializing in computer vision and deep learning, with production backend experience in Python and Node.js. My thesis builds a detection, classification, and segmentation pipeline for prehistoric rock art.",
  summary: "AI/ML and software engineer based in Rome, building computer vision systems and reliable backend services.",
  stats: [
    { value: "2 yrs", label: "Industry Experience" },
    { value: "7", label: "Projects" },
    { value: "27/30", label: "Master's Average" }
  ]
};

export const skillCategories = [
  { id: "languages", name: "Languages", color: "#4F46E5" },
  { id: "ml", name: "ML / AI", color: "#D1FAE5" },
  { id: "backend", name: "Backend", color: "#818CF8" },
  { id: "data", name: "Data", color: "#A5B4FC" },
  { id: "devops", name: "Cloud & DevOps", color: "#C4B5FD" }
];

export const skills = [
  { name: "Python", category: "languages" },
  { name: "Java", category: "languages" },
  { name: "C++", category: "languages" },
  { name: "JavaScript", category: "languages" },
  { name: "SQL", category: "languages" },
  { name: "HTML/CSS", category: "languages" },

  { name: "PyTorch", category: "ml" },
  { name: "TensorFlow", category: "ml" },
  { name: "Keras", category: "ml" },
  { name: "Ultralytics YOLO", category: "ml" },
  { name: "DINOv2", category: "ml" },
  { name: "SAM", category: "ml" },
  { name: "scikit-learn", category: "ml" },
  { name: "OpenCV", category: "ml" },
  { name: "MediaPipe", category: "ml" },
  { name: "DeepFace", category: "ml" },
  { name: "CNNs", category: "ml" },
  { name: "Transfer Learning", category: "ml" },
  { name: "NLP", category: "ml" },

  { name: "Flask", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "Spring Boot", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "JavaFX", category: "backend" },
  { name: "Streamlit", category: "backend" },
  { name: "System Design", category: "backend" },

  { name: "PostgreSQL", category: "data" },
  { name: "MySQL", category: "data" },
  { name: "MongoDB", category: "data" },
  { name: "NumPy", category: "data" },
  { name: "Pandas", category: "data" },

  { name: "AWS", category: "devops" },
  { name: "Docker", category: "devops" },
  { name: "Linux", category: "devops" },
  { name: "SLURM / HPC", category: "devops" },
  { name: "Git", category: "devops" },
  { name: "CI/CD", category: "devops" },
  { name: "Maven", category: "devops" },
  { name: "JUnit", category: "devops" },
  { name: "Selenium", category: "devops" },
  { name: "Agile/Scrum", category: "devops" }
];

export const projects = [
  {
    id: 1,
    title: "Rock-Art Detection, Classification & Segmentation",
    category: "Research",
    description: "Master's thesis: a decoupled three-stage pipeline that locates, classifies, and segments figures in photographs of prehistoric rock-art panels.",
    problem: "Archaeologists document rock-art sites with large sets of high-resolution field photos, but the figures are small, often faded, and very unevenly spread across classes. Cataloguing them by hand is slow, and off-the-shelf detectors struggle with this kind of data.",
    solution: "A class-agnostic YOLO11l detector finds the figures, a self-supervised DINOv2 ViT-L classifier labels them, and a box-prompted SAM 2.1 model segments them, with each stage analyzed and improved on its own. Every experiment uses leakage-free, site-grouped 5-fold cross-validation, adopted after quantifying how much grouping by panel inflates accuracy. Built in collaboration with the archaeology department and trained on the department's HPC cluster.",
    models: ["YOLO11l", "DINOv2 ViT-L", "SAM 2.1", "Site-grouped CV"],
    tech: ["Python", "PyTorch", "Ultralytics", "OpenCV", "scikit-learn", "SLURM / HPC"],
    metrics: ["407 wall images", "5,764 labeled figures", "10 classes", "~79:1 class imbalance", "In progress"]
  },
  {
    id: 2,
    title: "Real-Time Face Recognition & Anti-Spoofing",
    category: "Biometrics",
    description: "Real-time attendance system with face recognition and presentation-attack detection, served as a Flask web app.",
    problem: "Face-based attendance stops proxy sign-ins, but a printed photo or a phone screen held up to the camera can fool a naive system.",
    solution: "BlazeFace detects faces and FaceNet embeddings are matched by cosine similarity, with the operating point set to keep false accepts low. Anti-spoofing went through several iterations: a self-built seven-detector classical pipeline (LBP texture, FFT and optical-flow cues with dual-pathway score fusion), later replaced by a FasNet ensemble behind a fail-secure, background-threaded wrapper. Everything runs in a Flask app with MJPEG streaming and a REST API.",
    models: ["FaceNet", "BlazeFace", "MiniFASNet", "Classical PAD"],
    tech: ["Python", "Flask", "OpenCV", "MediaPipe", "DeepFace", "scikit-learn"],
    metrics: ["EER 5.5%", "ACER 12.5% (classical PAD)", "FAR 3% / FRR 8%"],
    github: "https://github.com/ahsan10041"
  },
  {
    id: 3,
    title: "KINESIS: Real-Time Exercise Guidance",
    category: "HCI",
    description: "Browser-based exercise coach that tracks body pose from the webcam and gives live feedback on posture.",
    problem: "People training alone at home get no feedback on their form, which leads to poor technique and a higher risk of injury.",
    solution: "MediaPipe PoseLandmarker runs fully client-side. Joint angles are scored against verified rules for each exercise and shown as live angle bars, a posture score ring, and coaching cues, alongside reference videos from two viewpoints. Built in plain HTML, CSS, and JavaScript with no build step.",
    models: ["MediaPipe Pose", "Joint-angle scoring", "Live feedback"],
    tech: ["JavaScript", "HTML/CSS", "MediaPipe"],
    metrics: ["12 exercises", "4 categories", "Runs fully in the browser"],
    github: "https://github.com/ahsan10041"
  },
  {
    id: 4,
    title: "Serverless Image Processing on AWS Lambda",
    category: "Cloud Computing",
    description: "Serverless image-processing pipeline on AWS Lambda, benchmarked for reliability, speed, and cost.",
    problem: "Serverless platforms promise easy scaling, but memory settings and request volume drive reliability and cost in ways that are hard to predict up front.",
    solution: "Built an image-processing pipeline on Lambda with S3 storage and CloudWatch monitoring, then benchmarked memory configurations. Doubling Lambda memory from 512 MB to 1024 MB eliminated all 87 failures and gave a 2.18× speedup. Cost trade-offs were modeled as a break-even analysis across request volumes. Team project.",
    models: ["Serverless", "Benchmarking", "Cost modeling"],
    tech: ["Python", "AWS Lambda", "S3", "CloudWatch", "Pillow"],
    metrics: ["2.18× speedup", "0 failures at 1024 MB", "Break-even ~30K–71K requests/day"],
    github: "https://github.com/ahsan10041"
  },
  {
    id: 5,
    title: "Automated Car Damage Assessment",
    category: "Computer Vision",
    description: "Multi-stage deep learning pipeline for car validation, damage detection, localization, and severity estimation.",
    problem: "Insurance claims require manual damage assessment, which is slow, subjective, and prone to human error. This delays claim processing and raises operating costs.",
    solution: "Designed a multi-stage pipeline of modular CNN classifiers, using VGG16 transfer learning for each stage: car validation, damage detection, damage localization, and severity estimation.",
    models: ["VGG16", "CNNs", "Transfer Learning", "Multi-stage Pipeline"],
    tech: ["Python", "PyTorch", "OpenCV", "PIL"],
    metrics: ["4-stage pipeline", "Modular architecture"],
    github: "https://github.com/ahsan10041"
  },
  {
    id: 6,
    title: "UML ↔ SQL Transformation Tool",
    category: "Software Engineering",
    description: "Bidirectional model transformation tool that converts UML class diagrams into normalized SQL schemas and back.",
    problem: "Converting between UML diagrams and database schemas by hand is error-prone and time-consuming, and keeping the two consistent over time is hard.",
    solution: "Built a parser for the XMI 2.1 format with a forward transformation that generates normalized SQL schemas and executable DDL, plus reverse engineering from SQL back to UML with round-trip structural consistency.",
    models: ["Model Transformation", "Parser Design", "Schema Normalization"],
    tech: ["Python", "XMI 2.1", "SQL", "DDL"],
    metrics: ["Bidirectional", "Round-trip consistent", "XMI 2.1 compliant"],
    github: "https://github.com/ahsan10041"
  },
  {
    id: 7,
    title: "Cotton Plant Disease Classification",
    category: "Computer Vision",
    description: "Multi-class image classifier using ResNet50 transfer learning to detect 6 types of cotton plant disease.",
    problem: "Undetected plant diseases cause major crop losses, and manual inspection is slow and needs expert knowledge. Early automated detection helps protect yields.",
    solution: "Developed a CNN classifier with a ResNet50 backbone on ~4,800 curated and augmented RGB images, using feature extraction followed by fine-tuning across 6 disease classes.",
    models: ["ResNet50", "Transfer Learning", "CNNs", "Data Augmentation"],
    tech: ["Python", "TensorFlow", "Keras", "OpenCV", "NumPy"],
    metrics: ["~80% validation accuracy", "4,800 images", "6 classes"],
    github: "https://github.com/ahsan10041"
  }
];

export const experience = [
  {
    id: 1,
    role: "Junior Software Engineer",
    company: "CodianSoft",
    location: "Remote (Pakistan)",
    period: "Jan 2025 – Dec 2025",
    description: "Backend development for client projects, growing from onboarding to independent code ownership.",
    highlights: [
      "Developed and deployed production features in Python and Node.js for several client projects",
      "Diagnosed and fixed bugs in REST APIs and database layers, improving the stability of production modules",
      "Improved internal developer tools and documentation in close collaboration with senior engineers"
    ],
    tech: ["Python", "Node.js", "REST APIs", "PostgreSQL", "MySQL", "MongoDB"]
  },
  {
    id: 2,
    role: "Python Developer Intern",
    company: "APPECOMPRO",
    location: "Remote (Karachi, Pakistan)",
    period: "Jul 2024 – Dec 2024",
    description: "Backend development in Python as part of the engineering team.",
    highlights: [
      "Developed, tested, and debugged Python backend modules and scripts",
      "Wrote technical documentation and took part in peer code reviews"
    ],
    tech: ["Python", "Git", "Code Review"]
  },
  {
    id: 3,
    role: "Web Developer Intern",
    company: "LimeLight Renhold",
    location: "Remote (Norway)",
    period: "Jan 2024 – Mar 2024",
    description: "Front-end development and API integration for a production web platform.",
    highlights: [
      "Built responsive UI components with JavaScript (ES6+), HTML5, and CSS3",
      "Optimized REST API integrations and database queries to reduce latency"
    ],
    tech: ["JavaScript", "HTML", "CSS", "REST APIs"]
  },
  {
    id: 4,
    role: "Java Developer Intern",
    company: "LetsGrowMore",
    location: "Remote",
    period: "Jun 2023 – Aug 2023",
    description: "Backend features in Java and Spring Boot with clean architecture principles.",
    highlights: [
      "Built backend features using Java and Spring Boot with a clean architecture",
      "Debugged and optimized application logic for performance and reliability",
      "Took part in daily Scrum meetings and sprint-based delivery"
    ],
    tech: ["Java", "Spring Boot", "REST APIs", "Agile/Scrum"]
  }
];

export const education = [
  {
    degree: "Master of Science in Computer Science",
    institution: "Sapienza University of Rome",
    period: "Sep 2024 – Jun 2027",
    grade: "Average grade: 27/30 · Graduating June 2027",
    courses: [
      "Computer Vision",
      "Advanced Machine Learning",
      "Foundations of Data Science",
      "Biometric Systems",
      "Advanced Software Engineering",
      "Cloud Computing",
      "Distributed Systems",
      "Security in Software Applications"
    ]
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Debrecen, Hungary",
    period: "Sep 2021 – Jun 2024",
    grade: "GPA: 4.27/5",
    scholarship: "Stipendium Hungaricum Scholarship",
    courses: ["Software Engineering", "Data Structures & Algorithms", "Databases", "Operating Systems"]
  }
];

export const awards = [
  {
    title: "Stipendium Hungaricum Scholarship",
    description: "Fully funded Hungarian government scholarship for international students, HEC-nominated"
  },
  {
    title: "100% Scholarship Award",
    description: "Full scholarship for IGCSE and A-levels"
  },
  {
    title: "Dean's List of Honour",
    description: "Recognition for academic excellence"
  }
];
