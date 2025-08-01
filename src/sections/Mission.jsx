import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { useAnimation } from "../AnimationContext";
import CircularGallery from "../components/CircularGallery";
gsap.registerPlugin(Flip, ScrollTrigger);

const items = [
  { image: "/images/astronaut-training.jpg", text: "Asronaut Training" },
  { image: "/images/astronaut.jpg", text: "Moon Landing" },
  { image: "/images/rocket-launch.jpg", text: "First Mission" },
  { image: "/images/rocket-launch2.jpg", text: "Latest Mission" },
  { image: "/images/telescope.jpg", text: "Behind the Scenes" },
];
const Mission = () => {
  const flipCtxRef = useRef(null);
  const { spaceShipActions, animationGroup } = useAnimation();

  useEffect(() => {
    const createTimeline = () => {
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
            start: "clamp(top 10%)",
            endTrigger: ".fourth",
            end: "clamp(center 70%)",
            scrub: 0.1,
          },
        });

        tl.add(
          Flip.fit(".box", secondState, {
            ...flipConfig,
            onStart: () => {
              if (animationGroup) {
                gsap.to(animationGroup.rotation, {
                  x: 3.1,
                  delay: 1,
                  duration: 1,
                });
                gsap.to(animationGroup.scale, {
                  y: 0.4,
                  x: 0.5,
                  z: 0.5,
                  duration: 1.5,
                  yoyo: true,
                  repeat: 1,
                });
                gsap.to(animationGroup.position, {
                  y: 3.1,
                  delay: 0.4,
                  duration: 3,
                });
              }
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
            onComplete: () => {
              gsap.to("#heading1", {
                opacity: 1,
                y: 0,
              });

              gsap.to("#paragraph1", {
                opacity: 1,
                y: 0,
              });
            },
            onReverseComplete: () => {
              if (spaceShipActions && spaceShipActions["Scene"]) {
                spaceShipActions["Scene"].time = 4;
              }
            },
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
              onComplete: () => {
                gsap.to("#heading2", {
                  opacity: 1,
                  x: 0,
                });

                gsap.to("#paragraph2", {
                  opacity: 1,
                  x: 0,
                });
              },
              onReverseComplete: () => {
                if (spaceShipActions && spaceShipActions["Scene"]) {
                  spaceShipActions["Scene"].time = 26;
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
              onComplete: () => {
                gsap.to("#heading3", {
                  opacity: 1,
                  y: 0,
                });

                gsap.to("#earth", {
                  opacity: 1,
                  y: 50,
                  delay: 0.5,
                });
              },
              onReverseComplete: () => {
                if (spaceShipActions && spaceShipActions["Scene"]) {
                  spaceShipActions["Scene"].time = 41.5;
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
  }, [spaceShipActions, animationGroup]);
  return (
    <section className="h-fit w-full">
      <div className="bg-black max-[600px]:flex-col-reverse max-[600px]:text-center h-[100dvh] section py-2 px-3 flex items-center justify-center gap-8">
        <div className="container relative max-[600px]:bottom-15  second "></div>
        <div className="text-gray-300 max-[600px]:-mb-40 ">
          <h1
            id="heading1"
            className="heading z-2 relative translate-y-4 opacity-0 text-2xl md:text-3xl xl:text-4xl"
          >
            Commercial Spaceflight
          </h1>
          <p
            id="paragraph1"
            className="paragraph z-2 relative -translate-y-4 opacity-0 mt-5 md:text-lg xl:text-xl"
          >
            Suborbital and orbital experiences for researchers <br /> explorers,
            and private citizens.
          </p>
        </div>
      </div>
      <div className="bg-black min-h-[600px] max-[600px]:flex-col-reverse max-[600px]:text-center  h-[100dvh] section py-2 px-3 flex flex-row-reverse items-center justify-center gap-8">
        <div className="container third  relative max-[600px]:bottom-25 "></div>
        <div className="text-gray-300 max-[600px]:-mb-60 px-3 h-full  flex flex-col justify-center items-center">
          <h1
            id="heading2"
            className="heading z-2 relative max-w-[90%] opacity-0 translate-x-4 text-2xl md:text-3xl xl:text-4xl"
          >
            Path to the Stars: <br /> Groundwork & Flight
          </h1>
          <div
            id="paragraph2"
            className="paragraph z-2 relative max-[600px]:w-full  w-6/7 rounded-2xl backdrop-blur-sm bg-white/10 border border-white/20  opacity-0 -translate-x-4 mt-5 md:text-lg xl:text-xl"
            style={{ position: "relative", height: "40%" }}
          >
            <CircularGallery
              items={items}
              bend={1}
              textColor="#ffffff"
              borderRadius={0.05}
              scrollEase={0.02}
            />
          </div>
        </div>
      </div>
      <div className="bg-black h-screen  px-3 overflow-hidden flex py-10 pb-30 flex-col relative  items-center justify-center gap-8">
        <div className="text-gray-300">
          <h1
            id="heading3"
            className="heading text-center opacity-0 translate-y-4 text-2xl md:text-3xl xl:text-4xl"
          >
            Satellite Launch Services
          </h1>
        </div>
        <div className="container min-h-[590px] relative max-[600px]:bottom-25 fourth -mb-50"></div>
        <img
          id="earth"
          className="absolute w-[1100px] max-w-[110%]  translate-y-1/2 opacity-0 bottom-0"
          src="/images/earth.png"
          alt="earth"
        />
      </div>
    </section>
  );
};

export default Mission;
