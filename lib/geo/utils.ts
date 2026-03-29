export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface GeoRegion {
  id: string;
  name: string;
  type: "municipio" | "colonia";
}

export function toPostGISPoint(point: GeoPoint): string {
  return `ST_SetSRID(ST_MakePoint(${point.lng}, ${point.lat}), 4326)`;
}
