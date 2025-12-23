import { courses } from "@/data/pagecourses";
import CourseSection from "@/components/CourseSection";
import RegisterLink from "@/components/ResgisterLink";


function Courses () {
    return (
        <section>
                {/* Page Header */}
            <h1 className="bg-[hsl(var(--color-primary))] text-gray-50 py-11 md:py-22 font-bold text-4xl md:text-7xl text-center">
                Courses
            </h1>

                {/* Intro Section */}
            <div className="max-w-6xl mx-auto py-15 px-5">
                <h2 className="text-left text-2xl md:text-5xl font-semibold mb-10">
                We are Committed to Excellence
                </h2>

                <div className="flex flex-col md:flex-row gap-10 justify-between">
                <p>
                    At Michael School, we provide exceptional education fostering
                    academic excellence, creativity, and critical thinking. Our
                    inclusive environment helps students reach their full potential.
                </p>
                <p>
                    Excellence is a continuous process of improvement and innovation. We
                    constantly refine our curriculum and empower students to succeed in
                    an ever-changing world.
                </p>
                </div>
            </div>

            {/* Courses Section */}
            <div className="">
                <div className="container ">
                {courses.map((course, i) => (
                    <CourseSection key={i} course={course} />
                ))}
                </div>
            </div>

            <RegisterLink />
        </section>
    );
}

export default Courses

