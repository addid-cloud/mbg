import { Province } from "./Interfaces";
function searchProvince(provinces: Province[], keyword: string): Province[] {
  return provinces.filter((p) =>
    p.namaProvinsi.toLowerCase().includes(keyword.toLowerCase()),
  );
}
