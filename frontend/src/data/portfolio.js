export const profile = {
  name: 'Ahsan Ali',
  role: 'ML/AI and software engineer',
  city: 'Rome',
  headline: 'I build AI models and the software that runs them.',
  intro:
    "Master's student in Computer Science at Sapienza University of Rome, with two years of industry experience. Open to AI/ML and software engineering roles.",
  bio: "I'm finishing a Master's in Computer Science at Sapienza, focused on machine learning and deep learning, from model design and training to honest evaluation. I also have two years of industry experience writing production backend code in Python, Node.js and Java.",
  location: 'Rome, Italy',
  email: 'ahsan.deb@gmail.com',
  phone: '+39 393 513 9789',
  phoneHref: '+393935139789',
  linkedin: 'https://www.linkedin.com/in/ahsanq41/',
  github: 'https://github.com/ahsan10041',
  resumes: [
    {
      label: 'Download AI/ML CV',
      longLabel: 'AI/ML resume',
      path: '/assets/Ahsan_Ali_Resume_AIML.pdf',
      fileName: 'Ahsan_Ali_Resume_AIML.pdf'
    },
    {
      label: 'Download software CV',
      longLabel: 'Software engineering resume',
      path: '/assets/Ahsan_Ali_Resume_SoftwareEngineering.pdf',
      fileName: 'Ahsan_Ali_Resume_SoftwareEngineering.pdf'
    }
  ],
  facts: [
    { term: 'Based in', value: 'Rome, Italy' },
    { term: 'Industry experience', value: '2 years' },
    { term: "Master's average", value: '27/30' },
    { term: 'Graduating', value: 'June 2027' }
  ],
  stats: [
    { value: '2 yrs', label: 'industry experience' },
    { value: '4', label: 'engineering roles' },
    { value: '7', label: 'AI and software projects' },
    { value: '27/30', label: "Master's average at Sapienza" }
  ]
};

export const stack = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'scikit-learn',
  'Node.js',
  'Java',
  'Spring Boot',
  'SQL',
  'PostgreSQL',
  'MongoDB',
  'AWS',
  'Docker',
  'Linux',
  'Git',
  'OpenCV',
  'Flask',
  'REST APIs',
  'C++'
];

export const thesis = {
  title: 'Rock-art detection, classification and segmentation',
  context: "Master's thesis, Sapienza University of Rome. In progress.",
  summary:
    'Archaeologists document rock-art sites with large sets of high-resolution field photos, but the figures are small, often faded and very unevenly spread across classes. Cataloguing them by hand is slow, and off-the-shelf detectors struggle with this kind of data.',
  approach:
    'The pipeline is decoupled into three stages, each analysed and improved on its own. Every experiment uses leakage-free, site-grouped 5-fold cross-validation, adopted after measuring how much grouping by panel inflates accuracy. Built with the archaeology department and trained on the department HPC cluster.',
  stages: [
    {
      key: 'detect',
      name: 'Detect',
      model: 'YOLO11l',
      detail: 'Class-agnostic detector that finds every figure on the wall photo.'
    },
    {
      key: 'classify',
      name: 'Classify',
      model: 'DINOv2 ViT-L',
      detail: 'Self-supervised backbone that labels each detected crop.'
    },
    {
      key: 'segment',
      name: 'Segment',
      model: 'SAM 2.1',
      detail: 'Box-prompted model that cuts out the exact figure.'
    }
  ],
  dataset: [
    { value: '407', label: 'wall photos' },
    { value: '5,764', label: 'labelled figures' },
    { value: '10', label: 'classes' },
    { value: '~79:1', label: 'class imbalance' }
  ],
  tech: ['Python', 'PyTorch', 'Ultralytics', 'OpenCV', 'scikit-learn', 'SLURM / HPC']
};

