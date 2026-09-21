import logo from '/images/logo.svg';
import { navLinks } from '../data/data-website';
import { socialLinks } from '../data/data-website';

const Navbar = () => {
  return (
    <header className="header">
        <div className="header__logo">
            {/* <img src="./images/logo.svg" alt="Logo Image" /> */}
            <img src={logo} alt="Logo Image" />
        </div>

        <nav className="header__navigation">
            <ul>
                {navLinks.map((link) => {
                    return (
                        <li key={link.id}>
                            <a href={link.href}>{link.text}</a>
                        </li>
                    )
                })}
                
                {/* <li>
                    <a href="#hero">Home</a>
                </li>

                <li>
                    <a href="#about">About</a>
                </li>

                <li>
                    <a href="#services">Services</a>
                </li>

                <li>
                    <a href="#tours">Tours</a>
                </li> */}
            </ul>
        </nav>

        <div className="header__social-links">
            {socialLinks.map((link) => {
                const {id, href, icon} = link;

                return (
                    <a key={id} href={href} target="_blank" rel="noreferrer">
                        <i className={icon}></i>
                    </a>
                )
            })}

            {/* <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
                <i className="fab fa-facebook"></i>
            </a>

            <a href="https://www.squarespace.com" target="_blank" rel="noreferrer">
                <i className="fab fa-squarespace"></i>
            </a>

            <a href="https://www.twitter.com" target="_blank" rel="noreferrer">
                <i className="fab fa-twitter"></i>
            </a> */}
        </div>

        <button className="header__btn">
            {/* <!-- .line.line-$*3 --> */}
             <div className="line line-1"></div>
             <div className="line line-2"></div>
             <div className="line line-3"></div>
        </button>
      </header>
  )
}

export default Navbar;