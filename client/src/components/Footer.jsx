import { Link } from "react-router-dom";
import { assets } from "../assets/assets.js";

const companyLinks = [
  { label: "Home", to: "/" },
  { label: "Dashboard", to: "/ai" },
  { label: "AI tools", to: "/ai" },
  { label: "Community", to: "/ai/community" },
];

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden bg-white px-6 pt-10 text-sm text-slate-500 md:px-16 lg:px-24 xl:px-32">
      <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" aria-label="Quick.ai home">
            <img className="w-40" src={assets.logo} alt="Quick.ai" />
          </Link>
          <p className="mt-6 max-w-md text-sm/7">
            Experience the power of AI with Quick.ai. Transform your content
            creation with our suite of AI tools. Write articles, generate
            images, and enhance your workflow.
          </p>
        </div>

        <div className="flex flex-col lg:items-center lg:justify-center">
          <nav aria-label="Company">
            <h2 className="mb-5 font-semibold text-slate-800">Company</h2>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link className="transition hover:text-primary" to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div>
          <h2 className="mb-5 font-semibold text-slate-800">
            Subscribe to our newsletter
          </h2>
          <div className="max-w-md space-y-6 text-sm">
            <p>
              The latest news, articles, and resources, sent to your inbox
              weekly.
            </p>
            <div className="flex items-center">
              <input
                aria-label="Email address"
                className="h-11 w-full min-w-0 rounded-l-md border border-slate-300 px-3 outline-none focus:border-primary"
                type="email"
                placeholder="Enter your email"
              />
              <button
                className="h-11 shrink-0 cursor-pointer rounded-r-md px-4 text-white transition hover:opacity-90"
                style={{ backgroundColor: "#1d5eff" }}
                type="button"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-200 py-4 text-center text-sm">
        <p class="pt-4 text-center text-xs md:text-sm pb-5">Copyright 2027 © QuickAi. All Right Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
