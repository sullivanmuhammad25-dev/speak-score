"use client";

import * as XLSX from "xlsx";

type Student = {
  id: number;
  name: string;
  className: string;
};

type StudentScores = {
  pemilihanKata: number;
  intonasi: number;
  gestur: number;
  isiPersuasi: number;
};

type ClassRecapProps = {
  students: Student[];
  scoresByStudent: Record<number, StudentScores>;
};

export default function ClassRecap({
  students,
  scoresByStudent,
}: ClassRecapProps) {
  const getFinalScore = (
    scores: StudentScores
  ): number => {
    const total =
      scores.pemilihanKata +
      scores.intonasi +
      scores.gestur +
      scores.isiPersuasi;

    return (total / 16) * 100;
  };

  const getPredicate = (
    score: number
  ): string => {
    if (score >= 90) {
      return "Sangat Baik";
    }

    if (score >= 80) {
      return "Baik";
    }

    if (score >= 70) {
      return "Cukup";
    }

    return "Perlu Bimbingan";
  };

  const completedStudents =
    students.filter(
      (student) =>
        scoresByStudent[student.id]
    );

  const completedCount =
    completedStudents.length;

  const pendingCount =
    students.length - completedCount;

  const classAverage =
    completedCount > 0
      ? completedStudents.reduce(
          (total, student) =>
            total +
            getFinalScore(
              scoresByStudent[student.id]
            ),
          0
        ) / completedCount
      : 0;

  const handleExport = () => {
    if (students.length === 0) {
      alert(
        "Belum ada daftar siswa untuk diexport."
      );

      return;
    }

    const className =
      students[0]?.className ||
      "Kelas";

    const safeClassName =
      className.replace(
        /[\\/:*?"<>|]/g,
        "-"
      );

    /*
     * ==========================================
     * SHEET 1 — REKAP PENILAIAN
     * ==========================================
     */

    const detailRows = students.map(
      (student, index) => {
        const scores =
          scoresByStudent[student.id];

        const isComplete =
          Boolean(scores);

        const finalScore =
          isComplete
            ? getFinalScore(scores)
            : null;

        return [
          index + 1,
          student.name,
          student.className,
          isComplete
            ? scores.pemilihanKata
            : "",
          isComplete
            ? scores.intonasi
            : "",
          isComplete
            ? scores.gestur
            : "",
          isComplete
            ? scores.isiPersuasi
            : "",
          finalScore !== null
            ? Number(
                finalScore.toFixed(2)
              )
            : "",
          finalScore !== null
            ? getPredicate(finalScore)
            : "Belum Dinilai",
        ];
      }
    );

    const recapData: (
      | string
      | number
    )[][] = [
      ["SPEAK SCORE"],
      ["PUBLIC SPEAKING ASSESSMENT"],
      [`REKAP PENILAIAN — ${className}`],
      [],
      [
        "Total Siswa",
        students.length,
        "Sudah Dinilai",
        completedCount,
        "Belum Dinilai",
        pendingCount,
        "Rata-rata",
        classAverage > 0
          ? Number(
              classAverage.toFixed(2)
            )
          : "",
      ],
      [],
      [
        "No",
        "Nama Siswa",
        "Kelas",
        "Pemilihan Kata",
        "Intonasi",
        "Gestur",
        "Isi Persuasi",
        "Nilai Akhir",
        "Predikat",
      ],
      ...detailRows,
    ];

    const worksheet =
      XLSX.utils.aoa_to_sheet(
        recapData
      );

    /*
     * Lebar kolom
     */
    worksheet["!cols"] = [
      { wch: 7 },
      { wch: 32 },
      { wch: 18 },
      { wch: 18 },
      { wch: 12 },
      { wch: 12 },
      { wch: 18 },
      { wch: 15 },
      { wch: 20 },
    ];

    /*
     * Tinggi baris
     */
    worksheet["!rows"] = [
      { hpt: 26 },
      { hpt: 20 },
      { hpt: 24 },
      { hpt: 8 },
      { hpt: 24 },
      { hpt: 8 },
      { hpt: 28 },
    ];

    /*
     * Merge judul
     */
    worksheet["!merges"] = [
      {
        s: { r: 0, c: 0 },
        e: { r: 0, c: 8 },
      },
      {
        s: { r: 1, c: 0 },
        e: { r: 1, c: 8 },
      },
      {
        s: { r: 2, c: 0 },
        e: { r: 2, c: 8 },
      },
    ];

    /*
     * Freeze header tabel.
     *
     * Saat scroll ke bawah,
     * header tetap terlihat.
     */
    worksheet["!freeze"] = {
      xSplit: 0,
      ySplit: 7,
    };

    /*
     * Filter tabel
     */
    worksheet["!autofilter"] = {
      ref: `A7:I${
        7 + detailRows.length
      }`,
    };

    /*
     * ==========================================
     * SHEET 2 — RINGKASAN
     * ==========================================
     */

    const predicateCounts = {
      "Sangat Baik": 0,
      Baik: 0,
      Cukup: 0,
      "Perlu Bimbingan": 0,
    };

    completedStudents.forEach(
      (student) => {
        const score =
          getFinalScore(
            scoresByStudent[
              student.id
            ]
          );

        const predicate =
          getPredicate(score);

        if (
          predicate === "Sangat Baik"
        ) {
          predicateCounts[
            "Sangat Baik"
          ]++;
        } else if (
          predicate === "Baik"
        ) {
          predicateCounts.Baik++;
        } else if (
          predicate === "Cukup"
        ) {
          predicateCounts.Cukup++;
        } else {
          predicateCounts[
            "Perlu Bimbingan"
          ]++;
        }
      }
    );

    const summaryData: (
      | string
      | number
    )[][] = [
      ["SPEAK SCORE"],
      ["PUBLIC SPEAKING ASSESSMENT"],
      [`RINGKASAN — ${className}`],
      [],
      ["INDIKATOR", "HASIL"],
      ["Total Siswa", students.length],
      [
        "Sudah Dinilai",
        completedCount,
      ],
      [
        "Belum Dinilai",
        pendingCount,
      ],
      [
        "Rata-rata Kelas",
        classAverage > 0
          ? Number(
              classAverage.toFixed(2)
            )
          : "",
      ],
      [],
      ["PREDIKAT", "JUMLAH"],
      [
        "Sangat Baik",
        predicateCounts[
          "Sangat Baik"
        ],
      ],
      [
        "Baik",
        predicateCounts.Baik,
      ],
      [
        "Cukup",
        predicateCounts.Cukup,
      ],
      [
        "Perlu Bimbingan",
        predicateCounts[
          "Perlu Bimbingan"
        ],
      ],
    ];

    const summarySheet =
      XLSX.utils.aoa_to_sheet(
        summaryData
      );

    summarySheet["!cols"] = [
      { wch: 28 },
      { wch: 18 },
    ];

    summarySheet["!rows"] = [
      { hpt: 26 },
      { hpt: 20 },
      { hpt: 24 },
      { hpt: 8 },
      { hpt: 24 },
    ];

    summarySheet["!merges"] = [
      {
        s: { r: 0, c: 0 },
        e: { r: 0, c: 1 },
      },
      {
        s: { r: 1, c: 0 },
        e: { r: 1, c: 1 },
      },
      {
        s: { r: 2, c: 0 },
        e: { r: 2, c: 1 },
      },
    ];

    /*
     * ==========================================
     * BUAT WORKBOOK
     * ==========================================
     */

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Rekap Penilaian"
    );

    XLSX.utils.book_append_sheet(
      workbook,
      summarySheet,
      "Ringkasan"
    );

    /*
     * Export
     */
    XLSX.writeFile(
      workbook,
      `Speak Score - ${safeClassName}.xlsx`
    );
  };

  return (
    <section className="recap-section">
      <div className="recap-header">
        <div>
          <div className="panel-label">
            Class Overview
          </div>

          <h3 className="recap-title">
            Rekap Penilaian
          </h3>

          <p className="recap-description">
            Ringkasan hasil penilaian seluruh
            siswa.
          </p>
        </div>

        <div className="recap-actions">
          <div className="recap-stat">
            <span>
              Rata-rata Kelas
            </span>

            <strong>
              {classAverage > 0
                ? classAverage.toFixed(2)
                : "—"}
            </strong>
          </div>

          <button
            type="button"
            className="export-button"
            onClick={handleExport}
          >
            ↓ Export Excel
          </button>
        </div>
      </div>

      <div className="recap-progress">
        <div className="recap-progress-info">
          <span>
            {completedCount} dari{" "}
            {students.length} siswa dinilai
          </span>

          <span>
            {students.length > 0
              ? Math.round(
                  (completedCount /
                    students.length) *
                    100
                )
              : 0}
            %
          </span>
        </div>

        <div className="recap-progress-track">
          <div
            className="recap-progress-bar"
            style={{
              width: `${
                students.length > 0
                  ? (completedCount /
                      students.length) *
                    100
                  : 0
              }%`,
            }}
          />
        </div>
      </div>

      <div className="recap-table-wrapper">
        <table className="recap-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Siswa</th>
              <th>Kata</th>
              <th>Intonasi</th>
              <th>Gestur</th>
              <th>Persuasi</th>
              <th>Nilai</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map(
              (student, index) => {
                const scores =
                  scoresByStudent[
                    student.id
                  ];

                const isComplete =
                  Boolean(scores);

                const finalScore =
                  isComplete
                    ? getFinalScore(
                        scores
                      )
                    : null;

                return (
                  <tr
                    key={student.id}
                  >
                    <td className="recap-number">
                      {index + 1}
                    </td>

                    <td className="recap-student">
                      <strong>
                        {student.name}
                      </strong>

                      <span>
                        {student.className}
                      </span>
                    </td>

                    <td>
                      {isComplete
                        ? scores.pemilihanKata
                        : "—"}
                    </td>

                    <td>
                      {isComplete
                        ? scores.intonasi
                        : "—"}
                    </td>

                    <td>
                      {isComplete
                        ? scores.gestur
                        : "—"}
                    </td>

                    <td>
                      {isComplete
                        ? scores.isiPersuasi
                        : "—"}
                    </td>

                    <td className="recap-score">
                      {finalScore !== null
                        ? finalScore.toFixed(
                            2
                          )
                        : "—"}
                    </td>

                    <td>
                      {finalScore !== null ? (
                        <span className="status-badge completed">
                          {getPredicate(
                            finalScore
                          )}
                        </span>
                      ) : (
                        <span className="status-badge pending">
                          Belum Dinilai
                        </span>
                      )}
                    </td>
                  </tr>
                );
              }
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}