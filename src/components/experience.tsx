import { maps, type MapsName } from "@/constants";
import {
  Environment,
  // OrbitControls,
  OrthographicCamera,
} from "@react-three/drei";
import { useControls } from "leva";
import React from "react";
import { CharacterController, Map } from "@/components";
import { Physics } from "@react-three/rapier";
import * as THREE from "three";

const options = Object.keys(maps) as MapsName[];

export const Experience = () => {
  const shadowRef = React.useRef<THREE.OrthographicCamera>(null);

  const { map } = useControls("Map", {
    map: {
      value: options[0],
      options,
    },
  });

  return (
    <>
      {/* <OrbitControls /> */}
      <Environment preset="sunset" />
      <directionalLight
        intensity={0.65}
        castShadow
        position={[-15, 10, 15]}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.00005}
      >
        <OrthographicCamera
          left={-22}
          right={15}
          top={10}
          bottom={-20}
          ref={shadowRef}
          attach={"shadow-camera"}
        />
      </directionalLight>
      <Physics key={map}>
        <Map scale={maps[map].scale} position={maps[map].position} model={maps[map].model} />
        <CharacterController key={map} />
      </Physics>
    </>
  );
};
