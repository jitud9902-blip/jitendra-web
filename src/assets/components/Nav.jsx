
import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from "react-router-dom";

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-sky-600 border-b-2 border-gray-400">

      {/* Top Navbar */}
      <div className="flex justify-between items-center px-5 h-12">

        {/* Logo */}
        <div className="text-lg font-bold text-white">
          My Portfolio
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-white">
          <Link to="/">Home</Link>
          <Link to="/edu">Education</Link>
          <Link to="/skill">Skills</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/resume">Resume</Link>
        </div>

        {/* Hamburger (Mobile Only) */}
        <div
          className="md:hidden text-2xl text-white cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <GiHamburgerMenu />
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="flex flex-col items-center gap-4 pb-4 text-white md:hidden">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/edu" onClick={() => setOpen(false)}>Education</Link>
          <Link to="/skill" onClick={() => setOpen(false)}>Skills</Link>
          <Link to="/projects" onClick={() => setOpen(false)}>Projects</Link>
          <Link to="/resume" onClick={() => setOpen(false)}>Resume</Link>
        </div>
      )}

    </nav>
  );
}

export default Nav;
