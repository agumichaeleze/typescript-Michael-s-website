import type { SpecializedTraining } from "@/types/training";

import individualMicrosoft from "@/assets/individual-microsoft.webp";
import microsoftOffice from "@/assets/microsoft-office.webp";
import corporateInstallation from "@/assets/corporate-installation.webp";
import associateBusiness from "@/assets/associate-business.webp";
import associateInternational from "@/assets/associate-international.webp";
import associateMarketing from "@/assets/associate-marketing.webp";
import associateNutrition from "@/assets/associate-nutrition.webp";
import associatePublic from "@/assets/associate-public.webp";
import associateSales from "@/assets/associate-sales.webp";
import associateAccounting from "@/assets/associate.webp";

export const trainings: SpecializedTraining[] = [
  // =====================
  // Associate Degree Program
  // =====================

  {
    id: 1,
    image: associateAccounting,
    category: "Associate Degree Program",
    discipline: "Associate Degree in Accounting",
    description:
      "Our Associate Degree in Accounting program provides students with a comprehensive understanding of accounting principles, practices, and regulations.",
    duration: "2 Years",
    applicationFees: "N25,000 or $70",
    programObjectives: [
      "Understand business principles and concepts.",
      "Develop management and leadership skills.",
      "Analyze market trends and develop marketing strategies.",
      "Apply financial management principles.",
      "Develop skills in entrepreneurship and small business management.",
    ],
    careerOpportunities: [
      "Accountant",
      "Financial Analyst",
      "Auditing Manager",
      "Tax Consultant",
      "Financial Manager",
    ],
  },

  {
    id: 2,
    image: associateBusiness,
    category: "Associate Degree Program",
    discipline: "Associate Degree in Business Administration",
    description:
      "Our Associate Degree in Business Administration program equips students with the knowledge and skills needed to succeed in business.",
    duration: "2 Years",
    applicationFees: "N25,000 or $70",
    programObjectives: [
      "Understand business principles and concepts.",
      "Develop management and leadership skills.",
      "Analyze market trends and develop marketing strategies.",
      "Apply financial management principles.",
      "Develop skills in entrepreneurship and small business management.",
    ],
    careerOpportunities: [
      "Business Manager",
      "Management Consultant",
      "Marketing Manager",
      "Financial Manager",
      "Entrepreneur",
    ],
  },

  {
    id: 3,
    image: associatePublic,
    category: "Associate Degree Program",
    discipline: "Associate Degree in Public Administration",
    description:
      "Our Associate Degree in Public Administration program provides students with an understanding of public administration principles and practices.",
    duration: "2 Years",
    applicationFees: "N25,000 or $70",
    programObjectives: [
      "Understand public administration concepts and principles.",
      "Analyze public policy and administrative law.",
      "Develop skills in public administration and management.",
      "Apply ethical principles in public administration.",
      "Understand the role of public administration in society.",
    ],
    careerOpportunities: [
      "Public Administrator",
      "Policy Analyst",
      "Government Officer",
      "Non-Profit Professional",
      "Public Manager",
    ],
  },

  {
    id: 4,
    image: associateInternational,
    category: "Associate Degree Program",
    discipline: "Associate Degree in International Relations/Diplomacy",
    description:
      "This program provides students with an understanding of international relations, diplomacy, and global issues.",
    duration: "2 Years",
    applicationFees: "N25,000 or $70",
    programObjectives: [
      "Understand international relations concepts and principles.",
      "Analyze global issues and international law.",
      "Develop skills in diplomacy and negotiation.",
      "Apply cultural competence in international relations.",
      "Understand the role of international organizations in global governance.",
    ],
    careerOpportunities: [
      "Diplomat",
      "International Relations Specialist",
      "Global Affairs Analyst",
      "Cultural Attaché",
      "International Organization Professional",
    ],
  },

  {
    id: 5,
    image: associateMarketing,
    category: "Associate Degree Program",
    discipline: "Associate Degree in Marketing",
    description:
      "Provides students with a solid foundation in marketing principles, consumer behavior, and advertising.",
    duration: "2 Years",
    applicationFees: "N25,000 or $70",
    programObjectives: [
      "Understand marketing concepts and principles.",
      "Develop marketing strategies and plans.",
      "Analyze market trends and consumer behaviour.",
      "Apply digital marketing techniques.",
      "Understand the role of marketing in business.",
    ],
    careerOpportunities: [
      "Marketing Manager",
      "Brand Manager",
      "Market Research Analyst",
      "Digital Marketing Specialist",
      "Marketing Consultant",
    ],
  },

  // =====================
  // Diploma Programs
  // =====================

  {
    id: 6,
    image: associateAccounting,
    category: "Diploma Program",
    discipline: "Diploma in Accounting",
    description:
      "Our Diploma in Accounting program provides students with foundational accounting knowledge.",
    duration: "1 Year",
    applicationFees: "N15,000 or $50",
    programObjectives: [
      "Understand accounting concepts and principles.",
      "Prepare financial statements and reports.",
      "Analyze financial data and make informed decisions.",
      "Apply accounting standards and regulations.",
    ],
    careerOpportunities: [
      "Accounting Clerk",
      "Bookkeeper",
      "Financial Assistant",
      "Auditing Assistant",
    ],
  },

  {
    id: 7,
    image: associateBusiness,
    category: "Diploma Program",
    discipline: "Diploma in Business Administration",
    description:
      "Our Diploma in Business Administration equips students with essential business skills.",
    duration: "1 Year",
    applicationFees: "N15,000 or $50",
    programObjectives: [
      "Understand business principles and concepts.",
      "Develop management and leadership skills.",
      "Analyze market trends and develop marketing strategies.",
      "Apply financial management principles.",
    ],
    careerOpportunities: [
      "Administrative Assistant",
      "Business Development Assistant",
      "Management Trainee",
      "Entrepreneur",
    ],
  },

  {
    id: 8,
    image: associatePublic,
    category: "Diploma Program",
    discipline: "Diploma in Public Administration",
    description:
      "This program provides understanding of public administration principles, policies, and practices.",
    duration: "1 Year",
    applicationFees: "N15,000 or $50",
    programObjectives: [
      "Understand public administration concepts and principles.",
      "Analyze public policy and administrative law.",
      "Develop skills in public administration and management.",
      "Apply ethical principles in public administration.",
    ],
    careerOpportunities: [
      "Public Administrator",
      "Policy Analyst",
      "Government Officer",
      "Non-Profit Professional",
    ],
  },

  {
    id: 9,
    image: associateInternational,
    category: "Diploma Program",
    discipline: "Diploma in International Relations/Diplomacy",
    description:
      "Focuses on global issues, international law, diplomacy, and political structures.",
    duration: "1 Year",
    applicationFees: "N15,000 or $50",
    programObjectives: [
      "Understand international relations concepts and principles.",
      "Analyze global issues and international law.",
      "Develop skills in diplomacy and negotiation.",
      "Apply cultural competence in international relations.",
    ],
    careerOpportunities: [
      "Diplomat",
      "International Relations Specialist",
      "Global Affairs Analyst",
      "Cultural Attaché",
    ],
  },

  {
    id: 10,
    image: associateSales,
    category: "Diploma Program",
    discipline: "Diploma in Salesmanship",
    description:
      "Equips students with practical sales, customer service, and negotiation skills.",
    duration: "1 Year",
    applicationFees: "N15,000 or $50",
    programObjectives: [
      "Understand marketing concepts and principles.",
      "Develop marketing strategies and plans.",
      "Analyze market trends and consumer behaviour.",
      "Apply digital marketing techniques.",
    ],
    careerOpportunities: [
      "Sales Representative",
      "Marketing Assistant",
      "Customer Relations Officer",
      "Digital Sales Specialist",
    ],
  },

  {
    id: 11,
    image: associateNutrition,
    category: "Diploma Program",
    discipline: "Diploma in Nutrition and Dietetics",
    description:
      "Covers nutrition science, diet therapy, and health management.",
    duration: "1 Year",
    applicationFees: "N15,000 or $50",
    programObjectives: [
      "Understand nutrition and dietetics concepts and principles.",
      "Develop skills in meal planning and diet therapy.",
      "Analyze nutritional needs and health trends.",
      "Apply nutrition and dietetics principles in practice.",
    ],
    careerOpportunities: [
      "Registered Dietitian",
      "Nutritionist",
      "Food Service Manager",
      "Health Educator",
    ],
  },

  // =====================
  // Corporate IT Solutions
  // =====================

  {
    id: 12,
    image: microsoftOffice,
    category: "Corporate IT Solutions",
    discipline: "Corporate Microsoft Office Training",
    description:
      "Help your team master essential productivity tools for better performance.",
    cost: "N250,000 or $500",
    topic: "Microsoft Office Suite (Word, Excel, PowerPoint, Outlook)",
    benefits: [
      "Improved productivity and efficiency.",
      "Enhanced collaboration and communication.",
      "Increased confidence in using Microsoft Office.",
      "Customized training plans for your team's needs.",
    ],
  },

  {
    id: 13,
    image: individualMicrosoft,
    category: "Corporate IT Solutions",
    discipline: "Individual Microsoft Office Training",
    description:
      "Take your Microsoft Office skills to the next level with personalized training.",
    cost: "N180,000 or $120",
    topic: "Microsoft Office Suite (Word, Excel, PowerPoint, Outlook)",
    benefits: [
      "Improved productivity and efficiency.",
      "Enhanced skills and knowledge.",
      "Increased confidence using Microsoft Office.",
      "Customized training based on your learning pace.",
    ],
  },

  {
    id: 14,
    image: corporateInstallation,
    category: "Corporate IT Solutions",
    discipline: "Corporate Installations and Maintenance",
    description:
      "Keep your IT infrastructure running smoothly with our installation and maintenance services.",
    cost: "N750,000 or $500",
    benefits: [
      "Improved IT system performance.",
      "Reduced downtime and increased productivity.",
      "Enhanced security and data protection.",
      "Access to expert IT support.",
    ],
    servicesIncluded: [
      "Installation of hardware and software.",
      "Maintenance and repair of IT infrastructure.",
      "Troubleshooting and technical support.",
      "IT consulting and advisory services.",
    ],
  },
];
