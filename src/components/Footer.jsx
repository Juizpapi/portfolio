import "../css/footer.css";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa6";
import fiverr from "../assets/icons/fiverr.svg";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>Michael Adeyemi</h2>

          <p>
            Full Stack Developer building modern,
            responsive and user-friendly web applications.
          </p>
        </div>





        <div className="footer-social">

          <h3>Follow Me</h3>

          <div className="social-icons">

            <a href="https://github.com/Juizpapi" target="_blank">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/michael-adeyemi-248484301?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank">
              <FaLinkedin />
            </a>

            <a href="https://x.com/juzpapi" target="_blank">
              <FaTwitter />
            </a>

            <a href="https://www.instagram.com/juizpapi" target="_blank">
              <FaInstagram />
            </a>

            <a
  href="https://www.fiverr.com/juizpapi"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Fiverr"
>
  <img src={fiverr} alt="Fiverr" />
</a>

          </div>

        </div>


      </div>


      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Michael Adeyemi.
          All rights reserved.
        </p>

      </div>


    </footer>
  );
}

export default Footer;