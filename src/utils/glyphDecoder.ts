export interface GalacticAddress {
  VoxelX: number;
  VoxelY: number;
  VoxelZ: number;
  SolarSystemIndex: number;
  PlanetIndex: number;
}

export interface UniverseData {
  RealityIndex: number;
  GalacticAddress: GalacticAddress;
}

export function decodeGlyphs(
  glyphString: string,
  realityIndex: number,
): UniverseData | null {
  const clean = glyphString.trim().toUpperCase();
  if (!/^[0-9A-F]{12}$/.test(clean)) return null;

  const planetIndex = parseInt(clean[0], 16);
  const solarSystemIndex = parseInt(clean.slice(1, 4), 16);
  const voxelY_raw = parseInt(clean.slice(4, 6), 16);
  const voxelZ_raw = parseInt(clean.slice(6, 9), 16);
  const voxelX_raw = parseInt(clean.slice(9, 12), 16);

  const voxelX = voxelX_raw >= 0x800 ? voxelX_raw - 0x1000 : voxelX_raw;
  const voxelY = voxelY_raw >= 0x80 ? voxelY_raw - 0x100 : voxelY_raw;
  const voxelZ = voxelZ_raw >= 0x800 ? voxelZ_raw - 0x1000 : voxelZ_raw;

  return {
    RealityIndex: realityIndex,
    GalacticAddress: {
      VoxelX: voxelX,
      VoxelY: voxelY,
      VoxelZ: voxelZ,
      SolarSystemIndex: solarSystemIndex,
      PlanetIndex: planetIndex,
    },
  };
}