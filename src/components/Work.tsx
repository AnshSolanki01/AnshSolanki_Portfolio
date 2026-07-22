import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          
          {/* Project 1 */}
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>01</h3>
                <div>
                  <h4>Ruch Salon </h4>
                  <p>Frontend Developer</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>HTML, CSS ,Javascript, React.js</p>
              <p>
                •	Designed and developed a clean and modern website using HTML, CSS, and JavaScript
                •	Optimized website for speed and user experience
                •	Utilized responsive design to ensure compatibility across all devices
                •This site is for booking appointments for haircut and makeup services.
                •	Deployed on GitHub pages via GitHub Actions
              </p>
            </div>
            <WorkImage image="" alt="" />
          </div>

          {/* Project 2 */}
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>02</h3>
                <div>
                  <h4>Weather Application </h4>
                  <p>Python, Django </p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Python, HTML, CSS, FastAPIs</p>
              <p>
              •	Developed a python application to fetch and display real-world Weather data for user specified cities.
              •	Exposed POST, GET, PATCH and DELETE HTTP methods using FAST APIs
              •	Acquired skills in HTML,CSS ,JavaScript and basic Python Django Development

              </p>
            </div>
            <WorkImage image="" alt="" />
          </div>

          {/* Project 3 */}
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>03</h3>
                <div>
                  <h4>Make Toppers</h4>
                  <p>Online Test Paper</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>PhP, React.js, MySQL, </p>
              <p>
                Make Topper is a well known organization.
                 Which is completely based on a type of education system whose main objective is
                 to promote the trend of higher education and its ideology in today's era.
                 The institution is a reflex for all types of transparency. 
                 Always endeavoring to carry forward the development work and employment 
                 related competitions of institute education will remain
              </p>
            </div>
            <WorkImage image="" alt="" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Work;