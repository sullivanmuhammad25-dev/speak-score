"use client";

import * as XLSX from "xlsx";
import { Student } from "../data/students";

type ImportStudentsProps = {
  onImport: (students: Student[]) => void;
};

export default function ImportStudents({
  onImport,
}: ImportStudentsProps) {
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;

        if (!data) {
          return;
        }

        const workbook = XLSX.read(data, {
          type: "array",
        });

        const firstSheetName =
          workbook.SheetNames[0];

        const firstSheet =
          workbook.Sheets[firstSheetName];

        const rows = XLSX.utils.sheet_to_json<
          unknown[]
        >(firstSheet, {
          header: 1,
          defval: "",
        });

        /*
         * Mencari baris yang berisi header "NAMA".
         * Pada file sekolah Anda, header tidak berada
         * di baris pertama.
         */
        let headerRowIndex = -1;
        let nameColumnIndex = -1;

        for (
          let rowIndex = 0;
          rowIndex < rows.length;
          rowIndex++
        ) {
          const row = rows[rowIndex];

          if (!Array.isArray(row)) {
            continue;
          }

          for (
            let columnIndex = 0;
            columnIndex < row.length;
            columnIndex++
          ) {
            const cell = String(
              row[columnIndex] ?? ""
            )
              .trim()
              .toLowerCase();

            if (
              cell === "nama" ||
              cell === "nama siswa"
            ) {
              headerRowIndex = rowIndex;
              nameColumnIndex = columnIndex;
              break;
            }
          }

          if (headerRowIndex !== -1) {
            break;
          }
        }

        if (
          headerRowIndex === -1 ||
          nameColumnIndex === -1
        ) {
          alert(
            "Kolom NAMA tidak ditemukan. Pastikan file memiliki kolom NAMA."
          );

          return;
        }

        /*
         * Nama kelas diambil dari nama file.
         * Contoh:
         * Data Siswa IX Mumtaz.xlsx
         * menjadi:
         * IX Mumtaz
         */
        const fileNameWithoutExtension =
          file.name.replace(
            /\.(xlsx|xls|csv)$/i,
            ""
          );

        let className =
          fileNameWithoutExtension;

        className = className
          .replace(
            /^Data\s+Siswa\s*/i,
            ""
          )
          .replace(
            /\s*\(\d+\)$/i,
            ""
          )
          .trim();

        if (!className) {
          className = "Kelas";
        }

        const importedStudents: Student[] = [];

        /*
         * Membaca data siswa setelah baris header.
         */
        for (
          let rowIndex = headerRowIndex + 1;
          rowIndex < rows.length;
          rowIndex++
        ) {
          const row = rows[rowIndex];

          if (!Array.isArray(row)) {
            continue;
          }

          const rawName =
            row[nameColumnIndex];

          const name = String(
            rawName ?? ""
          ).trim();

          /*
           * Abaikan baris kosong.
           */
          if (!name) {
            continue;
          }

          /*
           * Abaikan jika ternyata menemukan header
           * lagi di tengah file.
           */
          const normalizedName =
            name.toLowerCase();

          if (
            normalizedName === "nama" ||
            normalizedName ===
              "nama siswa"
          ) {
            continue;
          }

          importedStudents.push({
            id: importedStudents.length + 1,
            name,
            className,
          });
        }

        if (importedStudents.length === 0) {
          alert(
            "Tidak ada nama siswa yang ditemukan."
          );

          return;
        }

        /*
         * Kirim daftar siswa ke page.tsx.
         */
        onImport(importedStudents);

        alert(
          `${importedStudents.length} siswa dari kelas ${className} berhasil diimport.`
        );
      } catch (error) {
        console.error(
          "Gagal membaca file Excel:",
          error
        );

        alert(
          "File Excel tidak dapat dibaca. Pastikan file memiliki format yang benar."
        );
      }
    };

    reader.readAsArrayBuffer(file);

    /*
     * Memungkinkan guru memilih file yang sama
     * lagi jika diperlukan.
     */
    event.target.value = "";
  };

  return (
    <section className="import-panel">
      <div className="import-info">
        <div className="import-icon">
          ↑
        </div>

        <div>
          <div className="import-title">
            Import Daftar Siswa
          </div>

          <div className="import-description">
            Upload file Excel untuk
            memasukkan daftar siswa secara
            otomatis.
          </div>
        </div>
      </div>

      <label className="import-button">
        Import File

        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileChange}
          hidden
        />
      </label>
    </section>
  );
}