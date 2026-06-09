"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { provinceNutritionData } from "./data/nutritionData";

const NutritionMap = dynamic(
  () => import("./components/NutritionMap").then((mod) => mod.NutritionMap),
  { ssr: false },
);

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredProvinces = useMemo(
    () =>
      provinceNutritionData.filter((province) =>
        province.province.toLowerCase().includes(search.toLowerCase()),
      ),
    [search],
  );

  const nationalAverage = useMemo(() => {
    const total = filteredProvinces.length || 1;
    return {
      stuntingRate:
        filteredProvinces.reduce((sum, item) => sum + item.stuntingRate, 0) /
        total,
      akgScore:
        filteredProvinces.reduce((sum, item) => sum + item.akgScore, 0) / total,
      mbgCoverage:
        filteredProvinces.reduce((sum, item) => sum + item.mbgCoverage, 0) /
        total,
    };
  }, [filteredProvinces]);

  const activeProvince =
    provinceNutritionData.find((item) => item.id === selectedId) ?? null;

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-900">
      <section className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Dashboard Pengguna
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-950">
                Geospasial Gizi Nasional
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Ringkasan gizi, AKG, dan program MBG pada tingkat provinsi
                dengan peta interaktif dan filter pencarian.
              </p>
            </div>
            <button className="inline-flex h-12 items-center justify-center rounded-full bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-slate-800">
              Unduh Laporan PDF
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Card
              label="Rata-rata Nasional Stunting"
              value={`${nationalAverage.stuntingRate.toFixed(1)}%`}
              trend="Turun"
            />
            <Card
              label="Skor AKG Nasional"
              value={`${nationalAverage.akgScore.toFixed(0)}%`}
              trend="Stabil"
            />
            <Card
              label="Cakupan Program MBG"
              value={`${nationalAverage.mbgCoverage.toFixed(0)}%`}
              trend="Naik"
            />
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(360px,1fr)_minmax(420px,2fr)]">
          <div className="space-y-6">
            <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-950">
                    Pencarian Data Provinsi
                  </h2>
                  <p className="text-sm text-slate-600">
                    Cari provinsi berdasarkan nama dan tinjau status gizi.
                  </p>
                </div>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Cari provinsi..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 sm:w-64"
                />
              </div>

              <div className="mt-6 space-y-4">
                {filteredProvinces.map((province) => (
                  <button
                    key={province.id}
                    onClick={() => setSelectedId(province.id)}
                    className={`w-full rounded-3xl border p-4 text-left transition ${
                      selectedId === province.id
                        ? "border-slate-950 bg-slate-950 text-white"
                        : "border-slate-200 bg-white text-slate-900 hover:border-slate-400"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold">{province.province}</span>
                      <span className="text-xs uppercase tracking-[0.18em] text-slate-500">
                        {province.reportQuality}
                      </span>
                    </div>
                    <div className="mt-3 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
                      <Stat
                        label="Stunting"
                        value={`${province.stuntingRate}%`}
                      />
                      <Stat label="AKG" value={`${province.akgScore}%`} />
                      <Stat label="MBG" value={`${province.mbgCoverage}%`} />
                    </div>
                  </button>
                ))}
                {filteredProvinces.length === 0 && (
                  <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-500">
                    Tidak ada provinsi yang cocok dengan pencarian.
                  </div>
                )}
              </div>
            </section>

            <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-950">
                Informasi AKG
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Angka Kecukupan Gizi (AKG) adalah dasar perencanaan program
                intervensi gizi.
              </p>

              <div className="mt-6 space-y-4">
                <InfoRow label="Target AKG" value=">= 85%" />
                <InfoRow
                  label="Provinsi Prioritas"
                  value="Jawa Barat, Jawa Timur, Sulawesi Selatan"
                />
                <InfoRow
                  label="Rekomendasi"
                  value="Perkuat pemantauan posyandu dan intervensi makanan tambahan."
                />
              </div>
            </section>
          </div>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-950">
                  Peta Geospasial
                </h2>
                <p className="text-sm text-slate-600">
                  Klik titik pada peta untuk melihat data provinsi.
                </p>
              </div>
              <div className="rounded-3xl bg-slate-50 px-4 py-2 text-sm text-slate-700">
                Provinsi terpilih: {activeProvince?.province ?? "Semua"}
              </div>
            </div>

            <div className="mt-6">
              <NutritionMap
                provinces={filteredProvinces}
                selectedProvinceId={selectedId ?? undefined}
                onSelectProvince={(id) => setSelectedId(id)}
              />
            </div>
          </section>
        </div>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-6 lg:grid-cols-3">
            <SummaryCard
              title="Monitoring MBG"
              value="Program MBG menunjukkan peningkatan cakupan dan kualitas pelayanan posyandu."
            />
            <SummaryCard
              title="Data Stunting"
              value="Data stunting diperbarui tiap triwulan; fokus di provinsi dengan angka > 17%."
            />
            <SummaryCard
              title="Validasi & Kelengkapan"
              value="Validasi data provinsi sudah aktif untuk semua laporan terbaru."
            />
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-950">Fitur Admin</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              "Login Admin",
              "Data Provinsi",
              "Data Stunting",
              "Data AKG Admin",
              "Data Program MBG",
              "Akun Pengguna",
              "Validasi Data",
              "Unduh Laporan",
            ].map((label) => (
              <div
                key={label}
                className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-5 text-sm text-slate-700 shadow-sm"
              >
                {label}
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

function Card({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
        {label}
      </p>
      <p className="mt-4 text-3xl font-semibold text-slate-950">{value}</p>
      <p className="mt-2 text-sm text-slate-600">Tren: {trend}</p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
        {label}
      </p>
      <p className="mt-1 font-semibold text-slate-950">{value}</p>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700">
      <div className="font-semibold text-slate-900">{label}</div>
      <p className="mt-2">{value}</p>
    </div>
  );
}

function SummaryCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
      <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{value}</p>
    </div>
  );
}
