import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="anshsolanki.1315@gmail.com" data-cursor="disable">
                anshsolanki.1315@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+91 7828025087" data-cursor="disable">
                +91 78280-25087
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/AnshSolanki01"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/ansh-solanki-4492a1260/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
             </a> 
              Linkedin <MdArrowOutward />
            
            <a
              href="https://www.instagram.com/anshsolanki_001?igsh=MWV0ZDZxOWh5cWYyNw%3D%3D"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Frontend & Python Developer <br /> by <span>Ansh Solanki</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
