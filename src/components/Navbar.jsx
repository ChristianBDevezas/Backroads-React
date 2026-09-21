import logo from '/images/logo.svg';
import { navLinks } from '../data/data-website';
import { socialLinks } from '../data/data-website';
import { useState } from 'react';

const Navbar = () => {
    const [showClassToggle, setShowClassToggle] = useState("");

    function navMenuButtonCkick() {
        setShowClassToggle((previous) => {
            // return previous === "show" ? "" : "show";
            if(previous === "show") {
                return "";
            }
            else {
                return "show";
            }
        });
    }

  return (
    <header className="header">
              <div className="header__logo">
                  <img src={logo} alt="Logo Image" />
              </div>
    
              <nav className={`header__navigation ${showClassToggle}`}>
                  <ul>
                    {navLinks.map((item) => {
                        return(
                            <li key={item.id}>
                                <a href={item.href}>{item.text}</a>
                            </li>
                        );
                    })}
                  </ul>
              </nav>
    
              <div className="header__social-links">
                  {socialLinks.map((link) => {
                    return(
                        <a href={link.href} target="_blank" rel="noreferrer">
                            <i className={link.icon}></i>
                        </a>
                    );
                })} 
              </div>
    
              <button className={`header__btn ${showClassToggle}`} onClick={navMenuButtonCkick}>
                  <div className="line line-1"></div>
                  <div className="line line-2"></div>
                  <div className="line line-3"></div>
              </button>
          </header>
  )
}

export default Navbar;