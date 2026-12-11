export const profile = {
  name: 'Ahsan Ali',
  role: 'ML/AI and software engineer',
  city: 'Rome',
  headline: 'I build AI models and the software that runs them.',
  intro:
    "Master's student in Computer Science at Sapienza University of Rome, with two years of industry experience. Open to AI/ML and software engineering roles.",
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
  ]
};

export const pillars = [
  {
    id: 'ml',
    title: 'Machine learning',
    lead: 'From raw data to a trained model, and an evaluation that holds up on data the model has never seen.',
    points: [
      'Computer vision: detection, classification and segmentation',
      'Training and fine-tuning deep networks',
      'Experiments run at scale on GPU clusters'
    ],
    tools: ['PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV', 'Ultralytics', 'NumPy', 'Pandas']
  },
  {
    id: 'swe',
    title: 'Software engineering',
    lead: 'Backend services that run in production, with the APIs, data layer and cloud setup around them.',
    points: [
      'REST APIs and backend services',
      'Relational and document databases',
      'Deployment on AWS with Docker and Linux'
    ],
    tools: ['Python', 'Node.js', 'Java', 'Spring Boot', 'Flask', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker']
  }
];

export const thesis = {
  title: 'Rock-art detection, classification and segmentation',
  context: "Master's thesis, Sapienza University of Rome. In progress.",
  summary:
    'Field campaigns produce hundreds of high-resolution photos of rock-art walls, but the painted figures are small, faded and unevenly spread across classes. Cataloguing them by hand is slow, and off-the-shelf detectors miss many of them.',
  approach:
    'A three-stage pipeline where each stage is improved on its own, evaluated with site-grouped cross-validation so no site ever appears in both training and test data. Trained on the department GPU cluster.',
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
  tech: ['Python', 'PyTorch', 'Ultralytics', 'OpenCV', 'SLURM']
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
      'BlazeFace detects faces and FaceNet embeddings are matched by cosine similarity, with the operating point set to keep false accepts low. Anti-spoofing started as a self-built classical pipeline of texture, frequency and motion cues and was later replaced by a FasNet ensemble behind a fail-secure wrapper. Served from a Flask app with live video streaming and a REST API.',
    results: ['Equal error rate 5.5%', 'False accepts 3%, false rejects 8%'],
    tech: ['Python', 'Flask', 'OpenCV', 'MediaPipe', 'DeepFace']
  },
  {
    id: 'serverless',
    title: 'Serverless image processing on AWS',
    area: 'Cloud',
    headline: '2.18× faster',
    summary:
      'An image-processing service on AWS Lambda, tuned until it ran more than twice as fast with zero failed requests.',
    problem:
      'Serverless platforms promise easy scaling, but memory settings and request volume drive reliability and cost in ways that are hard to predict up front.',
    approach:
      'A processing pipeline on Lambda with S3 storage and CloudWatch monitoring, benchmarked across memory configurations. Doubling memory from 512 MB to 1024 MB removed every failure and more than doubled throughput. Costs were modelled as a break-even analysis against request volume. Team project.',
    results: ['2.18× speedup at 1024 MB', 'Failures down from 87 to 0'],
    tech: ['Python', 'AWS Lambda', 'S3', 'CloudWatch']
  },
  {
    id: 'kinesis',
    title: 'KINESIS, live exercise coaching',
    area: 'Computer vision',
    summary: 'A browser app that watches a workout through the webcam and corrects posture as it happens.',
    problem:
      'People training alone at home get no feedback on their form, which leads to poor technique and a higher risk of injury.',
    approach:
      'MediaPipe pose tracking runs entirely in the browser. Joint angles are scored against rules for each exercise and shown as live angle bars, a posture score and coaching cues, next to reference videos from two viewpoints.',
    results: ['Twelve exercises', 'No server, everything runs on the device'],
    tech: ['JavaScript', 'MediaPipe']
  },
  {
    id: 'uml-sql',
    title: 'UML and SQL round-trip tool',
    area: 'Software engineering',
    summary:
      'Turns software design diagrams into working database schemas, and existing schemas back into diagrams.',
    problem:
      'Converting between UML diagrams and database schemas by hand is slow and error-prone, and keeping the two consistent over time is harder still.',
    approach:
      'A parser for the XMI 2.1 format with a forward transformation that generates normalised schemas and executable DDL, plus reverse engineering from SQL back to UML that preserves structure across the round trip.',
    results: ['Works in both directions', 'Structure preserved across the round trip'],
    tech: ['Python', 'XMI', 'SQL']
  }
];

export const experience = [
  {
    role: 'Junior Software Engineer',
    company: 'CodianSoft',
    location: 'Remote, Pakistan',
    period: 'Jan 2025 to Dec 2025',
    start: '2025-01',
    highlights: [
      'Developed and deployed production features in Python and Node.js for several client projects',
      'Diagnosed and fixed bugs in REST APIs and database layers, improving the stability of production modules',
      'Improved internal developer tools and documentation together with senior engineers'
    ],
    tech: ['Python', 'Node.js', 'PostgreSQL', 'MySQL', 'MongoDB']
  },
  {
    role: 'Python Developer Intern',
    company: 'APPECOMPRO',
    location: 'Remote, Karachi',
    period: 'Jul 2024 to Dec 2024',
    start: '2024-07',
    highlights: [
      'Developed, tested and debugged Python backend modules and scripts',
      'Wrote technical documentation and took part in peer code reviews'
    ],
    tech: ['Python', 'Git']
  },
  {
    role: 'Web Developer Intern',
    company: 'LimeLight Renhold',
    location: 'Remote, Norway',
    period: 'Jan 2024 to Mar 2024',
    start: '2024-01',
    highlights: [
      'Built responsive UI components for a production web platform',
      'Optimised REST API integrations and database queries to reduce latency'
    ],
    tech: ['JavaScript', 'REST APIs']
  },
  {
    role: 'Java Developer Intern',
    company: 'LetsGrowMore',
    location: 'Remote',
    period: 'Jun 2023 to Aug 2023',
    start: '2023-06',
    highlights: [
      'Built backend features in Java and Spring Boot following clean architecture principles',
      'Worked in sprint-based delivery with daily Scrum meetings'
    ],
    tech: ['Java', 'Spring Boot']
  }
];

export const education = [
  {
    degree: 'MSc Computer Science',
    institution: 'Sapienza University of Rome',
    period: '2024 to 2027',
    note: 'Thesis in deep learning for archaeological imagery.'
  },
  {
    degree: 'BSc Computer Science',
    institution: 'University of Debrecen, Hungary',
    period: '2021 to 2024',
    note: 'Stipendium Hungaricum scholarship, fully funded by the Hungarian government.'
  }
];
