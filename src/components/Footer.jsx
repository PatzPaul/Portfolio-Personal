import { navLinks, workUrl } from "../constants";

const Footer = () => (
  <footer className="border-t border-divider px-6 py-6">
    <div className="max-w-[1180px] mx-auto flex flex-col sm:flex-row gap-3 sm:gap-0 items-center justify-between text-[12.5px] text-neutral-600">
      <span>© {new Date().getFullYear()} Patrick Paul Masanja</span>
      <div className="flex gap-[18px]">
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`} className="hover:text-ink">
            {link.title}
          </a>
        ))}
        <a href={workUrl} className="hover:text-ink font-semibold">
          Work with me
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
