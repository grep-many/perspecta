import * as THREE from "three";
import React, { type JSX } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { CharacterGLB } from "@/assets";
import { RigidBody } from "@react-three/rapier";

type Props = Omit<JSX.IntrinsicElements["primitive"], "object"> & {
  model: string;
};

export const Map = ({ model, ...props }: Props) => {
  const groupRef = React.useRef<THREE.Group>(null);

  const { scene, animations } = useGLTF(model);

  const { actions } = useAnimations(animations, groupRef);

  React.useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  React.useEffect(() => {
    if (!actions || animations.length <= 0) return;
    const action = actions[animations[0].name];

    if (!action) return;
    action.play();
  }, [actions, animations]);

  return (
    <group ref={groupRef} dispose={null}>
      <RigidBody type="fixed" colliders="trimesh">
        <primitive object={scene} {...props} />
      </RigidBody>
    </group>
  );
};

useGLTF.preload(CharacterGLB);
