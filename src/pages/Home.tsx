import Hero from "@/components/Hero";
import { HomeCourses } from "@/data/homecourses";
import CourseCard from "@/components/CourseCard";
import { NewsletterForm } from "@/components/NweslettterForm";
import nutrition from "@/assets/nutrition.webp"
import StatsSection from "@/components/StateSection";



function Home () {


return (
    <section >
        <Hero />
        <div className="container section-padding ">
            <h2 className="font-bold text-xl md:text-4xl text-left leading-relaxed">
                Empowering the next <br /> generation of tech leaders
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-3">
                <p className="text-xs md:text-base">
                    We ensure you receive society-oriented IT solutions training,
                    business, corporate & governance courses required to excel in our
                    evolving world of ICT.
                </p>
                <p className="text-xs md:text-base">
                    We create a supportive, inclusive, and collaborative community of
                    learners that fosters creativity, innovation, and critical thinking
                    toward a better and safer society.
                </p>
            </div>

             {/* Intro Section */}
            <section className="p-5 my-20">
                <h2 className="font-bold text-xl md:text-4xl text-left leading-relaxed">
                    Empowering the next <br /> generation of tech leaders
                </h2>
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-3">
                <p className="text-xs md:text-base">
                    We ensure you receive society-oriented IT solutions training,
                    business, corporate & governance courses required to excel in our
                    evolving world of ICT.
                </p>
                <p className="text-xs md:text-base">
                    We create a supportive, inclusive, and collaborative community of
                    learners that fosters creativity, innovation, and critical thinking
                    toward a better and safer society.
                </p>
                </div>
            </section>
 
             {/* Courses Section */}
            <section className="p-5 my-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-10">
                <h2 className="font-bold text-2xl md:text-6xl leading-tight">
                    Our <span className="text-[#dd183b]">Courses</span>
                </h2>
                <p className="text-xs md:text-base leading-relaxed">
                    At Michael School of Computing, we offer a comprehensive and
                    well-structured curriculum designed to equip students with the
                    knowledge, skills, and expertise needed to succeed in the
                    ever-evolving tech industry.
                </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {HomeCourses.map((course, index) => (
                    <CourseCard key={index} course={course} />    
                    ))}
                </div>
            </section>
        </div>



        {/* Quote Section */}
            <section className="section-padding text-center px-4 bg-accent transition-colors duration-500">
            <blockquote className="md:text-4xl font-semibold italic text-base max-w-5xl mx-auto leading-relaxed">
                “Empowerment through education is the key to unlocking the infinite
                potential of the human mind.”
            </blockquote>

            <div className="mt-4 text-sm text-muted">
                — Michael School of Computing
            </div>
            </section>

            <StatsSection />

            <section className="container py-10">
                <h3 className="text-center font-bold text-xl md:text-4xl mb-3">
                    Nurturing Young Minds
                    </h3>
                    <p className="mx-auto max-w-2xl text-xs md:text-base mb-5">
                    At Michael Schools, we provide a solid foundation of cognitive,
                    affective, and psychomotor skills for lifelong learning required for
                    21st-century advancement and sustainability.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-10 my-10">
                    <img
                        src={nutrition}
                        alt="Students learning about nutrition"
                        className="w-full md:w-1/2 object-cover rounded-lg shadow-md"
                    />

                    <div className="text-left md:w-1/2 space-y-6">
                        <p className="text-xs md:text-base leading-relaxed">
                        Our nursery, basic and secondary education programs are designed
                        to enhance and sustain constructive thinking, emotional
                        intelligence, collaboration, and academic excellence.
                        </p>

                        <div>
                        <h4 className="text-xl md:text-2xl font-semibold">
                            Michael Nursery School
                        </h4>
                        <p className="text-xs md:text-base leading-relaxed">
                            Our nursery program provides a nurturing environment that
                            encourages social, emotional, and cognitive development through
                            play-based learning.
                        </p>
                        </div>

                        <div>
                        <h4 className="text-xl md:text-2xl font-semibold">
                            Michael Primary School
                        </h4>
                        <p className="text-xs md:text-base leading-relaxed">
                            Our primary program builds on the nursery foundation, focusing
                            on developing essential skills in literacy, numeracy, and
                            science while fostering a love for learning.
                        </p>
                        </div>

                        <div>
                        <h4 className="text-xl md:text-2xl font-semibold">
                            Michael Secondary School
                        </h4>
                        <p className="text-xs md:text-base leading-relaxed">
                            Our secondary program prepares students for academic and
                            professional success, offering subjects like math, science,
                            English, social studies, and the arts.
                        </p>
                        </div>
                    </div>
                    </div>
            </section>

            <NewsletterForm />

    </section>
);
}
export default Home