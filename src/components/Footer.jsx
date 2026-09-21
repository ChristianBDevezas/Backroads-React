import { navLinks } from "../data/data-website";
import { socialLinks } from "../data/data-website";

function Footer() {
  return (
    <footer className="footer">
        <nav className="footer__nav">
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

        <div className="footer__social-links">
            {socialLinks.map((link) => {
                const {id, href, icon} = link;

                return (
                    <a href={href} key={id} target="_blank" rel="noreferrer">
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

        <p className="footer__para">
            Copyright © Backroads Travel Company 2026
        </p>
    </footer>
  )
}

export default Footer;