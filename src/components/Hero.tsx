import bgImage from "../assets/schbackground.jpg";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div
      className="h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="max-w-6xl mx-auto px-4">
            <h1 className=" text-4xl md:text-6xl font-bold mb-4 pt-20 text-white text-center">
            Michael School of <br />Computing, Aba
            </h1>
            <p className=" text-lg md:text-xl leading-relaxed  text-white text-center mt-5 md:mt-10">
            Whether you’re looking to launch a new career, enhance your existing skills, 
            or <br /> explore the world of computing, we invite you to apply for our professional <br />
            diploma in computing.
            </p>
            <div className="flex flex-col items-center">
              <Link to="/admission" className=" inline-block px-6 py-3 rounded-md bg-[hsl(var(--color-bg-muted))] text-[hsl(var(--color-text-muted))]  hover:opacity-90 text-sm md:text-lg cursor-pointer mt-6 font-bold transition ">
              Apply Now
            </Link>
            </div>
      </div>
    </div>
  );
}

export default Hero;
