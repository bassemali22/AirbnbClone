declare module "geo-lib" {
  export function getCenter(
    coordinates: { latitude: number; longitude: number }[]
  ): { latitude: number; longitude: number };
}
