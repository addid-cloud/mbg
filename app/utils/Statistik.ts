import { Stunting } from "./Interfaces";
function calculateNationalAverage(
  stuntingData: Stunting[],
  year: number,
): number {
  const data = stuntingData.filter((s) => s.tahun === year);

  const total = data.reduce((sum, s) => sum + s.persentase, 0);

  return total / data.length;
}

function getTrendData(
  stuntingData: Stunting[],
): { year: number; value: number }[] {
  const years = [...new Set(stuntingData.map((s) => s.tahun))];

  return years.map((year) => ({
    year,
    value: calculateNationalAverage(stuntingData, year),
  }));
}
