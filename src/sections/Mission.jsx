import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { useAnimation } from "../AnimationContext";
gsap.registerPlugin(Flip, ScrollTrigger);

const Mission = () => {
  const flipCtxRef = useRef(null);
  const { spaceShipActions } = useAnimation();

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
        const fourthState = Flip.getState(".fourth");

        const flipConfig = {
          ease: "none",
          duration: 1,
        };

        // Create timeline with ScrollTrigger
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".container.initial",
            start: "clamp(top top)",
            endTrigger: ".fourth",
            end: "clamp(center center)",
            scrub: 2,
            markers: true,
          },
        });

        tl.add(
          Flip.fit(".box", secondState, {
            ...flipConfig,
            onStart: () => {
              if (spaceShipActions && spaceShipActions["Scene"]) {
                spaceShipActions["Scene"].time = 5.0;
                spaceShipActions["Scene"].paused = false;
                spaceShipActions["Scene"].play();
                setTimeout(() => {
                  spaceShipActions["Scene"].paused = true;
                }, 3000);
                console.log("inside callbacks", spaceShipActions["Scene"]);
              }
            },
            onComplete: () => {},
            duration: 2,
          })
        )
          .add(
            Flip.fit(".box", thirdState, {
              ...flipConfig,
              onStart: () => {
                if (spaceShipActions && spaceShipActions["Scene"]) {
                  spaceShipActions["Scene"].time = 27.0;
                  spaceShipActions["Scene"].paused = false;
                  setTimeout(() => {
                    spaceShipActions["Scene"].paused = true;
                  }, 4500);
                }
              },
              duration: 2,
            }),
            "+=0.5"
          )
          .add(
            Flip.fit(".box", fourthState, {
              ...flipConfig,
              onStart: () => {
                if (spaceShipActions && spaceShipActions["Scene"]) {
                  spaceShipActions["Scene"].time = 42.5;
                  spaceShipActions["Scene"].paused = false;
                  spaceShipActions["Scene"].play();
                  setTimeout(() => {
                    spaceShipActions["Scene"].paused = true;
                  }, 7000);
                }
              },
              duration: 2,
            }),
            "+=0.5"
          );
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
  }, [spaceShipActions]);
  return (
    <section className=" h-[150dvh]">
      <div className="container second "></div>
      <div className="container third "></div>
      <div className="container fourth "></div>
    </section>
  );
};

export default Mission;
