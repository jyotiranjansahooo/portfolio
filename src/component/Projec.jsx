import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// import bookImg from "../assets/image/book.jpg";
import booai from "../assets/image/booai.png";
import imagifyImg from "../assets/image/imagify.jpg";

gsap.registerPlugin(ScrollTrigger);

const Projec = () => {
  const sectionRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "BooAI",
      description:
        " Built BooAI, an AI-powered platform that converts books into interactive learning experiences. Users can upload PDF books, ask AI-driven questions, receive intelligent insights, and engage in voice conversations based on book content. Developed using Next.js, React, MongoDB, Clerk Authentication, Vapi AI, and Vercel cloud services.",
      image: booai,
      tech: ["React", "Next.js", "GSAP", "Typescript", "MongoDB", "Vercel"],
      link:"https://booai-ask.vercel.app/",
    },
    {
      id: 2,
      title: "GenAI",
      description:
        "Turn imagination into reality with AI-powered content generation. Built with a clean UI and seamless AI integrations.",
      image: imagifyImg,
      tech: ["React", "Next.js", "Typescript", "Tailwind"],
      link:"https://genai-imagify.vercel.app/",
    },
    {
      id: 3,
      title: "Upcoming Project",
      description:
        "Currently building something exciting. A new project focused on creativity, performance, and innovation.",
      image: null,
      tech: ["Coming Soon"],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".section-title", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

     gsap.utils.toArray(".project-card").forEach((card) => {
  gsap.from(card, {
    y: 30,
    opacity: 0,
    duration: 0.7,
    ease: "power2.out",
    scrollTrigger: {
      trigger: card,
      start: "top bottom",
      once: true,
    },
  });
});
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-b from-violet-600 to-black py-8 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600/20 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="section-title text-center mb-16">
         

          <h2 className="text-5xl md:text-7xl font-bold mt-4 font-serif">My Projects</h2>


          <div className="w-24 h-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-6" />
        </div>

        {/* Projects */}
        <div className="flex flex-col gap-14">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`
                project-card
                grid
                lg:grid-cols-2
                gap-8
                lg:gap-14
                items-center
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                rounded-3xl
                p-6
                lg:p-10
              `}
            >
              {/* Image */}
              <div className={`${index % 2 !== 0 ? "lg:order-2" : ""} group`}>
                {project.image ? (
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="
                        w-full
                        h-[250px]
                        md:h-[350px]
                        lg:h-[420px]
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-105
                      "
                    />
                  </div>
                ) : (
                  <div
                    className="
                      h-[250px]
                      md:h-[350px]
                      lg:h-[420px]
                      rounded-2xl
                      border
                      border-dashed
                      border-purple-500/40
                      bg-gradient-to-br
                      from-purple-500/10
                      to-transparent
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <div className="text-center">
                      <div className="text-6xl mb-4">🚀</div>
                      <h3 className="text-3xl font-bold">Coming Soon</h3>
                    </div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className={`${index % 2 !== 0 ? "lg:order-1" : ""}`}>
                <span className="text-purple-400 text-sm uppercase tracking-widest">
                  Project {project.id}
                </span>

                <h3 className="text-3xl md:text-5xl font-bold mt-3 mb-5">
                  {project.title}
                </h3>

                <p className="text-zinc-400 leading-relaxed text-lg mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-purple-500/10
                        border
                        border-purple-500/20
                        text-sm
                        text-purple-200
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
      inline-flex
      items-center
      gap-2
      px-6
      py-3
      rounded-xl
      bg-purple-600
      hover:bg-purple-500
      transition-all
      duration-300
      hover:-translate-y-1
      text-white
      font-medium
    "
                  >
                    View Project →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-16">
          <div
            className="
              border
              border-white/10
              rounded-3xl
              bg-white/[0.03]
              backdrop-blur-xl
              p-10
              text-center
            "
          >
            <h3 className="text-3xl font-bold mb-4">
              More Projects Coming Soon
            </h3>

            <p className="text-zinc-400 max-w-2xl mx-auto">
              I'm continuously building and experimenting with new ideas,
              technologies, and experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projec;
