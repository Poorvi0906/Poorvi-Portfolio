export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const profile = {
  name: 'Poorvi R.',
  headline: 'Developer. Explorer. Creator.',
  identity: [
    'Software Development',
    'Mobile Applications',
    'Python-Based Data Analysis',
  ],
  location: 'Bangalore, India',
  institution: 'RV University, Bangalore',
  degree: 'BCA (Hons)',
  graduation: '2028',
  aboutParagraphs: [
    "I'm a curious mind with an exploring mindset, passionate about discovering the intersection of technology, sociology, and creativity.",
    'From building software applications and exploring emerging technologies to understanding society through research and expressing ideas through art and craft, I enjoy learning, experimenting, and creating across different fields.',
    "I believe creativity has no boundaries, and neither should learning. I'm always curious to explore something new, connect different perspectives, and turn ideas into meaningful experiences.",
  ],
  focusAreas: [
    {
      title: 'Software Development',
      description:
        'Writing modular, readable code across Python, Java, C++, and JavaScript with strong foundational problem-solving.',
    },
    {
      title: 'Mobile Applications',
      description:
        'Designing and building responsive mobile experiences using React Native and Android Studio.',
    },
    {
      title: 'Python Data Analysis',
      description:
        'Analyzing datasets, running probability simulations, and creating visual insights with NumPy, Pandas, and Matplotlib.',
    },
  ],
};

export const skillCategories = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'Java', 'C++', 'JavaScript', 'SQL'],
  },
  {
    category: 'Mobile & Web Development',
    skills: ['React Native', 'Android Studio', 'HTML', 'CSS'],
  },
  {
    category: 'Data Analysis & Databases',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'MySQL'],
  },
  {
    category: 'Tools & Design',
    skills: ['Git', 'GitHub', 'Figma', 'Canva'],
  },
];

export const projects = [
  {
    id: 'daydue',
    number: '01',
    title: 'DayDue',
    subtitle: 'Productivity & Reminder Mobile App',
    category: 'Mobile Application',
    description:
      'A mobile productivity and reminder application designed to help users organize daily tasks, set timely reminders, and stay consistent with schedules through a clean, distraction-free interface.',
    tags: ['React Native', 'Android Studio', 'Mobile UI', 'JavaScript'],
  },
  {
    id: 'sector-x13',
    number: '02',
    title: 'Sector X-13',
    subtitle: 'AR-Based Safe Chemistry Experimentation System',
    role: 'Project Developer',
    category: 'AR / Software Development',
    description:
      'Developing an Augmented Reality (AR) based chemistry learning application that allows students to explore virtual laboratory environments, interact with laboratory equipment, and perform simulated chemical experiments safely. The project focuses on making chemistry education interactive, accessible, and engaging.',
    tags: ['Augmented Reality', 'Virtual Lab', 'EdTech', 'Software Development'],
  },
  {
    id: 'tourtales',
    number: '03',
    title: 'TourTales',
    subtitle: 'Freelance Website Development',
    role: 'Freelance Web Developer',
    category: 'Freelance / Web Development',
    description:
      "Developed a responsive travel discovery and showcase website for a freelance client using React, Vite, TypeScript, and Tailwind CSS, with Supabase integration. Worked on website structure, homepage, destination and tour listings, travel packages, navigation, and enquiry features while maintaining the client's branding and design requirements.",
    tags: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Supabase'],
  },
  {
    id: 'ml-paper',
    number: '04',
    title: 'Machine Learning Research & Analysis Paper',
    subtitle: 'Academic Research & Data Exploration',
    category: 'Research & Analysis',
    description:
      'An academic research and analysis paper examining machine learning concepts, data preparation workflows, and comparative model evaluation through structured experimentation.',
    tags: ['Python', 'Pandas', 'Data Analysis', 'Research'],
  },
  {
    id: 'blooming-balya',
    number: '05',
    title: 'Blooming ಬಾಲ್ಯ',
    subtitle: 'Child Development Initiative',
    role: 'Project Contributor',
    category: 'Child Development / Social Initiative',
    description:
      "Blooming ಬಾಲ್ಯ focuses on nurturing children's overall development through creative and engaging activities. It aims to build confidence, creativity, social interaction, and essential life skills by providing children with a joyful and supportive learning environment.",
    tags: ['Child Development', 'Creative Learning', 'Social Initiative'],
  },
  {
    id: 'farming-to-city-jobs',
    number: '06',
    title: 'From Farming to City Jobs',
    subtitle: 'Rural–Urban Migration Research',
    role: 'Student Researcher',
    category: 'Sociology / Research',
    description:
      "A sociological research project exploring rural–urban migration among youth in Chikkaballapur, Karnataka. It examines how education, employment opportunities, changing aspirations, and economic conditions influence young people's movement from agricultural livelihoods to urban jobs and its impact on rural families.",
    tags: ['Sociology', 'Field Research', 'Chikkaballapur', 'Youth Migration'],
  },
];

export const experiences = [
  {
    role: 'Data Science Intern',
    organization: 'Future Interns',
    context: 'Internship',
    period: '1 Month',
    highlights: [
      'Worked on practical data science tasks involving data analysis and customer churn prediction using Python.',
      'Analysed a Telco Customer Churn dataset, performing data cleaning and exploratory data analysis (EDA).',
      'Used Python, Pandas, NumPy, and Matplotlib to explore factors influencing customer churn and derive meaningful insights.',
    ],
  },
  {
    role: 'Project Developer Intern',
    organization: 'Sector X-13',
    context: 'AR-Based Safe Chemistry Experimentation System · Internship',
    period: 'Internship',
    highlights: [
      'Developing an Augmented Reality (AR) based chemistry learning application that allows students to explore virtual laboratory environments.',
      'Enabling learners to interact with laboratory equipment and perform simulated chemical experiments safely.',
      'Focused on making chemistry education interactive, accessible, and engaging.',
    ],
  },
  {
    role: 'Freelance Web Developer',
    organization: 'TourTales',
    context: 'Freelance Client Project',
    period: 'Freelance',
    highlights: [
      'Developed a responsive travel discovery and showcase website using React, Vite, TypeScript, and Tailwind CSS with Supabase integration.',
      'Built the website structure, homepage, destination and tour listings, travel packages, navigation, and enquiry features.',
      "Maintained the client's branding and design requirements throughout development.",
    ],
  },
  {
    role: 'Marketing & Research Intern',
    organization: 'ZANS',
    context: 'RV University Startup',
    period: '2024',
    highlights: [
      'Conducted market and user research to support early-stage startup initiatives at RV University.',
      'Assisted in organizing outreach materials, analyzing audience insights, and shaping clear communication strategies.',
      'Collaborated with the founding team in a fast-paced university startup environment.',
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Computer Applications — BCA (Hons)',
    institution: 'RV University, Bangalore',
    period: 'Expected Graduation: 2028',
    focus:
      'Core focus on Software Development, Mobile Application Engineering, Data Structures, Database Management, and Python-Based Data Analysis.',
  },
];

export const certifications = [
  {
    title: 'Scrum Fundamentals Certified',
    issuer: 'SCRUMstudy',
    category: 'Agile & Process',
  },
  {
    title: 'Data Analysis with Python',
    issuer: 'Infosys Springboard',
    category: 'Data Science',
  },
  {
    title: 'Data Visualization with Python',
    issuer: 'IBM SkillsBuild',
    category: 'Data Science',
  },
  {
    title: 'Web Development Fundamentals',
    issuer: 'IBM SkillsBuild',
    category: 'Web Engineering',
  },
];
