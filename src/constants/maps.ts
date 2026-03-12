import {
  AnimalCrossingMapGLB,
  CastleOnHillsMapGLB,
  CitySceneTokyoMapGLB,
  DeDust2WithRealLightMapGLB,
  MedievalFantasyBookMapGLB,
} from "@/assets";

export const maps = {
  castle_on_hills: {
    model: CastleOnHillsMapGLB,
    scale: 3,
    position: [-6, -8, 0],
  },
  animal_crossing_map: {
    model: AnimalCrossingMapGLB,
    scale: 20,
    position: [-15, -1, 10],
  },
  city_scene_tokyo: {
    model: CitySceneTokyoMapGLB,
    scale: 0.72,
    position: [0, -1.5, -3.5],
  },
  de_dust_2_with_real_light: {
    model: DeDust2WithRealLightMapGLB,
    scale: 0.3,
    position: [-5, -1.1, 13],
  },
  medieval_fantasy_book: {
    model: MedievalFantasyBookMapGLB,
    scale: 0.4,
    position: [-4, -0.6, -6],
  },
} as const;

export type MapsName = keyof typeof maps;
