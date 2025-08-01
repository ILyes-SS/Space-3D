import { OrbitControls, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import ViewerLoader from "./ViewerLoader";
import { Robot } from "../models/Robot";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const RobotViewer = () => {
  const light = useRef();

  useGSAP(() => {
    if (light.current) {
      gsap.fromTo(
        light.current.position,
        {
          x: -3,
          repeat: Infinity,
          duration: 1.5,
          yoyo: true,
        },
        {
          x: 1,
          repeat: Infinity,
          duration: 1.5,
          yoyo: true,
        }
      );
    }
    console.log(light.current);
  }, [light.current]);
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
      className="flex-1 max-h-[55%] max-sm:max-w-2/3 max-w-1/2"
    >
      <OrbitControls
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
      />
      <hemisphereLight intensity={1.95} groundColor="gray" />
      <spotLight
        ref={light}
        position={[-3, 2, 1]}
        angle={-10.9}
        penumbra={1}
        intensity={5}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={2} position={[0, 0.2, 0]} />
      <pointLight intensity={5} position={[0, 3.2, 0]} />
      <pointLight intensity={9} position={[0, 10.2, 0]} />

      <Suspense fallback={<ViewerLoader />}>
        <Robot />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default RobotViewer;
