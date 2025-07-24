import { OrbitControls, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import ViewerLoader from "./ViewerLoader";
import { SpaceShip } from "../models/SpaceShip";

const SpaceShipViewer = () => {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
      className="h-full w-full box border-2 border-green-400 border-dashed "
    >
      <OrbitControls
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
        enableZoom={false}
        enablePan={false}
        autoRotate={true}
        autoRotateSpeed={3}
      />
      <hemisphereLight intensity={0.25} groundColor="gray" />
      <spotLight
        position={[-0, 3.2, 1]}
        angle={0.9}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />

      <Suspense fallback={<ViewerLoader />}>
        <SpaceShip />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default SpaceShipViewer;
