export const CameraConfig = {
  Far: {
    target: {
      z: 1.5,
    },
    position: {
      y: 4,
      z: -4,
    },
  },
  Near: {
    target: {
      z: 1.5,
    },
    position: {
      y: 0.4,
      z: -1.3,
    },
  },
};

export type CameraMode = keyof typeof CameraConfig;

export const CameraLevaConfig = {
  mode: {
    value: "Far" as CameraMode,
    options: Object.keys(CameraConfig) as CameraMode[],
  },
  targetZ: {
    value: CameraConfig.Far.target.z,
    min: CameraConfig.Near.target.z,
    max: CameraConfig.Far.target.z,
    step: 0.1,
  },
  positionY: {
    value: CameraConfig.Far.position.y,
    min: CameraConfig.Near.position.y,
    max: CameraConfig.Far.position.y,
    step: 0.1,
  },
  positionZ: {
    value: CameraConfig.Far.position.z,
    min: CameraConfig.Far.position.z,
    max: CameraConfig.Near.position.y,
    step: 0.1,
  },
} as const;
