"use client";

import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import type { ProvinceData } from "../data/nutritionData";

type NutritionMapProps = {
  provinces: ProvinceData[];
  selectedProvinceId?: string;
  onSelectProvince?: (provinceId: string) => void;
};

const BASE_CENTER: [number, number] = [-2.5, 118.0];

export function NutritionMap({
  provinces,
  selectedProvinceId,
  onSelectProvince,
}: NutritionMapProps) {
  return (
    <div className="h-[420px] w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <MapContainer
        center={BASE_CENTER}
        zoom={5}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {provinces.map((province) => {
          const isSelected = province.id === selectedProvinceId;
          const fillColor =
            province.stuntingRate > 17
              ? "#dc2626"
              : province.stuntingRate > 14
                ? "#f59e0b"
                : "#16a34a";
          return (
            <CircleMarker
              key={province.id}
              center={[province.lat, province.lng]}
              radius={isSelected ? 15 : 10}
              pathOptions={{
                color: fillColor,
                fillColor,
                fillOpacity: 0.65,
                weight: isSelected ? 3 : 2,
              }}
              eventHandlers={{
                click: () => onSelectProvince?.(province.id),
              }}
            >
              <Popup>
                <div className="space-y-1 text-sm">
                  <strong>{province.province}</strong>
                  <div>Stunting: {province.stuntingRate}%</div>
                  <div>AKG: {province.akgScore}%</div>
                  <div>MBG: {province.mbgCoverage}%</div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}
