export type ProvinceData = {
  id: string;
  province: string;
  lat: number;
  lng: number;
  stuntingRate: number;
  akgScore: number;
  mbgCoverage: number;
  population: number;
  reportQuality: "Valid" | "Review" | "Draft";
};

export const provinceNutritionData: ProvinceData[] = [
  {
    id: "jakarta",
    province: "DKI Jakarta",
    lat: -6.2088,
    lng: 106.8456,
    stuntingRate: 10.2,
    akgScore: 87,
    mbgCoverage: 92,
    population: 11000000,
    reportQuality: "Valid",
  },
  {
    id: "jabar",
    province: "Jawa Barat",
    lat: -6.9175,
    lng: 107.6191,
    stuntingRate: 17.4,
    akgScore: 79,
    mbgCoverage: 74,
    population: 50000000,
    reportQuality: "Review",
  },
  {
    id: "jatim",
    province: "Jawa Timur",
    lat: -7.2504,
    lng: 112.7688,
    stuntingRate: 14.6,
    akgScore: 82,
    mbgCoverage: 80,
    population: 39000000,
    reportQuality: "Valid",
  },
  {
    id: "sumut",
    province: "Sumatera Utara",
    lat: 3.5952,
    lng: 98.6722,
    stuntingRate: 16.0,
    akgScore: 75,
    mbgCoverage: 68,
    population: 14000000,
    reportQuality: "Draft",
  },
  {
    id: "sulsel",
    province: "Sulawesi Selatan",
    lat: -5.1477,
    lng: 119.4327,
    stuntingRate: 18.8,
    akgScore: 71,
    mbgCoverage: 65,
    population: 9000000,
    reportQuality: "Review",
  },
];
