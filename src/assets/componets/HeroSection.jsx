import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function HeroSection() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      gsap.to(".visual", {
        x: 500,
        scale: 1.2,
        rotate: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=1000",
          scrub: 1,
          pin: true,
        },
      });
      gsap.to(".letter", {
        y: -100,
        opacity: 0.5,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=1000",
          scrub: 1,
        },
      });
      tl.from(".letter", {
        y: 50,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(
          ".stat",
          {
            y: 20,
            opacity: 0,
            stagger: 0.2,
            duration: 0.6,
          },
          "-=0.3",
        )
        .from(
          ".visual",
          {
            scale: 0.8,
            opacity: 0,
            duration: 1,
          },
          "-=0.4",
        );
    });

    return () => ctx.revert(); // VERY IMPORTANT
  }, []);

  const head = "SCROLL    ANIMATION";

  return (
    <section
      className="hero h-screen flex flex-col justify-center items-center 
    overflow-hidden bg-black text-white"
    >
      <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-normal md:tracking-widest flex flex-wrap justify-center gap-1 md:gap-2">
        {head.split("").map((letter, index) => (
          <span key={index} className="letter">
            {letter}
          </span>
        ))}
      </h1>

      <div className="flex gap-10 mt-8 text-center">
        <div className="stat">
          <p className="text-2xl font-semibold">4+</p>
          <p className="text-sm text-gray-400">Projects</p>
        </div>
        <div className="stat">
          <p className="text-2xl font-semibold">5K</p>
          <p className="text-sm text-gray-400">Views</p>
        </div>
        <div className="stat">
          <p className="text-2xl font-semibold">99%</p>
          <p className="text-sm text-gray-400">Creativity</p>
        </div>
      </div>

      <div className="mt-10">
        <img
          src="https://i.postimg.cc/xT6W0DY1/image.jpg"
          alt="visual"
          className="visual w-[400px] object-cover rounded-xl opacity-100"
        />
      </div>
    </section>
  );
}

export default HeroSection;
