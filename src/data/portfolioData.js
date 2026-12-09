
export const personalInfo = {
  name: 'B V Sinchana',
  shortName: 'Sinchana',
  initials: 'BVS',
  role: 'Computer Science Engineering Student',
  college: 'Rao Bahadur Y Mahabaleswarappa Engineering College',
  collegeUrl: 'https://rymec.edu.in/',
  universityUrl: 'https://vtu.ac.in/en/',
  location: 'Ballari, Karnataka, India',
  stateCountry: 'Karnataka, India',
  graduationYear: '2029',
  currentSemester: '3rd Semester',
  headline: "Hello, I'm B V Sinchana!",
  subHeadline: 'Student. Developer. Creative Thinker.',
  animatedRoles: [
    'CSE Student',
    'Aspiring Full Stack Developer',
    'Technology Enthusiast',
    'Creative Thinker',
  ],
  introduction:
    "I'm a Computer Science Engineering student passionate about Programming, Full Stack Web Development and Artificial Intelligence. I enjoy learning Emerging Technologies, building projects and turning ideas into practical solutions. I'm continuously exploring, experimenting and improving my technical skills.",
  // Place your photo inside `public/images/profile.jpg` and set this to './images/profile.jpg'
  // Leave empty ("") to show the interactive student photo placeholder & preview uploader
  profileImage: '',
  // Place your resume PDF in `public/B_V_Sinchana_Resume.pdf`
  resumeUrl: './B_V_Sinchana_Resume.pdf',
  resumeFileName: 'B_V_Sinchana_Resume.pdf',
  email: 'sinchanabveeresh@gmail.com',
  github: 'https://github.com/BVSINCHANA-16',
  linkedin: 'https://www.linkedin.com/in/b-v-sinchana-918a9238a',
  contactClosing: "Let's connect, collaborate and build something amazing!",
};

export const aboutMeData = {
  heading: 'Academic & Technical Profile',
  paragraphs: [
    [
      'I am pursuing a Bachelor of Engineering in Computer Science and Engineering at ',
      { text: 'Rao Bahadur Y Mahabaleswarappa Engineering College (RYMEC)', href: personalInfo.collegeUrl },
      ', affiliated with ',
      { text: 'Visvesvaraya Technological University (VTU)', href: personalInfo.universityUrl },
      '. I am currently in my third semester and expect to graduate in 2029.',
    ],
    'My academic foundation includes C, Python, Java, object-oriented programming, operating systems, Unix, and Internet of Things fundamentals. I am developing web application skills across HTML, CSS, JavaScript, React, Node.js, Express.js, and relational databases.',
    'I put these skills into practice through projects including responsive web applications, an interactive quiz portal, and AI-focused learning tools. Working on these projects has helped me connect programming concepts with user needs, while building experience with Git and GitHub.',
    'I am currently deepening my knowledge of Advanced Java, including collections, multithreading, and JDBC. My next learning goals are Data Structures and Algorithms and AI/ML, as I continue strengthening my software development and problem-solving skills.',
  ],
  quickFacts: [
    { label: 'Degree', value: 'B.E. in Computer Science and Engineering' },
    { label: 'University', value: 'Visvesvaraya Technological University', href: personalInfo.universityUrl },
    { label: 'Semester', value: '3rd Semester' },
    { label: 'Class Of', value: '2029' },
    { label: 'Location', value: 'Ballari, Karnataka' },
  ],
  // Edit or add your personal hobbies and interests here
  hobbiesAndInterests: [
    { label: 'Building Web Full Stack Projects', icon: 'code' },
    { label: 'Exploring AI Tools', icon: 'sparkles' },
    { label: 'Continuous Tech Learning', icon: 'book' },
    { label: 'Creative Thinking & Journaling', icon: 'pen' },
  ],
};

