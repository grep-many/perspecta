import { Character } from "@/components";
import { useFrame } from "@react-three/fiber";
import { CapsuleCollider, RigidBody } from "@react-three/rapier";
import React from "react";
import * as THREE from "three";

export const CharacterController = () => {
  const groupContainerRef = React.useRef<THREE.Group>(null);
  const groupCameraTargetRef = React.useRef<THREE.Group>(null);
  const groupCameraPostionRef = React.useRef<THREE.Group>(null);
  const groupCharacterRef = React.useRef<THREE.Group>(null);

  const cameraWorldPosition = React.useRef(new THREE.Vector3());
  const cameraLookAtWorldPosition = React.useRef(new THREE.Vector3());
  const cameraLookAt = React.useRef(new THREE.Vector3());

  useFrame(({ camera }) => {
    if (!groupCameraPostionRef.current) return;

    groupCameraPostionRef.current.getWorldPosition(cameraWorldPosition.current);
    camera.position.lerp(cameraWorldPosition.current, 0.1);

    if (!groupCameraTargetRef.current) return;
    groupCameraTargetRef.current.getWorldPosition(cameraLookAtWorldPosition.current);
    camera.position.lerp(cameraLookAtWorldPosition.current, 0.1);

    camera.lookAt(cameraLookAt.current);
  });

  return (
    <RigidBody colliders={false} lockRotations>
      <CapsuleCollider args={[0.08, 0.15]}>
        <group ref={groupContainerRef}>
          <group ref={groupCameraTargetRef} position-z={-1.5} />
          <group ref={groupCameraPostionRef} position-y={4} position-z={-4} />
          <group ref={groupCharacterRef}>
            <Character scale={0.18} position-y={-0.25} animation={"idle"} />;
          </group>
        </group>
      </CapsuleCollider>
    </RigidBody>
  );
};
