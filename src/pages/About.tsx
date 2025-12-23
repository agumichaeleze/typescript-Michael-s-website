import mike from "../assets/mike-pic.jpg"
import StatsSection from "@/components/StateSection";
import MissionCoreValues from "@/components/MissionCoreValues";


function About () {
    return(
        <div>
            <h1 className="bg-[hsl(var(--color-primary))] text-gray-50 py-11 md:py-22 font-bold text-4xl md:text-7xl text-center ">About Us</h1>
            <div className="mx-auto max-w-6xl py-15 px-5 flex flex-col md:flex-row items-start justify-between gap-7">
                <h2 className="w-full md:w-1/2 text-2xl md:text-5xl font-semibold leading-relaxed">Michael School of Computing</h2>
                <div className="w-full md:w-1/2">
                    <p className="text-base md:text-xl">At Michael School of Computing, we’re dedicated to providing high-quality education and training in the field of computing. Our mission is to empower individuals with the skills, knowledge, and expertise needed to succeed in the ever-evolving tech industry.</p>
                    <p className="text-base md:text-xl mt-7">With a focus on hands-on learning, our expert instructors and state-of-the-art facilities ensure that our students receive the best possible learning experience. We strive to create a supportive and inclusive community that fosters creativity, innovation, and growth.</p>
                </div>
            </div>
           <section className="bg-[#ffd1bf] transition-colors duration-500">
                <div className="py-16 container flex flex-col md:flex-row items-center gap-10 text-center md:text-left">
                    {/* Image */}
                    <div className="shrink-0">
                    <img
                        src={mike}
                        alt="Michael - Founder"
                        className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-full shadow-lg border-4 border-[#dd183b]"
                    />
                    </div>

                    {/* Quote */}
                    <div className="flex-1">
                    <blockquote className="text-xl md:text-3xl font-semibold italic leading-relaxed text-black">
                        “Empowerment through education is the key to unlocking the infinite potential of the human mind.”
                    </blockquote>
                    <div className="mt-4 text-sm md:text-base text-gray-700 dark:text-gray-300 font-medium">
                        — <span className="text-[#dd183b]">Michael School of Computing</span>
                    </div>
                    </div>
                </div>
            </section>
            
            <StatsSection />
            
            <hr className="container border-gray-300 mb-10" />

            <MissionCoreValues />
        </div>
    );
}
export default About