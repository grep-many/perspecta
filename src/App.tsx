import { Canvas } from "@react-three/fiber";
import { Experience } from "@/components";
import { KeyboardControls } from "@react-three/drei";
import { keyboard } from "./constants";

const App = () => (
  <KeyboardControls map={keyboard.runtime}>
    <Canvas shadows camera={{ position: [3, 3, 3], fov: 30 }}>
      <color attach="background" args={["#ececec"]} />
      <Experience />
    </Canvas>
  </KeyboardControls>
);

export default App;
