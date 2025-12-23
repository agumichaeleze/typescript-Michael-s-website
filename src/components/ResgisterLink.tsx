import { Link } from "react-router-dom";

function RegisterLink (){
    {/* Call To Action */}
    return(
       <div className="container py-20 bg-[hsl(var(--color-primary))] rounded-md my-20 text-center">
            <h3 className="text-4xl leading-relaxed max-w-2xl mx-auto text-gray-50">
            Take the first step towards a brighter future. Join our community of
            learners and achievers today!
            </h3>
            <Link to="/admission" className=" inline-block mt-4 bg-gray-50 py-2 px-5 text-[#dd183b] rounded-md cursor-pointer hover:bg-gray-200">
            Apply Now
            </Link>
       </div>
    );
}
export default RegisterLink




 
