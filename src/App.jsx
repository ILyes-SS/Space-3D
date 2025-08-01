import { AnimationProvider } from "./AnimationContext";
import Particles from "./components/Particles";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Mission from "./sections/Mission";
function App() {
  return (
    <div className="relative bg-black overflow-x-hidden">
      <AnimationProvider>
        <div
          style={{
            position: "absolute",
            inset: 0,
          }}
        >
          <Particles
            particleColors={["#ffffff", "#ffffff"]}
            particleCount={600}
            particleSpread={20}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover={true}
            alphaParticles={false}
            disableRotation={false}
          />
        </div>
        <Hero />
        <Mission />
        <Contact />
      </AnimationProvider>
    </div>
  );
}

export default App;
