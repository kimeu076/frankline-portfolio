import {

  Mail,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolio } from "@/data/portfolio";

export default function SocialLinks() {
  return (
    <div>

      <h3 className="font-semibold text-xl mb-6">
        Connect
      </h3>

      <div className="flex gap-4">

        <a
          href={portfolio.contact.github}
          target="_blank"
        >
          <FaGithub />
        </a>

        <a
          href={portfolio.contact.linkedin}
          target="_blank"
        >
          <FaLinkedin />
        </a>

        <a
          href={`mailto:${portfolio.contact.email}`}
        >
          <Mail />
        </a>

      </div>

    </div>
  );
}