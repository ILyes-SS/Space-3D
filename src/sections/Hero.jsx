import gsap from "gsap";
import ShinyText from "../components/ShinyText";
import SpaceBtn from "../components/SpaceBtn";
import SpaceShipViewer from "../components/SpaceShipViewer";
import DrawSVGPlugin from "gsap/DrawSVGPlugin";
import RocketSvg from "../components/RocketSvg";
import { useGSAP } from "@gsap/react";
import MotionPathPlugin from "gsap/MotionPathPlugin";
import { MotionPathHelper } from "gsap/MotionPathHelper";
gsap.registerPlugin(DrawSVGPlugin);
gsap.registerPlugin(MotionPathPlugin);
gsap.registerPlugin(MotionPathHelper);

const Hero = () => {
  useGSAP(() => {
    const tl = gsap.timeline({ delay: 1 });
    tl.fromTo(
      "#path",
      { drawSVG: "50% 50%" },
      { duration: 1.5, drawSVG: "0% 100%" }
    );

    tl.to("#rocket", {
      motionPath: {
        path: "M74.66399,28 C74.66399,28 244.74399,-70.512 485.99499,-55.999 513.22299,-54.361 938.88999,109.647 763.91999,185.575 588.92799,261.489 -1162.00001,239.332 -1162.00001,239.332 ",
        align: "self", //element will follow the svg path from its current position (no jump)
        autoRotate: 90,
      },
      duration: 5,
      ease: "power1.inOut",
    });
    // MotionPathHelper.create("#rocket");
  }, []);

  useGSAP(() => {
    gsap.from(".head", {
      opacity: 0,
      y: 10,
      ease: "power1.inOut",
    });
    gsap.fromTo(
      ".para",
      {
        opacity: 0,
        x: 20,
      },
      {
        opacity: 1,
        x: 0,
        delay: 0.5,
      }
    );
  }, []);

  return (
    <section className="bg-black px-7 h-[100dvh] flex items-center justify-center">
      <div className="max-w-[1100px] h-[75%] w-full flex flex-col min-[600px]:flex-row items-center gap-2">
        <div className="flex relative min-w-[55%]   flex-col gap-5">
          <ShinyText
            text="Pioneering the Next Frontier"
            disabled={false}
            speed={10}
            className="heading head text-3xl md:text-3xl xl:text-4xl"
          />
          <span className="absolute  max-[600px]:translate-y-6 min-[600px]:translate-x-full top-1 right-0">
            <RocketSvg />
          </span>
          <p className="text-gray-300 para -mt-2 paragraph  md:text-lg xl:text-xl">
            We offer flexible satellite launches and pioneering passenger
            flights, bridging Earth and space for innovators and dreamers.
          </p>
          <SpaceBtn />
        </div>

        <div className="h-full container initial min-h-[400px]">
          <SpaceShipViewer />
        </div>
      </div>
    </section>
  );
};

export default Hero;
