import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          AVASTHI<span>_SYSTEMS</span>
        </div>
        <div className="nav-links">
          <button onClick={() => scrollTo('about')}>// About</button>
          <button onClick={() => scrollTo('stack')}>// Stack</button>
          <button onClick={() => scrollTo('experience')}>// Experience</button>
          <button onClick={() => scrollTo('projects')}>// Projects</button>
          <button onClick={() => scrollTo('contact')} className="tech-btn">Initialize_Contact()</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
