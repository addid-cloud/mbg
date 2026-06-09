import { Province } from "./Interfaces";
import { Stunting } from "./Interfaces";
interface GeoPoint {
  lat: number;
  lng: number;
  value: number;
}

function generateMapData(
  provinces: Province[],
  stuntingData: Stunting[],
  year: number,
): GeoPoint[] {
  return stuntingData
    .filter((s) => s.tahun === year)
    .map((s) => {
      const province = provinces.find((p) => p.idProvinsi === s.idProvinsi);

      return {
        lat: province?.latitude ?? 0,
        lng: province?.longitude ?? 0,
        value: s.persentase,
      };
    });
}
