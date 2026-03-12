import { Canvas } from "@react-three/fiber";
import { Button, Experience } from "@/components";
import { KeyboardControls, Loader } from "@react-three/drei";
import { keyboard } from "./constants";
import React from "react";

const App = () => {
  const [respawn, setRespawn] = React.useState(1);
  return (
    <>
      <Button onClick={() => setRespawn((prev) => prev + 1)}>Reset</Button>
      <Loader />
      <KeyboardControls map={keyboard.runtime}>
        <Canvas shadows camera={{ position: [3, 3, 3], fov: 30 }}>
          <color attach="background" args={["#ececec"]} />
          <Experience key={respawn} />
        </Canvas>
      </KeyboardControls>
    </>
  );
};

export default App;
