import { ProgramMBG } from "./Interfaces";
function addProgramMBG(data: ProgramMBG[], mbg: ProgramMBG): ProgramMBG[] {
  data.push(mbg);
  return data;
}

function updateProgramMBG(
  data: ProgramMBG[],
  id: number,
  updated: Partial<ProgramMBG>,
): ProgramMBG[] {
  return data.map((m) => (m.idMbg === id ? { ...m, ...updated } : m));
}

function deleteProgramMBG(data: ProgramMBG[], id: number): ProgramMBG[] {
  return data.filter((m) => m.idMbg !== id);
}

function getProgramByProvince(
  data: ProgramMBG[],
  provinceId: number,
): ProgramMBG[] {
  return data.filter((m) => m.idProvinsi === provinceId);
}
