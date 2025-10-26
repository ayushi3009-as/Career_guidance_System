const careers = [
  {
    id: 1,
    title: "Software Developer",
    category: "Technology",
    description: "Develops, tests, and maintains software applications across various platforms and industries.",
    skills: ["Programming", "Problem-solving", "Teamwork", "Git"],
    salary: "₹5 LPA – ₹20 LPA",
    education: "B.Tech/B.Sc in Computer Science or IT",
    roadmap: [
      "Complete a Bachelor's degree in Computer Science or IT",
      "Learn programming languages like Python, Java, or JavaScript",
      "Build projects like websites or apps to apply your skills",
      "Do internships to gain real-world experience",
      "Create a portfolio and apply for software jobs",
      "Keep learning through platforms like LeetCode or Coursera"
    ],
    colleges: [
      "IIT Bombay",
      "IIIT Hyderabad",
      "NIT Trichy",
      "VIT Vellore"
    ]
  },
  {
    id: 2,
    title: "Graphic Designer",
    category: "Design",
    description: "Creates visual concepts using software to communicate ideas that inspire and inform consumers.",
    skills: ["Creativity", "Adobe Illustrator", "Color Theory", "Typography"],
    salary: "₹3 LPA – ₹10 LPA",
    education: "Bachelor's in Graphic Design / Visual Arts",
    roadmap: [
      "Pursue a degree or diploma in Graphic Design or Visual Arts",
      "Learn tools like Adobe Illustrator, Photoshop, and Figma",
      "Study color theory, layout, and typography",
      "Create sample designs and build a digital portfolio",
      "Do freelance or internship projects to gain experience",
      "Apply for junior designer roles or start freelancing"
    ],
    colleges: [
      "NID Ahmedabad",
      "Pearl Academy",
      "MIT Institute of Design",
      "Symbiosis Institute of Design"
    ]
  },
  {
    id: 3,
    title: "Civil Engineer",
    category: "Engineering",
    description: "Plans, designs, and oversees construction and maintenance of building structures and infrastructure.",
    skills: ["AutoCAD", "Structural Analysis", "Project Planning", "Mathematics"],
    salary: "₹4 LPA – ₹12 LPA",
    education: "B.Tech in Civil Engineering",
    roadmap: [
      "Earn a B.Tech in Civil Engineering",
      "Master tools like AutoCAD and SAP2000",
      "Learn structural and material analysis",
      "Do internships with construction companies",
      "Get licensed and certified if required",
      "Apply for roles in construction firms or government projects"
    ],
    colleges: [
      "IIT Roorkee",
      "BITS Pilani",
      "NIT Surathkal",
      "DTU Delhi"
    ]
  },
  {
    id: 4,
    title: "Digital Marketer",
    category: "Marketing",
    description: "Uses digital channels like social media, SEO, email, and content marketing to promote brands.",
    skills: ["SEO", "Content Strategy", "Analytics", "Social Media Marketing"],
    salary: "₹3.5 LPA – ₹15 LPA",
    education: "BBA/MBA in Marketing or Digital Marketing Certification",
    roadmap: [
      "Get a degree or certification in Marketing or Digital Marketing",
      "Learn tools like Google Ads, SEO, Canva, and Mailchimp",
      "Start a blog or Instagram page to experiment",
      "Build a resume with analytics and engagement stats",
      "Intern or freelance for small brands or agencies",
      "Apply for full-time roles in digital marketing"
    ],
    colleges: [
      "IIM Bangalore",
      "NMIMS Mumbai",
      "Christ University",
      "Symbiosis Institute of Business Management"
    ]
  },
  {
    id: 5,
    title: "Psychologist",
    category: "Humanities",
    description: "Studies human behavior and mental processes to help individuals cope with challenges.",
    skills: ["Empathy", "Communication", "Research", "Counseling"],
    salary: "₹4 LPA – ₹10 LPA",
    education: "BA/MA in Psychology or Clinical Psychology",
    roadmap: [
      "Earn a Bachelor's and then a Master's in Psychology",
      "Specialize in clinical, counseling, or child psychology",
      "Gain experience via internships and supervised sessions",
      "Get certified/licensed depending on your region",
      "Start practicing under a clinic, hospital, or privately",
      "Continue research or higher studies if desired"
    ],
    colleges: [
      "Delhi University",
      "Amity University",
      "TISS Mumbai",
      "Banaras Hindu University"
    ]
  },
  {
    id: 6,
    title: "Mechanical Engineer",
    category: "Engineering",
    description: "Designs, develops, and tests mechanical devices including tools, engines, and machines.",
    skills: ["CAD", "Thermodynamics", "Problem Solving", "Team Collaboration"],
    salary: "₹4 LPA – ₹12 LPA",
    education: "B.Tech in Mechanical Engineering",
    roadmap: [
      "Get a B.Tech in Mechanical Engineering",
      "Learn tools like SolidWorks, AutoCAD, and Ansys",
      "Study thermodynamics, fluid mechanics, and materials",
      "Intern at automotive or manufacturing firms",
      "Work on real projects to build hands-on experience",
      "Apply for roles in design, production, or R&D"
    ],
    colleges: [
      "IIT Kanpur",
      "BITS Pilani",
      "COEP Pune",
      "NIT Warangal"
    ]
  },
  {
    id: 7,
    title: "UI/UX Designer",
    category: "Design",
    description: "Designs user interfaces and ensures optimal user experience across websites and applications.",
    skills: ["Wireframing", "User Research", "Figma", "Prototyping"],
    salary: "₹4 LPA – ₹16 LPA",
    education: "Bachelor's in Design, HCI or UX/UI Certifications",
    roadmap: [
      "Learn the basics of design thinking and user psychology",
      "Study UX research, wireframing, and UI tools like Figma",
      "Build mobile/web mockups as personal projects",
      "Create a design portfolio with case studies",
      "Intern under UX/UI teams in startups or design agencies",
      "Apply for junior designer roles and grow experience"
    ],
    colleges: [
      "IDC IIT Bombay",
      "Srishti Institute of Art, Bangalore",
      "MIT ID Pune",
      "NID Gandhinagar"
    ]
  },
  {
    id: 8,
    title: "Data Scientist",
    category: "Technology",
    description: "Analyzes large datasets to discover trends and insights using statistical and machine learning tools.",
    skills: ["Python", "Machine Learning", "Statistics", "Data Visualization"],
    salary: "₹8 LPA – ₹25 LPA",
    education: "B.Tech/M.Sc in Data Science, Statistics or CS",
    roadmap: [
      "Pursue a degree in Data Science, CS, or Statistics",
      "Learn Python, R, SQL, and data handling libraries",
      "Understand ML models, regression, clustering, etc.",
      "Do Kaggle competitions or build ML projects",
      "Intern with data analytics or AI startups",
      "Apply for Data Analyst or Data Scientist roles"
    ],
    colleges: [
      "IIT Madras",
      "ISI Kolkata",
      "IIIT Bangalore",
      "BITS Hyderabad"
    ]
  },
  {
    id: 9,
    title: "Chartered Accountant",
    category: "Finance",
    description: "Handles financial audits, tax planning, and compliance for organizations and individuals.",
    skills: ["Accounting", "Taxation", "Attention to Detail", "Excel"],
    salary: "₹6 LPA – ₹25 LPA",
    education: "CA Certification (ICAI)",
    roadmap: [
      "Register with ICAI and complete CA Foundation course",
      "Clear CA Intermediate and Articleship training",
      "Prepare and pass CA Final exams",
      "Gain experience in tax, audit, and finance firms",
      "Register as a practicing CA or join corporates",
      "Stay updated with latest tax laws and finance tools"
    ],
    colleges: [
      "ICAI (all branches)",
      "SRCC Delhi",
      "Christ University",
      "Loyola College, Chennai"
    ]
  },
  {
    id: 10,
    title: "Content Writer",
    category: "Communication",
    description: "Creates engaging content for blogs, websites, social media, and marketing campaigns.",
    skills: ["Writing", "Grammar", "SEO", "Research"],
    salary: "₹2.5 LPA – ₹8 LPA",
    education: "Bachelor's in English, Journalism, or Mass Communication",
    roadmap: [
      "Study literature, journalism, or communication",
      "Practice writing daily: blogs, articles, stories",
      "Learn SEO, WordPress, and editing basics",
      "Start a blog or publish on Medium to showcase work",
      "Freelance for small brands or agencies",
      "Apply for content writing or editorial roles"
    ],
    colleges: [
      "Xavier's Mumbai",
      "Delhi University",
      "Jamia Millia Islamia",
      "Jadavpur University"
    ]
  }
];

export default careers;
