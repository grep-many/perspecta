import CharacterGLB from "./models/character.glb";
import AnimalCrossingMapGLB from "./models/animal_crossing_map.glb";
import CastleOnHillsMapGLB from "./models/castle_on_hills.glb";
import CitySceneTokyoMapGLB from "./models/city_scene_tokyo.glb";
import DeDust2WithRealLightMapGLB from "./models/de_dust_2_with_real_light.glb";
import MedievalFantasyBookMapGLB from "./models/medieval_fantasy_book.glb";

const maps = {
  animal_crossing_map: {
    model: AnimalCrossingMapGLB,
    scale: 3,
    position: [-6, -7, 0],
  },
  castle_on_hills: {
    model: CastleOnHillsMapGLB,
    scale: 20,
    position: [-15, -1, 10],
  },
  city_scene_tokyo: {
    model: CitySceneTokyoMapGLB,
    scale: 0.72,
    position: [0, -1, -3.5],
  },
  de_dust_2_with_real_light: {
    model: DeDust2WithRealLightMapGLB,
    scale: 0.3,
    position: [-5, -3, 13],
  },
  medieval_fantasy_book: {
    model: MedievalFantasyBookMapGLB,
    scale: 0.4,
    position: [-4, 0, -6],
  },
} as const;

export type MapsName = keyof typeof maps

export { CharacterGLB, maps };
