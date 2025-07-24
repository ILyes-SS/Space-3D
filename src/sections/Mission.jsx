import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
gsap.registerPlugin(Flip, ScrollTrigger);

const Mission = () => {
  const flipCtxRef = useRef(null);

  useEffect(() => {
    const createTimeline = () => {
      // Clean up previous context
      if (flipCtxRef.current) {
        flipCtxRef.current.revert();
      }

      // Create new context
      flipCtxRef.current = gsap.context(() => {
        const secondState = Flip.getState(".second");
        const thirdState = Flip.getState(".third");

        const flipConfig = {
          ease: "none",
          duration: 1,
        };

        // Create timeline with ScrollTrigger
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".container.initial",
            start: "clamp(top top)",
            endTrigger: ".third",
            end: "clamp(center center)",
            scrub: 2,
            markers: true,
          },
        });

        tl.add(
          Flip.fit(".box", secondState, {
            ...flipConfig,
            onComplete: () => {},
          })
        ).add(Flip.fit(".box", thirdState, flipConfig), "+=0.5");
        console.log("TIMELINE: ", tl);
      });
    };

    createTimeline();

    const handleResize = () => {
      createTimeline();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (flipCtxRef.current) {
        flipCtxRef.current.revert();
      }
    };
  }, []);
  return (
    <section className=" h-[150dvh]">
      <div className="container second "></div>
      <div className="container third "></div>
    </section>
  );
};

export default Mission;