export const projects = [
  {
    id: 'face-recognition',
    title: 'Real-time face recognition and anti-spoofing',
    area: 'Biometrics',
    headline: 'EER 5.5%',
    summary:
      'An attendance system that recognises faces in real time and rejects printed photos or phone screens held up to the camera.',
    problem:
      'Face-based attendance stops proxy sign-ins, but a printed photo or a phone screen held up to the camera can fool a naive system.',
    approach:
      'BlazeFace detects faces and FaceNet embeddings are matched by cosine similarity, with the operating point set to keep false accepts low. Anti-spoofing went through several iterations: a self-built seven-detector classical pipeline (LBP texture, FFT and optical-flow cues with dual-pathway score fusion), later replaced by a FasNet ensemble behind a fail-secure, background-threaded wrapper. Everything runs in a Flask app with MJPEG streaming and a REST API.',
    results: ['EER 5.5%', 'ACER 12.5% with the classical PAD pipeline', 'FAR 3%, FRR 8%'],
    tech: ['Python', 'Flask', 'OpenCV', 'MediaPipe', 'DeepFace', 'scikit-learn']
  },
  {
    id: 'kinesis',
    title: 'KINESIS, real-time exercise guidance',
    area: 'Human-computer interaction',
    headline: '12 exercises',
    summary: 'A browser app that watches a workout through the webcam and corrects posture live.',
    problem:
      'People training alone at home get no feedback on their form, which leads to poor technique and a higher risk of injury.',
    approach:
      'MediaPipe PoseLandmarker runs fully client-side. Joint angles are scored against verified rules for each exercise and shown as live angle bars, a posture score ring and coaching cues, alongside reference videos from two viewpoints. Plain HTML, CSS and JavaScript with no build step.',
    results: ['12 exercises in 4 categories', 'Runs fully in the browser'],
    tech: ['JavaScript', 'HTML/CSS', 'MediaPipe']
  },
  {
    id: 'serverless',
    title: 'Serverless image processing on AWS Lambda',
    area: 'Cloud computing',
    headline: '2.18× speedup',
    summary:
      'A cloud image-processing service on AWS Lambda, tuned until it ran more than twice as fast with zero failures.',
    problem:
      'Serverless platforms promise easy scaling, but memory settings and request volume drive reliability and cost in ways that are hard to predict up front.',
    approach:
      'An image-processing pipeline on Lambda with S3 storage and CloudWatch monitoring, benchmarked across memory configurations. Doubling Lambda memory from 512 MB to 1024 MB removed all 87 failures and gave a 2.18× speedup. Cost trade-offs were modelled as a break-even analysis across request volumes. Team project.',
    results: [
      '2.18× speedup at 1024 MB',
      '0 failures, down from 87',
      'Break-even at roughly 30K to 71K requests a day'
    ],
    tech: ['Python', 'AWS Lambda', 'S3', 'CloudWatch', 'Pillow']
  },
  {
    id: 'car-damage',
    title: 'Automated car damage assessment',
    area: 'Computer vision',
    headline: '4-stage pipeline',
    summary:
      'A deep learning pipeline that checks a car photo, finds the damage, locates it and estimates how bad it is.',
    problem:
      'Insurance claims need manual damage assessment, which is slow, subjective and prone to error. That delays claims and raises operating costs.',
    approach:
      'A multi-stage pipeline of modular CNN classifiers, with VGG16 transfer learning at each stage: car validation, damage detection, damage localisation and severity estimation.',
    results: ['Four modular stages', 'VGG16 transfer learning throughout'],
    tech: ['Python', 'PyTorch', 'OpenCV', 'PIL']
  },
  {
    id: 'uml-sql',
    title: 'UML and SQL transformation tool',
    area: 'Software engineering',
    headline: 'Round-trip',
    summary: 'A tool that turns software design diagrams into working database schemas, and back again.',
    problem:
      'Converting between UML diagrams and database schemas by hand is error-prone and slow, and keeping the two consistent over time is hard.',
    approach:
      'A parser for the XMI 2.1 format with a forward transformation that generates normalised SQL schemas and executable DDL, plus reverse engineering from SQL back to UML with round-trip structural consistency.',
    results: ['Bidirectional', 'Round-trip consistent', 'XMI 2.1 compliant'],
    tech: ['Python', 'XMI 2.1', 'SQL', 'DDL']
  },
  {
    id: 'cotton-disease',
    title: 'Cotton plant disease classification',
    area: 'Computer vision',
    headline: '~80% val. accuracy',
    summary: 'A deep learning model that spots six cotton plant diseases from a photo of a leaf.',
    problem:
      'Undetected plant diseases cause major crop losses, and manual inspection is slow and needs expert knowledge. Early automated detection helps protect yields.',
    approach:
      'A CNN classifier with a ResNet50 backbone trained on about 4,800 curated and augmented RGB images, using feature extraction followed by fine-tuning across six disease classes.',
    results: ['~80% validation accuracy', '4,800 images', '6 classes'],
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy']
  }
];

