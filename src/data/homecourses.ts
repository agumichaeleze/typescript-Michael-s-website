import type { Homecourse } from "@/types/homecourse"
import cyber from "@/assets/cyber-security.webp"
import data from "@/assets/Data-science.webp"
import software from "@/assets/software-engineering.webp"
import computer from "@/assets/computer-scince.webp"
import web from "@/assets/web-development.webp"
import microsoft from "@/assets/microsoft-office.webp"
import corel from "@/assets/corel-draw.webp"
import adobe from "@/assets/adobe-photoshop.webp"
import repairs from "@/assets/computer-repairs.webp"

export const HomeCourses: Homecourse[] = [
    {
      name: "Cyber Security",
      image: cyber,
      advice:
        "Learn the latest techniques and tools to protect networks, systems, and data from cyber threats.",
    },
    {
      name: "Data Science",
      image: data,
      advice:
        "Discover the art of extracting insights from data and making informed decisions.",
    },
    {
      name: "Software Engineering",
      image: software,
      advice:
        "Develop the skills to design, develop, and maintain software applications.",
    },
    {
      name: "Computer Science",
      image: computer,
      advice:
        "Explore the fundamentals of computer science, including programming, algorithms, and data structures.",
    },
    {
      name: "Web Development",
      image: web,
      advice:
        "Build dynamic websites using HTML, CSS, JavaScript, and other web development tools.",
    },
    {
      name: "Microsoft Office",
      image: microsoft,
      advice:
        "Master the essentials of Microsoft Office, including Word, Excel, PowerPoint, and Outlook.",
    },
    {
      name: "Corel Draw",
      image: corel,
      advice: "Learn the basics of graphic design using Corel Draw.",
    },
    {
      name: "Adobe Photoshop",
      image: adobe,
      advice:
        "Discover the art of image editing and manipulation using Adobe Photoshop.",
    },
    {
      name: "Computer Repairs",
      image: repairs,
      advice:
        "Learn how to fix laptops, desktops, and other computer device hardware.",
    },
  ];

