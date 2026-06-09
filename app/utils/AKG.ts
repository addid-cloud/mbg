import { AKG } from "./Interfaces";
function addAKG(data: AKG[], akg: AKG): AKG[] {
  data.push(akg);
  return data;
}

function getAKGByAgeGroup(data: AKG[], kelompokUmur: string): AKG | undefined {
  return data.find((a) => a.kelompokUmur === kelompokUmur);
}

function updateAKG(data: AKG[], id: number, updated: Partial<AKG>): AKG[] {
  return data.map((a) => (a.idAkg === id ? { ...a, ...updated } : a));
}

function deleteAKG(data: AKG[], id: number): AKG[] {
  return data.filter((a) => a.idAkg !== id);
}