export const experience = [
  {
    role: 'Junior Software Engineer',
    company: 'CodianSoft',
    location: 'Remote, Pakistan',
    period: 'Jan 2025 to Dec 2025',
    start: '2025-01',
    summary: 'Backend development for client projects, from onboarding to independent ownership of modules.',
    highlights: [
      'Developed and deployed production features in Python and Node.js for several client projects',
      'Diagnosed and fixed bugs in REST APIs and database layers, improving the stability of production modules',
      'Improved internal developer tools and documentation together with senior engineers'
    ],
    tech: ['Python', 'Node.js', 'REST APIs', 'PostgreSQL', 'MySQL', 'MongoDB']
  },
  {
    role: 'Python Developer Intern',
    company: 'APPECOMPRO',
    location: 'Remote, Karachi',
    period: 'Jul 2024 to Dec 2024',
    start: '2024-07',
    summary: 'Backend development in Python as part of the engineering team.',
    highlights: [
      'Developed, tested and debugged Python backend modules and scripts',
      'Wrote technical documentation and took part in peer code reviews'
    ],
    tech: ['Python', 'Git', 'Code review']
  },
  {
    role: 'Web Developer Intern',
    company: 'LimeLight Renhold',
    location: 'Remote, Norway',
    period: 'Jan 2024 to Mar 2024',
    start: '2024-01',
    summary: 'Front-end development and API integration for a production web platform.',
    highlights: [
      'Built responsive UI components with JavaScript (ES6+), HTML5 and CSS3',
      'Optimised REST API integrations and database queries to reduce latency'
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'REST APIs']
  },
  {
    role: 'Java Developer Intern',
    company: 'LetsGrowMore',
    location: 'Remote',
    period: 'Jun 2023 to Aug 2023',
    start: '2023-06',
    summary: 'Backend features in Java and Spring Boot.',
    highlights: [
      'Built backend features in Java and Spring Boot following clean architecture principles',
      'Debugged and optimised application logic for performance and reliability',
      'Worked in daily Scrum meetings and sprint-based delivery'
    ],
    tech: ['Java', 'Spring Boot', 'REST APIs', 'Agile/Scrum']
  }
];

export const education = [
  {
    degree: 'Master of Science in Computer Science',
    institution: 'Sapienza University of Rome',
    period: 'Sep 2024 to Jun 2027',
    grade: 'Average grade 27/30, graduating June 2027',
    courses: [
      'Computer Vision',
      'Advanced Machine Learning',
      'Foundations of Data Science',
      'Biometric Systems',
      'Advanced Software Engineering',
      'Cloud Computing',
      'Distributed Systems',
      'Security in Software Applications'
    ]
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'University of Debrecen, Hungary',
    period: 'Sep 2021 to Jun 2024',
    grade: 'GPA 4.27/5, Stipendium Hungaricum Scholarship',
    courses: ['Software Engineering', 'Data Structures and Algorithms', 'Databases', 'Operating Systems']
  }
];

export const awards = [
  {
    title: 'Stipendium Hungaricum Scholarship',
    detail: 'Fully funded Hungarian government scholarship for international students, HEC-nominated'
  },
  {
    title: '100% scholarship',
    detail: 'Full scholarship for IGCSE and A-levels'
  },
  {
    title: "Dean's List of Honour",
    detail: 'Recognition for academic excellence'
  }
];

export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'C++', 'JavaScript', 'SQL', 'HTML/CSS'] },
  {
    group: 'Machine learning',
    items: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'scikit-learn',
      'Transfer learning',
      'NLP',
      'Ultralytics YOLO',
      'DINOv2',
      'SAM',
      'OpenCV',
      'MediaPipe',
      'DeepFace'
    ]
  },
  {
    group: 'Backend',
    items: ['Flask', 'Node.js', 'Spring Boot', 'REST APIs', 'JavaFX', 'Streamlit', 'System design']
  },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'NumPy', 'Pandas'] },
  {
    group: 'Cloud and tooling',
    items: [
      'AWS',
      'Docker',
      'Linux',
      'SLURM / HPC',
      'Git',
      'CI/CD',
      'Maven',
      'JUnit',
      'Selenium',
      'Agile/Scrum'
    ]
  }
];
