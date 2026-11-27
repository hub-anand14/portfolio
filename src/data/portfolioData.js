/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * All personal info, social links, resume, skills, projects, and journey.
 */

export const portfolioData = {
  personal: {
    name: 'Anand Yadav',
    firstName: 'Anand',
    lastName: 'Yadav',
    roleLine: 'Software Developer & AI/ML Engineer',
    heroStatement: 'I build full-stack systems and AI tools.',
    heroDescription:
      'Exploring the intersection of software engineering, artificial intelligence, and creative technology.',
    location: 'Sonipat, India',
    institution: 'Mirai School of Technology',
    degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
    duration: '2025 – 2029',
    phone: '+91-9472260086',
    profileImageUrl: '/anand-portrait.jpg',
    resumeUrl: '/Anand_Yadav_Resume.pdf',
    resumeFileName: 'Anand_Yadav_Resume.pdf',
  },

  links: {
    github: 'https://github.com/hub-anand14',
    githubHandle: 'github.com/hub-anand14',
    linkedin: 'https://www.linkedin.com/in/dev-anand14',
    linkedinHandle: 'linkedin.com/in/dev-anand14',
    leetcode: 'https://leetcode.com/u/anand000111/',
    leetcodeHandle: 'leetcode.com/u/anand000111',
    email: 'anandyadavanshi074@gmail.com',
  },

  contactForm: {
    provider: 'mailto-fallback', // 'formspree' | 'web3forms' | 'mailto-fallback'
    endpoint: '',
    web3formsAccessKey: '',
  },

  about: {
    paragraphs: [
      'I am Anand Yadav, a B.Tech Computer Science and Engineering student specializing in AI & ML at Mirai School of Technology (2025 – 2029).',
      'I enjoy building full-stack applications, exploring artificial intelligence and RAG architectures, solving DSA problems (300+ solved on LeetCode, active on Codeforces and CodeChef), and contributing to open-source projects.',
    ],
    portraitStats: [
      { value: '300+', label: 'LeetCode' },
      { value: '900+', label: 'Codeforces' },
      { value: '1000+', label: 'CodeChef' },
    ],
    experienceAndJourney: [
      {
        index: '01',
        title: 'Team Leader – Product Review Management System',
        period: '2026',
        org: 'Academic Team Project',
        location: 'Sonipat, India',
        detail:
          'Led the development team, managed GitHub repositories, branches, and pull requests, and coordinated frontend & backend integration.',
      },
      {
        index: '02',
        title: 'Top 1,500 – The Big Code 2026',
        period: '2026',
        org: 'National Coding Challenge',
        location: 'India',
        detail:
          'Ranked among the Top 1,500 students in The Big Code 2026 for algorithmic problem solving and software engineering skills.',
      },
      {
        index: '03',
        title: 'B.Tech CSE (AI & ML)',
        period: '2025 – 2029',
        org: 'Mirai School of Technology',
        location: 'Sonipat, India',
        detail:
          'Pursuing core computer science (OOP, DBMS, OS, Computer Networks, HLD/LLD) alongside applied AI & machine learning.',
      },
      {
        index: '04',
        title: 'Target: Google Summer of Code 2027',
        period: '2027 Goal',
        org: 'Open Source Journey',
        location: 'Global Remote',
        detail:
          'Studying open-source codebases, analyzing issues, and shipping clean pull requests toward GSoC 2027.',
      },
    ],
    currentFocus: [
      'Software Engineering',
      'Full Stack Development',
      'AI & Machine Learning',
      'Retrieval-Augmented Generation',
      'Open Source Contributions',
      'Google Summer of Code 2027',
    ],
  },

  skills: [
    {
      index: '01',
      category: 'Programming',
      tagline: 'C++, Python & JS',
      items: ['C++', 'Python', 'JavaScript'],
    },
    {
      index: '02',
      category: 'Frontend',
      tagline: 'Responsive Interfaces',
      items: ['HTML5', 'CSS3', 'React.js', 'Vite', 'EJS'],
    },
    {
      index: '03',
      category: 'Backend',
      tagline: 'APIs & Architecture',
      items: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      index: '04',
      category: 'Database',
      tagline: 'NoSQL & Vector Stores',
      items: ['MongoDB', 'MongoDB Atlas', 'ChromaDB'],
    },
    {
      index: '05',
      category: 'AI / ML',
      tagline: 'Grounded LLM Systems',
      items: ['LangChain', 'RAG', 'Hugging Face', 'Vector Databases'],
    },
    {
      index: '06',
      category: 'Core CS & Tools',
      tagline: 'Design & Workflow',
      items: ['OOP', 'DBMS', 'OS', 'Networks', 'HLD / LLD', 'Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Render', 'Antigravity'],
    },
  ],

  projects: [
    {
      id: 'product-review',
      index: '01',
      archetype: 'review-prism',
      title: 'Product Review Management System',
      metric: 'Full Stack • Team Lead',
      description:
        'Full-stack web application for managing products and user reviews with RESTful Express/MongoDB APIs, team PR workflows, and deployment on Vercel and Render.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      liveUrl: 'https://product-review-management-system.onrender.com/',
      githubUrl: 'https://github.com/hub-anand14',
    },
    {
      id: 'gym-membership',
      index: '02',
      archetype: 'gym-torus',
      title: 'Gym Membership Management System',
      metric: 'Full Stack • Auth & Plans',
      description:
        'Web-based gym management platform for handling memberships, authenticated member portals, and structured workout plans.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      liveUrl: 'https://gym-management-nu-topaz.vercel.app/login',
      githubUrl: 'https://github.com/hub-anand14',
    },
    {
      id: 'gas-turbine-rag',
      index: '03',
      archetype: 'turbine-core',
      title: 'Gas Turbine Maintenance Assistant',
      metric: 'AI / RAG • Source Grounded',
      description:
        'AI-powered Retrieval-Augmented Generation application answering technical queries from gas turbine manuals with source document references and fallback handling.',
      technologies: ['Python', 'LangChain', 'ChromaDB', 'RAG'],
      liveUrl: '',
      githubUrl: 'https://github.com/hub-anand14',
    },
    {
      id: 'library-dashboard',
      index: '04',
      archetype: 'library-cube',
      title: 'Library Book Dashboard',
      metric: 'Frontend • Vite + React',
      description:
        'Responsive dashboard for organizing, filtering, and displaying library book collections with fast client-side navigation.',
      technologies: ['React.js', 'Vite', 'JavaScript'],
      liveUrl: '',
      githubUrl: 'https://github.com/hub-anand14',
    },
  ],

  openSource: {
    description:
      'Learning by reading production codebases, reproducing issues, refining documentation, and shipping thoughtful pull requests.',
    pillars: [
      {
        index: '01',
        title: 'GitHub Contributions',
        detail: 'Clean commit histories, feature branches, and reproducible setups.',
      },
      {
        index: '02',
        title: 'Open-Source Projects',
        detail: 'Studying architecture patterns across full-stack tools and AI/RAG libraries.',
      },
      {
        index: '03',
        title: 'Pull Requests',
        detail: 'Writing focused, review-ready PRs aligned with repository standards.',
      },
      {
        index: '04',
        title: 'Issue Analysis',
        detail: 'Tracing edge cases and proposing minimal, well-tested solutions.',
      },
      {
        index: '05',
        title: 'Community Collaboration',
        detail: 'Participating thoughtfully in discussions, code reviews, and GSoC 2027 prep.',
      },
    ],
  },

  journey: [
    {
      year: '2025',
      title: 'Started my journey in Computer Science and Programming.',
      detail:
        'Joined Mirai School of Technology (B.Tech CSE – AI & ML) and built foundations in C++, Python, JavaScript, and DSA.',
    },
    {
      year: '2026',
      title: 'Building full-stack applications, exploring AI/ML, and contributing to open source.',
      detail:
        'Ranked Top 1,500 in The Big Code 2026, led Product Review Management System, built RAG systems with LangChain & ChromaDB, and reached 300+ LeetCode, 900+ Codeforces, and 1000+ CodeChef.',
    },
    {
      year: '2027',
      title: 'Target: Google Summer of Code 2027.',
      detail:
        'Advancing system design and open-source engineering to contribute meaningfully to GSoC 2027.',
    },
  ],
};
