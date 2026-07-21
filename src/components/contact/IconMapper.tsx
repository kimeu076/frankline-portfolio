import {
  Mail,
  Phone,
  MapPin,

} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
interface Props {
  icon: string;
}

export default function IconMapper({ icon }: Props) {
  switch (icon) {
    case "email":
      return <Mail size={28} />;

    case "phone":
      return <Phone size={28} />;

    case "location":
      return <MapPin size={28} />;

    case "github":
      return <FaGithub size={28} />;

    case "linkedin":
      return <FaLinkedin size={28} />;

    default:
      return <Mail size={28} />;
  }
}