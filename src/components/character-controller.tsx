import { Character } from "@/components";
import { CharacterControlConfig, type KeyboardControlsAction } from "@/constants";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { CapsuleCollider, RapierRigidBody, RigidBody } from "@react-three/rapier";
import { useControls } from "leva";
import React from "react";
import * as THREE from "three";

export const CharacterController = () => {
  const { WALK_SPEED, RUN_SPEED, ROTATION_SPEED } = useControls(
    "Character Control",
    CharacterControlConfig,
  );

  const rotationTarget = React.useRef(0);

  const rigidBodyRef = React.useRef<RapierRigidBody>(null);

  const groupContainerRef = React.useRef<THREE.Group>(null);
  const groupCameraTargetRef = React.useRef<THREE.Group>(null);
  const groupCameraPostionRef = React.useRef<THREE.Group>(null);
  const groupCharacterRef = React.useRef<THREE.Group>(null);

  const cameraWorldPosition = React.useRef(new THREE.Vector3());
  const cameraLookAtWorldPosition = React.useRef(new THREE.Vector3());
  const cameraLookAt = React.useRef(new THREE.Vector3());

  const [, get] = useKeyboardControls<KeyboardControlsAction>();

  useFrame(({ camera }) => {
    // Camera Control
    if (
      !groupCameraPostionRef.current ||
      !groupContainerRef.current ||
      !groupCameraTargetRef.current
    )
      return;

    groupContainerRef.current.rotation.y = THREE.MathUtils.lerp(
      groupCameraTargetRef.current.rotation.y,
      rotationTarget.current,
      10,
    );

    groupCameraPostionRef.current.getWorldPosition(cameraWorldPosition.current);
    camera.position.lerp(cameraWorldPosition.current, 0.1);

    groupCameraTargetRef.current.getWorldPosition(cameraLookAtWorldPosition.current);
    camera.position.lerp(cameraLookAtWorldPosition.current, 0.1);

    camera.lookAt(cameraLookAtWorldPosition.current);

    // Character Control
    if (!rigidBodyRef.current) return;
    const vel = rigidBodyRef.current.linvel();

    const movement = {
      x: 0,
      z: 0,
    };

    if (get().forward) {
      movement.z = 1;
    }
    if (get().backward) {
      movement.z = -1;
    }
    if (get().left) {
      movement.x = 1;
    }
    if (get().right) {
      movement.x = -1;
    }

    let speed = get().run ? RUN_SPEED : WALK_SPEED;

    if (movement.x === 0 && movement.z === 0) return;
    
    vel.z = Math.cos(rotationTarget.current) * speed *movement.z;
    vel.x = Math.sin(rotationTarget.current) * speed *movement.x;
    
    rotationTarget.current += ROTATION_SPEED * movement.x;

    rigidBodyRef.current.setLinvel(vel, true);
  });

  return (
    <RigidBody ref={rigidBodyRef} colliders={false} lockRotations>
      <CapsuleCollider args={[0.08, 0.15]}>
        <group ref={groupContainerRef} dispose={null}>
          <group ref={groupCameraTargetRef} position-z={0} />
          <group ref={groupCameraPostionRef} position-y={6} position-z={-8} />
          <group ref={groupCharacterRef}>
            <Character scale={0.18} position-y={-0.25} animation={"idle"} />;
          </group>
        </group>
      </CapsuleCollider>
    </RigidBody>
  );
};
