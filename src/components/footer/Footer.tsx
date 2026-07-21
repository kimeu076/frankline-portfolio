import { portfolio } from "@/data/portfolio";

import FooterLinks from "./FooterLinks";
import SocialLinks from "./SocialLinks";
import BackToTop from "./BackToTop";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-3 gap-16">

          <div>

            <h2 className="text-3xl font-bold">

              Frankline Kimeu Mutwa

            </h2>

            <p className="mt-6 text-slate-400 leading-8">

              {portfolio.footer.description}

            </p>

          </div>

          <FooterLinks
            links={portfolio.footer.quickLinks}
          />

          <SocialLinks />

        </div>

        <div className="border-t border-slate-800 mt-20 py-8 flex justify-between items-center">

          <p className="text-slate-500">

            {portfolio.footer.copyright}

          </p>

          <span className="text-slate-500">

            Built with Next.js & Tailwind CSS

          </span>

        </div>

      </div>

      <BackToTop />

    </footer>
  );
}