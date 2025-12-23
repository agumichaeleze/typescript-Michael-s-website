import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

function SocialLinks() {
  return (
    <div className="pt-8">
      {/* Social links */}
      <h4 className="mb-4 font-semibold text-lg text-center">
        Connect With Me
      </h4>

      <div className="flex space-x-6 justify-center">
        {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
          <a
            key={i}
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-[#dd183b] hover:text-white transition transform hover:scale-110 shadow"
          >
            <Icon size={22} />
          </a>
        ))}
      </div>
    </div>
  );
}

export default SocialLinks;
