import { Canvas } from "@react-three/fiber";
import { Experience } from "./components/Experience";
import { Interface } from "./components/Interface";
import { Sun } from "./components/Sun";

function App() {
  return (
    <>
      <Interface />
      <Canvas
        gl={{
          antialias: true,
        }}
        shadows
        camera={{ position: [5, 6, 5] }}
      >
        <Experience />

        <Sun />
      </Canvas>
    </>
  );
}

export default App;
