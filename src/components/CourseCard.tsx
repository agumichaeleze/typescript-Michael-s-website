import type { Homecourse } from "@/types/homecourse";

interface CourseCardProps {
    course: Homecourse
}


function CourseCard ({course}: CourseCardProps) {
    return(
        <div className="rounded-lg shadow-md overflow-hidden  transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <img src={course.image} alt="course-image" />
            
            <div className="p-4">
                <h2 className="text-xl font-bold mb-2">{course.name}</h2>
            <p className="text-sm leading-relaxed">{course.advice}</p>
            </div>
        </div>
    );
}

export default CourseCard