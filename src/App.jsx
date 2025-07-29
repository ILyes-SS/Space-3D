import { AnimationProvider } from "./AnimationContext";
import Particles from "./components/Particles";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Mission from "./sections/Mission";
function App() {
  return (
    <>
      <AnimationProvider>
        <div style={{ width: "100%", height: "200dvh", position: "absolute" }}>
          <Particles
            particleColors={["#ffffff", "#ffffff"]}
            particleCount={200}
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
    </>
  );
}

export default App;