export const educationData = {
  cgpaHighlight: {
    score: '9.525',
    scale: '10',
    label: 'Cumulative GPA',
    period: 'Through 2nd Semester',
    note: 'Consistent academic dedication across core engineering and programming coursework.',
  },
  timeline: [
    {
      id: 'be-cse',
      period: '2025 – 2029 (Expected)',
      status: 'Currently Pursuing • 3rd Semester',
      degree: 'Bachelor of Engineering (B.E.) in Computer Science & Engineering',
      institution: 'Rao Bahadur Y Mahabaleswarappa Engineering College (RYMEC)',
      institutionUrl: personalInfo.collegeUrl,
      location: 'Ballari, Karnataka, India',
      highlights: [
        'Current CGPA through 2nd Semester: 9.525 / 10',
        'Coursework explored: C Programming, Python, Java, OOP, Operating Systems, Unix, IoT, and Web Technologies.',
      ],
    },
    {
      id: 'sem-3-onwards',
      period: '3rd Semester – 8th Semester',
      status: 'Upcoming Milestones',
      degree: 'Core CS Specialization',
      institution: 'Rao Bahadur Y Mahabaleswarappa Engineering College',
      institutionUrl: personalInfo.collegeUrl,
      location: 'Ballari, Karnataka',
      highlights: [
        'Focusing on Data Structures & Algorithms, Advanced Java, DBMS, and AI/ML foundations.',
      ],
    },
  ],
  semesterRecords: [
    { semester: 'Sem 1 & 2 (Combined)', cgpa: '9.525 / 10', status: 'Completed' },
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Foundational languages used in coursework & problem solving',
    accent: 'lavender',
    skills: [
      { name: 'Java', tag: 'OOP & Core Java', iconKey: 'coffee' },
      { name: 'Python', tag: 'Scripting & AI Projects', iconKey: 'terminal' },
      { name: 'C', tag: 'Structured Programming', iconKey: 'cpu' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Crafting responsive, accessible user interfaces',
    accent: 'blue',
    skills: [
      { name: 'HTML', tag: 'Semantic Markup', iconKey: 'code' },
      { name: 'CSS', tag: 'Responsive Layouts', iconKey: 'palette' },
      { name: 'JavaScript', tag: 'Interactive Logic', iconKey: 'sparkles' },
      { name: 'React', tag: 'Component-Based UI', iconKey: 'atom' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Server-side logic and API fundamentals',
    accent: 'navy',
    skills: [
      { name: 'Node.js', tag: 'JavaScript Runtime', iconKey: 'server' },
      { name: 'Express.js', tag: 'Web APIs & Routing', iconKey: 'workflow' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational data modeling and SQL queries',
    accent: 'lavender',
    skills: [
      { name: 'MySQL', tag: 'Relational SQL', iconKey: 'database' },
      { name: 'PostgreSQL', tag: 'Structured Data', iconKey: 'layers' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Essential systems and software design concepts',
    accent: 'blue',
    skills: [
      { name: 'Object-Oriented Programming (OOP)', tag: 'Design Principles', iconKey: 'blocks' },
      { name: 'Operating Systems', tag: 'Processes & Memory', iconKey: 'harddrive' },
      { name: 'Unix', tag: 'Shell & CLI Workflows', iconKey: 'terminal' },
    ],
  },
  {
    id: 'iot',
    title: 'Internet of Things',
    subtitle: 'Connected systems and hardware-software basics',
    accent: 'lavender',
    skills: [
      { name: 'Internet of Things (IoT)', tag: 'Connected Devices', iconKey: 'wifi' },
      { name: 'IoT fundamentals and concepts', tag: 'Sensors & Architecture', iconKey: 'circuit' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Daily workflow, version control, and editors',
    accent: 'navy',
    skills: [
      { name: 'Git', tag: 'Version Control', iconKey: 'gitbranch' },
      { name: 'GitHub', tag: 'Code Hosting & Collab', iconKey: 'github' },
      { name: 'Visual Studio Code', tag: 'Primary Code Editor', iconKey: 'vscode' },
      { name: 'Eclipse IDE', tag: 'Java Development Environment', iconKey: 'code' },
    ],
  },
];

export const projectsData = [
  {
    id: 'ai-learning-buddy',
    title: 'AI Learning Buddy',
    description:
      'An AI-powered learning assistant designed to help students understand concepts and improve their learning experience.',
    technologies: ['Python', 'AI / LLM Concepts', 'Streamlit', 'Web UI'],
    githubUrl: 'https://github.com/BVSINCHANA-16/AI-learning-buddy',
    demoUrl: 'https://sinchana-ai-buddy.streamlit.app/',
  },
  {
    id: 'foodiehub',
    title: 'FoodieHub',
    description:
      'A responsive food ordering website featuring categorized food menus and an interactive user interface.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    githubUrl: 'https://github.com/BVSINCHANA-16/Sinchu-s-Yum-Spot',
    demoUrl: 'https://sinchu-yumspot.netlify.app',
  },
  {
    id: 'rymec-quiz-portal',
    title: 'RYMEC Quiz Challenge Portal',
    description:
      'An interactive quiz website with questions, score tracking and results.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Interactive Quiz Logic'],
    githubUrl: 'https://github.com/BVSINCHANA-16/QUIZ-CHALLENGE',
    demoUrl: 'https://quizchallengewebsite.netlify.app/',
  },
  {
    id: 'ai-resume-builder',
    title: 'AI Resume Builder',
    description:
      'A project focused on helping users create professional resumes using AI.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'AI Integration'],
    githubUrl: 'https://github.com/BVSINCHANA-16/AI-RESUME-BUILDER',
    demoUrl: 'https://BVSINCHANA-16.github.io/AI-RESUME-BUILDER/',
  },
];

export const certificationsData = [
  {
    id: 'infosys-pragati',
    issuer: 'Infosys Springboard',
    title: 'Pragati: Path to Future | AI EMPOW(H)ER – Cohort 1',
    completionDetails: 'Completed program focusing on AI foundations & career readiness ',
    verificationLink: 'https://verify.onwingspan.com?utm_source=chatgpt.com',
    verificationPlaceholder: '',
    image: '/images/certs/infosys-pragati.png',
    badgeColor: 'lavender',
  },
  {
    id: 'nptel-cloud',
    issuer: 'NPTEL',
    title: 'Cloud Computing',
    completionDetails: 'NPTEL Online Certification in Cloud Computing fundamentals ',
    verificationLink: 'https://nptel.ac.in/noc/E_Certificate/NPTEL26CS55S105020198004918813?utm_source=chatgpt.com',
    verificationPlaceholder: '',
    image: '/images/certs/nptel-cloud.png',
    badgeColor: 'blue',
  },
];

/**
 * LEARNING JOURNEY TOPICS
 * Status options: 'completed' | 'learning' | 'planned'
 * IMPORTANT: IoT and Unix belong under 'completed'.
 * Statuses are fixed in the Learning Journey UI.
 */
export const initialLearningTopics = [
  // COMPLETED / LEARNED (Green)
  {
    id: 'c-prog',
    title: 'C Programming',
    category: 'Programming Fundamentals',
    status: 'completed',
    note: 'Variables, loops, functions, pointers, and structured problem solving.',
  },
  {
    id: 'python-prog',
    title: 'Python Programming',
    category: 'Programming & Scripting',
    status: 'completed',
    note: 'Clean syntax, data structures, scripting, and building AI mini-projects.',
  },
  {
    id: 'iot',
    title: 'Internet of Things (IoT)',
    category: 'Connected Systems',
    status: 'completed',
    note: 'IoT fundamentals, sensors, microcontrollers, and connected concepts.',
  },
  {
    id: 'unix',
    title: 'Unix',
    category: 'Systems & Shell',
    status: 'completed',
    note: 'Unix environment, command-line utilities, file permissions, and workflows.',
  },
  {
    id: 'os',
    title: 'OS',
    category: 'Core Computer Science',
    status: 'completed',
    note: 'Operating Systems concepts: processes, scheduling, and memory basics.',
  },
  {
    id: 'java-prog',
    title: 'Java Programming',
    category: 'Core Language',
    status: 'completed',
    note: 'Core Java syntax, classes, exception handling, and standard libraries.',
  },
  {
    id: 'oop',
    title: 'Object-Oriented Programming',
    category: 'Software Design',
    status: 'completed',
    note: 'Encapsulation, inheritance, polymorphism, and abstraction principles.',
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    category: 'Full-Stack Foundations',
    status: 'completed',
    note: 'HTML, CSS, JavaScript, React basics, Node.js, Express.js, and SQL databases.',
  },

  // CURRENTLY LEARNING & NEXT LEARNING (Lavender / Purple)
  {
    id: 'adv-java',
    title: 'Advanced Java',
    category: 'Currently Learning / Backend',
    status: 'learning',
    note: 'Collections framework, multithreading, JDBC, and enterprise Java concepts.',
  },
  {
    id: 'dsa',
    title: 'Data Structures and Algorithms',
    category: 'Next Learning / Core CS',
    status: 'planned',
    note: 'Arrays, linked lists, stacks, queues, trees, recursion, and complexity analysis.',
  },
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence and Machine Learning',
    category: 'Next Learning / Specialization',
    status: 'planned',
    note: 'Supervised/unsupervised learning, neural network basics, and practical AI apps.',
  },
];
