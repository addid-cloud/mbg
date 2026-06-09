export interface Province {
  idProvinsi: number;
  kodeProvinsi: string;
  namaProvinsi: string;
  latitude: number;
  longitude: number;
}

export interface Stunting {
  idStunting: number;
  idProvinsi: number;
  tahun: number;
  persentase: number;
}

export interface AKG {
  idAkg: number;
  kelompokUmur: string;
  energi: number;
  protein: number;
  lemak: number;
  karbohidrat: number;
}

export interface ProgramMBG {
  idMbg: number;
  idProvinsi: number;
  tahun: number;
  capaianProgram: string;
}

export interface User {
  idUser: number;
  nama: string;
  email: string;
  passwordHash: string;
  role: "ADMIN" | "USER";
}

export interface Laporan {
  idLaporan: number;
  idUser: number;
  tanggalDownload: Date;
  formatFile: "PDF" | "EXCEL";
}
