import { Download, FolderOpen, Mail, Briefcase } from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="flex flex-wrap gap-4 mt-10">

      <a
        href="/resume/Frankline-Kimeu-Mutwa-CV.pdf"
        className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-xl flex items-center gap-2"
      >
        <Download size={18} />
        Download CV
      </a>

      <a
        href="#projects"
        className="border border-blue-600 text-blue-600 hover:bg-blue-50 transition px-6 py-3 rounded-xl flex items-center gap-2"
      >
        <FolderOpen size={18} />
        View Projects
      </a>

      <a
        href="#contact"
        className="bg-slate-900 hover:bg-slate-800 transition text-white px-6 py-3 rounded-xl flex items-center gap-2"
      >
        <Mail size={18} />
        Contact
      </a>

      <a
        href="#services"
        className="border px-6 py-3 rounded-xl hover:bg-slate-100 transition flex items-center gap-2"
      >
        <Briefcase size={18} />
        Hire Me
      </a>

    </div>
  );
}