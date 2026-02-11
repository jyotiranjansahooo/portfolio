import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


import bookImg from "../assets/image/book.jpg";
import imagifyImg from "../assets/image/imagify.jpg";

const About = () => {
  const main = useRef(null);
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const lineRef = useRef(null);
  const scrollRef = useRef(null);

  const slides = [
    {
      id: 1,
      title: "bookmotion",
      text: "have a break, have a bookmotion:Experience the joy of reading with our captivating bookmotion project, where stories come alive through mesmerizing animations and immersive visuals.",
      image: bookImg,
    },
    {
      id: 2,
      title: "GenAi",
      text: "Make your thoughts into reality with Gen-AI creativity.",
      image: imagifyImg,
    },
    {
      id: 3,
      title: "upcoming project",
      text: "stay tuned for upcoming projects that will push the boundaries of creativity and innovation.",
      alt: "upcoming project image",
    },

  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      /* ===== Title Animation ===== */
      gsap.fromTo(
        titleRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        lineRef.current,
        { width: "0%", opacity: 0 },
        {
          width: "8rem",
          opacity: 1,
          duration: 0.8,
          ease: "power3.inOut",
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      /* ===== Horizontal Scroll ===== */
      const panels = gsap.utils.toArray(".about-panel");

      const horizontalTween = gsap.to(".about-horizontal", {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: scrollRef.current,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          end: () => "+=" + scrollRef.current.offsetWidth,
        },
      });



      ScrollTrigger.refresh();
    }, main);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={main}>
      <section
        ref={sectionRef}
        className="relative py-20 overflow-hidden"
        style={{ backgroundColor: "#8B46CD" }}
      >
        {/* Title */}
        <div className="text-center mb-16">
            <h1
              ref={titleRef}
              className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-purple-400 font-serif italic"
            >
              My Projects
            </h1>
            <div className="title-line w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mt-6 rounded-full" />
          </div>

        {/* Horizontal Scroll Section */}
        <div ref={scrollRef} className="h-screen w-full overflow-hidden">
          <div
            className="about-horizontal flex h-full"
            style={{ width: `${slides.length * 100}%` }}
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="about-panel flex items-center justify-center w-full h-full"
              >
                <div className="w-[85%] md:w-[70%] lg:w-[50%] flex flex-col items-center text-center bg-black/20 backdrop-blur-md rounded-3xl shadow-2xl p-8">

                  <div className="overflow-hidden rounded-2xl mb-8">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="about-image w-full h-auto object-cover rounded-2xl"
                    />
                  </div>

                  <h3 className="text-3xl font-bold text-white mb-4">
                    {slide.title}
                  </h3>

                  <p className="about-text text-white/80 text-lg max-w-lg">
                    {slide.text}
                  </p>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;