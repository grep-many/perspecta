import { Character, type CharacterActionName } from "@/components";
import { CharacterControlConfig, type KeyboardControlsAction } from "@/constants";
import { CameraConfig, CameraLevaConfig } from "@/constants/camera";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { CapsuleCollider, RapierRigidBody, RigidBody } from "@react-three/rapier";
import { useControls } from "leva";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const _tempWorldPos = new THREE.Vector3();
const _tempLookAtWorldPos = new THREE.Vector3();
const _targetDirection = new THREE.Vector3();

export const CharacterController = () => {
  const { WALK_SPEED, RUN_SPEED, ROTATION_SPEED } = useControls(
    "Character Control",
    CharacterControlConfig,
  );

  const [cameraValues, setCamera] = useControls("Camera", () => CameraLevaConfig);

  const { mode, targetZ, positionY, positionZ } = cameraValues;

  useEffect(() => {
    const preset = CameraConfig[mode];

    setCamera({
      targetZ: preset.target.z,
      positionY: preset.position.y,
      positionZ: preset.position.z,
    });
  }, [mode, setCamera]);

  // State remains for the Character component's prop, but we'll use a ref to check before updating
  const [animation, setAnimation] = useState<CharacterActionName>("idle");
  const currentAnimation = useRef<CharacterActionName>("idle");

  const rigidBodyRef = useRef<RapierRigidBody>(null);
  const containerRef = useRef<THREE.Group>(null);
  const characterRef = useRef<THREE.Group>(null);
  const cameraTargetRef = useRef<THREE.Group>(null);
  const cameraPositionRef = useRef<THREE.Group>(null);
  const cameraLookAt = useRef(new THREE.Vector3());

  const rotationTarget = useRef(0);
  const characterRotationTarget = useRef(0);
  const userTouch = useRef(false);
  const [, get] = useKeyboardControls<KeyboardControlsAction>();

  const updateAnimation = (newAnim: CharacterActionName) => {
    if (currentAnimation.current !== newAnim) {
      currentAnimation.current = newAnim;
      setAnimation(newAnim); // Only triggers a re-render when the animation actually changes
    }
  };

  const touchCharacterSpeed =
    useMemo(() => {
      const allSpeed = WALK_SPEED + RUN_SPEED;
      return allSpeed / (allSpeed > 8 ? 4 : 2);
    }, [WALK_SPEED, RUN_SPEED]) || 0.5;

  useFrame(({ camera, pointer }) => {
    const rb = rigidBodyRef.current;
    const container = containerRef.current;
    const character = characterRef.current;
    if (!rb || !container || !character) return;

    const { forward, backward, left, right, run, hi } = get();

    // 1. Determine local movement intent
    const move = {
      x: 0,
      z: 0,
    };

    move.x = right ? (backward ? 1 : -1) : left ? (backward ? -1 : 1) : 0;
    move.z = backward ? -1 : forward ? 1 : 0;

    if (userTouch.current) {
      move.x = Math.abs(pointer.x) > 0.1 ? -pointer.x : 0;
      move.z = (pointer.y + 0.4) * touchCharacterSpeed;
    }

    // 2. Handle Camera/Container rotation (Left/Right keys)
    if (move.x !== 0) {
      rotationTarget.current += ROTATION_SPEED * move.x;
    }
    container.rotation.y = THREE.MathUtils.lerp(container.rotation.y, rotationTarget.current, 0.1);

    // 3. Handle Movement & Character Facing
    const speed = run ? RUN_SPEED : WALK_SPEED;
    const currentVel = rb.linvel();
    _targetDirection.set(0, 0, 0);

    if (move.z !== 0 || (move.x !== 0 && !forward && !backward)) {
      // Rotate character model to face the direction of travel relative to the container
      // If move.z is -1 (backward), atan2 will give us PI (180 degrees)
      characterRotationTarget.current = Math.atan2(0, move.z);

      // Calculate velocity based on container rotation
      _targetDirection.x = Math.sin(rotationTarget.current) * move.z * speed;
      _targetDirection.z = Math.cos(rotationTarget.current) * move.z * speed;

      console.log(move.z);
      updateAnimation(run || ( move.z > touchCharacterSpeed) ? "run" : "walk");
    } else {
      updateAnimation(hi ? "wave" : "idle");
    }

    // Apply physics
    rb.setLinvel({ x: _targetDirection.x, y: currentVel.y, z: _targetDirection.z }, true);

    // Smoothly turn the character model independently of the camera container
    character.rotation.y = THREE.MathUtils.lerp(
      character.rotation.y,
      characterRotationTarget.current,
      0.1,
    );

    // 4. Camera Follow Logic
    if (cameraPositionRef.current && cameraTargetRef.current) {
      cameraPositionRef.current.getWorldPosition(_tempWorldPos);
      camera.position.lerp(_tempWorldPos, 0.1);

      cameraTargetRef.current.getWorldPosition(_tempLookAtWorldPos);
      cameraLookAt.current.lerp(_tempLookAtWorldPos, 0.1);
      camera.lookAt(cameraLookAt.current);
    }
  });

  useEffect(() => {
    const active = () => {
      userTouch.current = true;
    };
    const inActive = () => {
      userTouch.current = false;
    };

    document.addEventListener("touchstart", active);
    document.addEventListener("touchend", inActive);
    document.addEventListener("mousedown", active);
    document.addEventListener("mouseup", inActive);
    return () => {
      document.removeEventListener("touchstart", active);
      document.removeEventListener("touchend", inActive);
      document.removeEventListener("mousedown", active);
      document.removeEventListener("mouseup", inActive);
    };
  });

  return (
    <RigidBody
      ref={rigidBodyRef}
      colliders={false}
      lockRotations
      enabledRotations={[false, false, false]}
    >
      <CapsuleCollider args={[0.08, 0.15]} />
      <group ref={containerRef}>
        <group ref={cameraTargetRef} position-z={targetZ} />
        <group ref={cameraPositionRef} position-y={positionY} position-z={positionZ} />
        <group ref={characterRef}>
          <Character scale={0.18} position-y={-0.25} animation={animation} />
        </group>
      </group>
    </RigidBody>
  );
};
