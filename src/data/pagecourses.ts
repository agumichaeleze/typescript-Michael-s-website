import type { Pagecourse } from "@/types/pagecourse"
import cyber from "@/assets/cyber-security.webp"
import data from "@/assets/Data-science.webp"
import software from "@/assets/software-engineering.webp"
import computer from "@/assets/computer-scince.webp"
import web from "@/assets/web-development.webp"
import microsoft from "@/assets/microsoft-office.webp"
import corel from "@/assets/corel-draw.webp"
import adobe from "@/assets/adobe-photoshop.webp"
import repairs from "@/assets/computer-repairs.webp"



export const courses: Pagecourse[] = [
    {
    title: "Cyber Security",
    image: cyber,
    description:
      "In today's digital age, cyber security is a critical concern for individuals, businesses, and governments alike. Our Cyber Security course equips students with the knowledge and skills needed to protect networks, systems, and data from cyber threats.",
    objectives: [
      "Understand the fundamentals of cyber security, including threat analysis and risk management.",
      "Learn about various types of cyber attacks, including malware, phishing, and ransomware.",
      "Develop skills in implementing security measures, such as firewalls, encryption, and access control.",
    ],
    outline: [
      "Introduction to Cyber Security.",
      "Threat Analysis and Risk Management.",
      "Cyber Attack Methods and Techniques.",
      "Incident Response and Disaster Recovery Planning.",
      "Security Measures and Countermeasures.",
    ],
    opportunities: [
      "Cyber Security Specialist.",
      "Information Security Analyst.",
      "Penetration Tester.",
      "Chief Information Security Officer (CISO).",
    ],
  },
  {
    title: "Data Science",
    image: data,
    description:
      "Data Science combines statistics, computer science, and domain-specific knowledge to extract insights from data. Our course teaches students how to collect, analyze, and interpret complex data sets.",
    objectives: [
      "Understand the fundamentals of data science, including data mining, machine learning, and data visualization.",
      "Learn about data science tools such as Python, R, and SQL.",
      "Develop skills in data wrangling, analysis, and interpretation.",
    ],
    outline: [
      "Introduction to Data Science.",
      "Data Mining and Machine Learning.",
      "Data Visualization and Communication.",
      "Data Wrangling and Preprocessing.",
      "Data Analysis and Interpretation.",
    ],
    opportunities: [
      "Data Scientist.",
      "Data Analyst.",
      "Business Intelligence Developer.",
      "Quantitative Analyst.",
    ],
  },
  {
    title: "Software Engineering",
    image: software,
    description:
      "Software engineering applies engineering principles to software design, development, testing, and maintenance. Students learn to design, build, and maintain high-quality software systems.",
    objectives: [
      "Understand fundamentals including design patterns, testing, and maintainable code.",
      "Learn software methodologies such as Agile and Waterfall.",
      "Develop programming skills in Java, Python, and C++.",
    ],
    outline: [
      "Introduction to Software Engineering.",
      "Software Design Patterns and Principles.",
      "Software Testing and Validation.",
      "Software Development Methodologies.",
      "Software Maintenance and Evolution.",
    ],
    opportunities: [
      "Software Engineer.",
      "Software Developer.",
      "Quality Assurance Engineer.",
      "Technical Lead.",
    ],
  },
  {
    title: "Computer Science",
    image: computer,
    description:
      "Computer Science focuses on the theory, design, and implementation of computer systems and algorithms. Our course provides strong foundations for understanding computing principles.",
    objectives: [
      "Understand algorithms, data structures, and computer architecture.",
      "Learn programming languages including Python, Java, and C++.",
      "Develop analytical and problem-solving skills.",
    ],
    outline: [
      "Introduction to Computer Science.",
      "Algorithms and Data Structures.",
      "Computer Architecture and Organization.",
      "Software Development Methodologies.",
      "Programming Languages and Paradigms.",
    ],
    opportunities: [
      "Computer Science Researcher.",
      "Software Engineer.",
      "Data Scientist.",
      "AI or Machine Learning Engineer.",
    ],
  },
  {
    title: "Web Development",
    image: web,
    description:
      "Our Web Development course teaches how to design, build, and maintain websites using modern tools and frameworks like HTML, CSS, JavaScript, and React.",
    objectives: [
      "Understand fundamentals like HTML, CSS, and JavaScript.",
      "Learn frameworks such as React, Angular, and Vue.js.",
      "Develop responsive, user-friendly web applications.",
    ],
    outline: [
      "Introduction to Web Development.",
      "HTML & CSS: Building Blocks of the Web.",
      "JavaScript for Interactivity.",
      "Web Frameworks and Libraries.",
    ],
    opportunities: [
      "Web Developer.",
      "Front-end Developer.",
      "Back-end Developer.",
      "Full-stack Developer.",
    ],
  },
  {
    title: "Microsoft Office",
    image: microsoft,
    description:
      "Learn how to effectively use Microsoft Office tools like Word, Excel, PowerPoint, and Outlook to improve productivity in any workplace.",
    objectives: [
      "Master Word, Excel, PowerPoint, and Outlook basics.",
      "Learn key features and functions of each application.",
      "Develop skills for creating professional documents and presentations.",
    ],
    outline: [
      "Introduction to Microsoft Office.",
      "Word: Creating and Editing Documents.",
      "Excel: Spreadsheets and Data Analysis.",
      "PowerPoint: Presentation Design.",
      "Outlook: Email and Calendar Management.",
    ],
    opportunities: [
      "Administrative Assistant.",
      "Office Manager.",
      "Executive Secretary.",
      "Data Entry Clerk.",
    ],
  },
  {
    title: "Adobe Photoshop",
    image: adobe,
    description:
      "Learn digital imaging, photo editing, and graphic design using Adobe Photoshop. Master tools for creative visual communication.",
    objectives: [
      "Understand Photoshop tools, features, and functions.",
      "Learn editing, retouching, and digital art creation.",
      "Master color correction and compositing techniques.",
    ],
    outline: [
      "Introduction to Adobe Photoshop.",
      "Editing and Enhancing Digital Images.",
      "Graphic Design and Digital Art.",
      "Advanced Photoshop Techniques.",
    ],
    opportunities: [
      "Photo Editor.",
      "Graphic Designer.",
      "Digital Artist.",
      "Visual Effects Specialist.",
    ],
  },
  {
    title: "Corel Draw",
    image: corel,
    description:
      "Master Corel Draw for vector illustration, logo design, and professional digital artwork.",
    objectives: [
      "Understand Corel Draw tools and features.",
      "Learn to create logos and vector graphics.",
      "Apply design principles like color, typography, and layout.",
    ],
    outline: [
      "Introduction to Corel Draw.",
      "Vector Graphics Creation.",
      "Logo Design and Branding.",
      "Digital Art and Illustration.",
    ],
    opportunities: [
      "Graphic Designer.",
      "Logo Designer.",
      "Branding Specialist.",
      "Illustrator.",
    ],
  },
  {
    title: "Computer Repairs",
    image: repairs,
    description:
      "Learn to diagnose, repair, and maintain computers and laptops. Gain hands-on experience with hardware and software troubleshooting.",
    objectives: [
      "Understand computer hardware and networking.",
      "Learn to troubleshoot and repair issues.",
      "Develop skills in maintenance, virus removal, and backups.",
    ],
    outline: [
      "Introduction to Computer Repairs.",
      "Hardware Components and Functions.",
      "Operating Systems and Software.",
      "Networking and Troubleshooting.",
    ],
    opportunities: [
      "Computer Technician.",
      "PC Repair Specialist.",
      "Network Administrator.",
      "IT Support Specialist.",
    ],
  },
]