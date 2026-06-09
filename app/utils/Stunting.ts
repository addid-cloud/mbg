import { Stunting } from "./Interfaces";
function addStunting(data: Stunting[], stunting: Stunting): Stunting[] {
  data.push(stunting);
  return data;
}

function updateStunting(
  data: Stunting[],
  id: number,
  updated: Partial<Stunting>,
): Stunting[] {
  return data.map((s) => (s.idStunting === id ? { ...s, ...updated } : s));
}

function deleteStunting(data: Stunting[], id: number): Stunting[] {
  return data.filter((s) => s.idStunting !== id);
}

function getStuntingByProvince(
  data: Stunting[],
  provinceId: number,
): Stunting[] {
  return data.filter((s) => s.idProvinsi === provinceId);
}
