interface Props {
  links: string[];
}

export default function FooterLinks({
  links,
}: Props) {
  return (
    <div>

      <h3 className="font-semibold text-xl mb-6">
        Quick Links
      </h3>

      <ul className="space-y-3">

        {links.map((link) => (

          <li key={link}>

            <a
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-slate-400 hover:text-blue-400 transition"
            >
              {link}
            </a>

          </li>

        ))}

      </ul>

    </div>
  );
}