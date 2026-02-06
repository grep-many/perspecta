import { Character, type CharacterActionName } from "@/components";
import { CharacterControlConfig, type KeyboardControlsAction } from "@/constants";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { CapsuleCollider, RapierRigidBody, RigidBody } from "@react-three/rapier";
import { useControls } from "leva";
import { useRef, useState } from "react";
import * as THREE from "three";

// Pre-allocate math objects to avoid Garbage Collection during useFrame
const _tempWorldPos = new THREE.Vector3();
const _tempLookAtWorldPos = new THREE.Vector3();

export const CharacterController = () => {
  const { WALK_SPEED, RUN_SPEED, ROTATION_SPEED } = useControls(
    "Character Control",
    CharacterControlConfig,
  );

  // Use a ref to track the animation name internally to avoid redundant state updates
  const [animation, setAnimation] = useState<CharacterActionName>("idle");
  const currentAnimation = useRef<CharacterActionName>("idle");

  // Refs for scene objects
  const rigidBodyRef = useRef<RapierRigidBody>(null);
  const containerRef = useRef<THREE.Group>(null);
  const characterRef = useRef<THREE.Group>(null);

  // Refs for camera logic
  const cameraTargetRef = useRef<THREE.Group>(null);
  const cameraPositionRef = useRef<THREE.Group>(null);
  const cameraLookAt = useRef(new THREE.Vector3());

  const rotationTarget = useRef(0);
  const [, get] = useKeyboardControls<KeyboardControlsAction>();

  /**
   * Helper to update animation state only when it actually changes
   */
  const updateAnimation = (newAnim: CharacterActionName) => {
    if (currentAnimation.current !== newAnim) {
      setAnimation(newAnim);
      currentAnimation.current = newAnim;
    }
  };

  useFrame(({ camera }) => {
    const rb = rigidBodyRef.current;
    const container = containerRef.current;
    if (!rb || !container) return;

    const { forward, backward, left, right, run, hi } = get();
    const movement = {
      x: right ? -1 : left ? 1 : 0,
      z: backward ? -1 : forward ? 1 : 0,
    };

    const speed = run ? RUN_SPEED : WALK_SPEED;

    // We update the target rotation based on horizontal input
    if (movement.x !== 0) {
      rotationTarget.current += ROTATION_SPEED * movement.x;
    }

    const currentVel = rb.linvel();
    const targetVel = { x: 0, y: currentVel.y, z: 0 }; // Preserve gravity (y)

    if (movement.x !== 0 || movement.z !== 0) {
      // Calculate movement direction relative to the character's rotation
      targetVel.x = Math.sin(rotationTarget.current) * speed;
      targetVel.z = Math.cos(rotationTarget.current) * speed;

      updateAnimation(run ? "run" : "walk");
    } else {
      updateAnimation(hi ? "wave" : "idle");
    }

    // Apply linear velocity to the rigid body
    rb.setLinvel(targetVel, true);

    // Lerp the container's rotation so it feels organic
    container.rotation.y = THREE.MathUtils.lerp(container.rotation.y, rotationTarget.current, 1);

    if (cameraPositionRef.current && cameraTargetRef.current) {
      // Move camera toward the pre-defined slot behind the character
      cameraPositionRef.current.getWorldPosition(_tempWorldPos);
      camera.position.lerp(_tempWorldPos, 0.1);

      // Make camera look at the target slot in front of the character
      cameraTargetRef.current.getWorldPosition(_tempLookAtWorldPos);
      cameraLookAt.current.lerp(_tempLookAtWorldPos, 0.1);
      camera.lookAt(cameraLookAt.current);
    }
  });

  return (
    <RigidBody
      ref={rigidBodyRef}
      colliders={false}
      lockRotations // Keeps the character from tipping over
      enabledRotations={[false, false, false]}
    >
      <CapsuleCollider args={[0.08, 0.15]} />
      <group ref={containerRef}>
        <group ref={cameraTargetRef} position-z={1.5} />
        <group ref={cameraPositionRef} position-y={4} position-z={-4} />
        <group ref={characterRef}>
          <Character scale={0.18} position-y={-0.25} animation={animation} />
        </group>
      </group>
    </RigidBody>
  );
};
