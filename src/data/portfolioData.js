export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_DATA = {
  greeting: "Hello, I'm",
  name: 'NAMMI BHAVANA',
  role: 'Aspiring Data Analyst | Python Developer | Power BI Enthusiast',
  tagline: '"Turning Raw Data into Meaningful Insights."',
  intro:
    'I am an Information Technology graduate passionate about data analytics, data visualization, and extracting meaningful business insights from complex datasets. I enjoy working with Python, SQL, Excel, and Power BI to transform raw data into actionable insights.',
  resumeUrl: '/Nammi_Bhavana_Resume.pdf',
  resumeFilename: 'Nammi_Bhavana_Resume.pdf',
};

export const ABOUT_DATA = {
  paragraphs: [
    'I am an aspiring Data Analyst and Information Technology graduate with a strong foundation in Python, SQL, Excel, and Power BI.',
    'I have hands-on experience in data cleaning, exploratory data analysis, ETL processes, SQL database management, and interactive dashboard development.',
    'Through academic and practical projects, I have developed the ability to analyze datasets, identify patterns, visualize trends, and communicate meaningful insights.',
    'I am eager to begin my professional career in Data Analytics and contribute to data-driven business decisions.',
  ],
  highlights: [
    {
      title: 'Information Technology Graduate',
      subtitle: 'B.Tech in IT (2021–2025), JNTU-GV',
      icon: 'GraduationCap',
    },
    {
      title: 'Data Analytics Enthusiast',
      subtitle: 'EDA, Data Cleaning & Statistical Insights',
      icon: 'LineChart',
    },
    {
      title: 'Python and SQL Knowledge',
      subtitle: 'Pandas, NumPy, Web Scraping & MySQL',
      icon: 'Database',
    },
    {
      title: 'Power BI Dashboard Development',
      subtitle: 'ETL Workflows & Interactive KPI Reporting',
      icon: 'BarChart3',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core scripting and relational database querying for data workflows.',
    icon: 'Code2',
    accent: 'from-cyan-400 to-blue-500',
    badgeText: 'Core Query & Script',
    // Visual bar width reflects relative category breadth without fabricating skill proficiency %
    focusSegments: 4,
    skills: [
      { name: 'Python', tag: 'Scripting & Analytics' },
      { name: 'MySQL', tag: 'Relational Databases' },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Preparing, cleaning, exploring, and analyzing structured and raw datasets.',
    icon: 'SearchCode',
    accent: 'from-purple-500 to-indigo-500',
    badgeText: 'Analytical Pipeline',
    focusSegments: 5,
    skills: [
      { name: 'Pandas', tag: 'Data Manipulation' },
      { name: 'NumPy', tag: 'Numerical Computing' },
      { name: 'Data Cleaning', tag: 'Preprocessing' },
      { name: 'Exploratory Data Analysis', tag: 'Pattern Discovery' },
      { name: 'Statistical Analysis', tag: 'Quantitative Insights' },
    ],
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization',
    description: 'Transforming metrics and trends into clear, decision-ready visuals.',
    icon: 'PieChart',
    accent: 'from-fuchsia-500 to-purple-600',
    badgeText: 'Visual Storytelling',
    focusSegments: 5,
    skills: [
      { name: 'Power BI', tag: 'Interactive BI' },
      { name: 'Tableau', tag: 'Visual Dashboards' },
      { name: 'Matplotlib', tag: 'Python Plotting' },
      { name: 'Seaborn', tag: 'Statistical Plots' },
      { name: 'Excel', tag: 'Spreadsheets & Charts' },
    ],
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence',
    description: 'Structuring KPIs and interactive reporting layers for stakeholders.',
    icon: 'LayoutDashboard',
    accent: 'from-indigo-400 to-cyan-400',
    badgeText: 'BI & Reporting',
    focusSegments: 4,
    skills: [
      { name: 'KPI Reporting', tag: 'Metric Tracking' },
      { name: 'Dashboard Development', tag: 'End-to-End Layouts' },
      { name: 'Data Visualization', tag: 'Executive Insights' },
    ],
  },
];

export const PROJECTS_DATA = [
  {
    id: 'powerbi-covid-netflix',
    title: 'Data Analysis Through Power BI – COVID-19 & Netflix Datasets',
    shortLabel: 'Power BI ETL & Dashboards',
    category: 'Business Intelligence',
    technologies: ['Power BI', 'Data Cleaning', 'ETL', 'Data Visualization'],
    description:
      'Performed end-to-end ETL operations on COVID-19 and Netflix datasets. Designed interactive Power BI dashboards using KPI cards, bar charts, pie charts, and line graphs.',
    features: [
      'Global COVID-19 infection analysis.',
      'Geographical impact visualization.',
      'Netflix genre popularity analysis.',
      'Movie vs TV show comparison.',
      'Interactive dashboards and KPI reporting.',
    ],
    previewType: 'powerbi',
    previewCaption: 'Dashboard Preview Placeholder — Add actual Power BI screenshot',
    // Replace null with your actual repository / live dashboard URL when ready
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'library-management-sql',
    title: 'Library Management System – SQL',
    shortLabel: 'Relational Database Design',
    category: 'Database Management',
    technologies: ['MySQL', 'SQL', 'Database Management'],
    description:
      'Designed a normalized relational database with multiple interconnected tables for efficient library data management.',
    features: [
      'Relational database design.',
      'SQL joins and subqueries.',
      'Aggregate functions.',
      'Database constraints.',
      'Optimized data retrieval.',
    ],
    previewType: 'sql',
    previewCaption: 'Schema Preview Placeholder — Add actual ER diagram or SQL output screenshot',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'flipkart-laptop-scraping',
    title: 'Flipkart Laptop Web Scraping',
    shortLabel: 'Python Web Scraping & ETL',
    category: 'Data Collection & Python',
    technologies: ['Python', 'BeautifulSoup', 'Requests', 'Pandas'],
    description:
      'Developed a web scraper to collect laptop product information from Flipkart and structured the extracted information for analysis.',
    features: [
      'Product name extraction.',
      'Price and ratings collection.',
      'Product specifications.',
      'Customer review extraction.',
      'Data cleaning and product comparison.',
    ],
    previewType: 'scraping',
    previewCaption: 'Dataset Preview Placeholder — Add actual notebook or CSV output screenshot',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'puducherry-election-eda',
    title: 'Puducherry Election Results EDA – 2026',
    shortLabel: 'Exploratory Data Analysis',
    category: 'Exploratory Data Analysis',
    technologies: ['Python', 'Pandas', 'Matplotlib'],
    description:
      'Performed exploratory data analysis on the 2026 Puducherry Assembly Election dataset to identify voting trends, constituency-wise results, and party performance.',
    features: [
      'Data cleaning and transformation.',
      'Winning margin calculation.',
      'Vote share analysis.',
      'Constituency-wise visualization.',
      'Party-wise seat performance.',
      'Identification of closely contested constituencies.',
    ],
    previewType: 'eda',
    previewCaption: 'EDA Chart Placeholder — Add actual Matplotlib plot screenshot',
    githubUrl: null,
    liveUrl: null,
  },
];

export const EDUCATION_DATA = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology – Information Technology',
    institution: "Vignan's Institute of Engineering for Women, JNTU-GV, Visakhapatnam",
    period: '2021–2025',
    score: 'CGPA: 7.18/10',
    level: 'Undergraduate Degree',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate – MPC',
    institution: 'Sri Chaitanya Junior College',
    period: '2019–2021',
    score: 'CGPA: 6.73/10',
    level: 'Higher Secondary',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate – CBSE',
    institution: 'Vignan Steel City Public School',
    period: '2018–2019',
    score: 'CGPA: 7.48/10',
    level: 'Secondary Education',
  },
];

export const CERTIFICATIONS_DATA = [
  {
    id: 'powerbi-hippo',
    title: 'Business Intelligence with Power BI',
    issuer: 'Hippo Cloud Technology Pvt. Ltd.',
    focusAreas: ['Power BI', 'Data Modeling', 'KPI Dashboards'],
    // Replace null with the verified certificate link or PDF path when ready
    certificateUrl: null,
  },
  {
    id: 'python-innomatics',
    title: 'Python Programming Foundation',
    issuer: 'Innomatics Research Labs',
    focusAreas: ['Python', 'Data Structures', 'Foundational Scripting'],
    // Replace null with the verified certificate link or PDF path when ready
    certificateUrl: null,
  },
];

export const CONTACT_DATA = {
  name: 'Nammi Bhavana',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  email: 'nammibhavana78@gmail.com',
  phone: '+91-8179389183',
  phoneHref: 'tel:+918179389183',
  linkedin: 'https://linkedin.com/in/nammibhavana',
  linkedinLabel: 'linkedin.com/in/nammibhavana',
};
