import type { Pagecourse } from "@/types/pagecourse";

interface CourseSectionProps {
    course: Pagecourse
}


function CourseSection ({course}: CourseSectionProps ) {
    return (
      <div className="mt-20">
            {/* Top Section: Image + Description */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Left: Course Image */}
              <div className="w-full md:w-1/2">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-64 md:h-80 object-cover rounded-lg shadow-md"
                />
              </div>

              {/* Right: Course Title & Description */}
              <div className="w-full md:w-1/2 py-10">
                <h3 className="mb-5 text-2xl md:text-4xl font-semibold">
                  {course.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed">
                  {course.description}
                </p>
              </div>
            </div>

            {/* Three Columns: Objectives, Outline, Opportunities */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 mb-20">
              {/* Course Objectives */}
              <div>
                <h4 className="text-2xl font-semibold mb-2">Course Objectives</h4>
                {course.objectives.map((obj, i) => (
                  <p key={i} className="text-base my-2">
                    {obj}
                  </p>
                ))}
              </div>

              {/* Career Outline */}
              <div>
                <h4 className="text-2xl font-semibold mb-2">Career Outline</h4>
                {course.outline.map((item, i) => (
                  <p key={i} className="text-base my-2">
                    {item}
                  </p>
                ))}
              </div>

              {/* Career Opportunities */}
              <div>
                <h4 className="text-2xl font-semibold mb-2">Career Opportunities</h4>
                {course.opportunities.map((item, i) => (
                  <p key={i} className="text-base my-2">
                    {item}
                  </p>
                ))}
              </div>
            </div>

            {/* Separator Line */}
            <hr className="text-[#dd183b] max-w-3xl mx-auto" />
      </div>
    );
}

export default CourseSection