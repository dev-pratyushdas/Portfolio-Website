import "./styles/Work.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  const projects = [
    {
      name: "goofy-pratyush",
      category: "Personal Project",
      stack: ["Python"],
    },
    {
      name: "Plexora",
      category: "EdTech Initiative",
      stack: ["JavaScript", "HTML", "CSS"],
    },
    {
      name: "WeebStore",
      category: "E-commerce Concept",
      stack: ["Social Media Marketing", "Sales", "E-store Management"],
    },
  ];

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
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <div className="tech-wall">
                  {project.stack.map((item) => (
                    <span key={`${project.name}-${item}`} className="tech-badge">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="tech-panel" aria-label={`${project.name} tech stack`}>
                <div className="tech-panel-core" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
