import { Province } from "./Interfaces";
function createProvince(provinces: Province[], province: Province): Province[] {
  provinces.push(province);
  return provinces;
}

function updateProvince(
  provinces: Province[],
  id: number,
  updated: Partial<Province>,
): Province[] {
  return provinces.map((p) => (p.idProvinsi === id ? { ...p, ...updated } : p));
}

function deleteProvince(provinces: Province[], id: number): Province[] {
  return provinces.filter((p) => p.idProvinsi !== id);
}

function getProvinceById(
  provinces: Province[],
  id: number,
): Province | undefined {
  return provinces.find((p) => p.idProvinsi === id);
}
