import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import one from "../assets/image/one.png";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const starsRef = useRef([]);

  const [showSkeleton, setShowSkeleton] = useState(true);

  /* ---------------- REMOVE SKELETON ---------------- */
  useEffect(() => {
    const t = setTimeout(() => setShowSkeleton(false), 200);
    return () => clearTimeout(t);
  }, []);

  /* ---------------- GSAP ---------------- */
  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 100%", 
          once: true,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        titleRef.current,
        { autoAlpha: 0, y: 80 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" },
      )
        .fromTo(
          ".title-line",
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left",
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.4",
        )
        .fromTo(
          contentRef.current,
          { autoAlpha: 0, y: 80 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.3",
        )
        .fromTo(
          ".skill-item",
          { autoAlpha: 0, x: -30 },
          {
            autoAlpha: 1,
            x: 0,
            stagger: 0.1,
            duration: 0.5,
            ease: "back.out(1.5)",
          },
          "-=0.4",
        );

      /* FLOAT IMAGE */
      gsap.to(imageRef.current, {
        y: -18,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      /* PARALLAX */
      gsap.to(imageRef.current, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      /* STARS */
      starsRef.current.forEach((star) => {
        gsap.to(star, {
          x: "+=20",
          y: "+=30",
          duration: 2 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      /* SHINE */
      gsap.to(".skill-shine", {
        xPercent: 130,
        duration: 0.5,
        repeat: -1,
        repeatDelay: 2,
        ease: "power2.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addStar = (el) => {
    if (el && !starsRef.current.includes(el)) {
      starsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen w-full bg-gradient-to-b from-black to-purple-500 relative overflow-hidden"
    >
      {/* STARS */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            ref={addStar}
            className="absolute rounded-full bg-white/40"
            style={{
              width: 10 + i * 3,
              height: 10 + i * 3,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        {showSkeleton && <AboutSkeleton />}

        <div className={showSkeleton ? "hidden" : "block"}>
          <div className="text-center mb-16">
            <h1
              ref={titleRef}
              className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-purple-400"
            >
              About Me
            </h1>
            <div className="title-line w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mt-6 rounded-full" />
          </div>

          <div
            ref={contentRef}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
          >
            <div className="space-y-6 text-gray-100 text-lg">
              <p className="text-2xl md:text-4xl font-medium text-white font-serif italic">
                I’m a{" "}
                <span className="font-bold text-pink-400 font-serif" >
                  Full Stack Developer
                </span>{" "}
                crafting smooth, animated, scalable web experiences.
              </p>
              <p className=" text-base sm:text-lg md:text-xl text-gray-300 max-w-4xl font-serif italic" >
               
                crafting fast and fluid
                web experiences with React, Next.js, Node.js, and MongoDB. I
                specialize in performance-first animations using GSAP, building
                interfaces that feel smooth, intentional, and alive.
              </p>
              <p className=" text-base sm:text-lg md:text-xl text-gray-200 max-w-4xl font-serif italic">
              
                I focus on clean architecture, scalability, and precision,
                creating products that are as strong behind the scenes as they
                are engaging on the surface.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4" style={{ fontFamily: "'Press Start 2P', monospace" }}>
                {["Web", "UI / UX", "Mobile", "Cloud"].map((skill) => (
                  <div
                    key={skill}
                    className="skill-item relative overflow-hidden p-3 bg-white/10 rounded-lg"
                  >
                    <div className="skill-shine absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full" />
                    <span className="relative z-10">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <img
                ref={imageRef}
                src={one}
                alt="Profile"
                className="w-80 h-80 object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutSkeleton = () => (
  <div className="animate-pulse space-y-10">
    <div className="h-10 w-64 bg-white/20 mx-auto rounded" />
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div className="space-y-4">
        <div className="h-4 bg-white/20 rounded w-3/4" />
        <div className="h-4 bg-white/20 rounded w-full" />
      </div>
      <div className="h-80 w-80 bg-white/20 rounded-3xl mx-auto" />
    </div>
  </div>
);

export default About;
