"use client";

import { useEffect, useState } from "react";

import StudentSelector from "../components/StudentSelector";
import StudentNavigation from "../components/StudentNavigation";
import RubricCard from "../components/RubricCard";
import ScoreSummary from "../components/ScoreSummary";
import ClassRecap from "../components/ClassRecap";
import ImportStudents from "../components/ImportStudents";
import DashboardSummary from "../components/DashboardSummary";

import { students as defaultStudents } from "../data/students";
import { Student } from "../data/students";

type StudentScores = {
  pemilihanKata: number;
  intonasi: number;
  gestur: number;
  isiPersuasi: number;
};

const emptyScores: StudentScores = {
  pemilihanKata: 0,
  intonasi: 0,
  gestur: 0,
  isiPersuasi: 0,
};

const rubricData = [
  {
    title: "Pemilihan Kata",
    levels: [
      {
        score: 4,
        label: "Sangat Baik",
        description:
          "Kata yang digunakan tepat, jelas, variatif, dan sesuai dengan audiens.",
      },
      {
        score: 3,
        label: "Baik",
        description:
          "Kata cukup tepat dan mudah dipahami, dengan sedikit kekurangan.",
      },
      {
        score: 2,
        label: "Cukup",
        description:
          "Terdapat beberapa pilihan kata yang kurang tepat atau kurang efektif.",
      },
      {
        score: 1,
        label: "Perlu Bimbingan",
        description:
          "Pilihan kata sering kurang tepat sehingga mengganggu pemahaman.",
      },
    ],
  },

  {
    title: "Intonasi",
    levels: [
      {
        score: 4,
        label: "Sangat Baik",
        description:
          "Intonasi, volume, tempo, dan penekanan sangat efektif.",
      },
      {
        score: 3,
        label: "Baik",
        description:
          "Intonasi cukup jelas dan sesuai dengan isi pidato.",
      },
      {
        score: 2,
        label: "Cukup",
        description:
          "Variasi intonasi masih terbatas dan beberapa bagian kurang jelas.",
      },
      {
        score: 1,
        label: "Perlu Bimbingan",
        description:
          "Intonasi cenderung datar atau sulit didengar dan dipahami.",
      },
    ],
  },

  {
    title: "Gestur",
    levels: [
      {
        score: 4,
        label: "Sangat Baik",
        description:
          "Kontak mata, ekspresi, dan gerakan tubuh mendukung pesan secara efektif.",
      },
      {
        score: 3,
        label: "Baik",
        description:
          "Gestur cukup natural dan mendukung penyampaian pesan.",
      },
      {
        score: 2,
        label: "Cukup",
        description:
          "Gestur masih terbatas atau belum selalu sesuai dengan pesan.",
      },
      {
        score: 1,
        label: "Perlu Bimbingan",
        description:
          "Minim kontak mata, ekspresi, atau gerakan yang mendukung penyampaian.",
      },
    ],
  },

  {
    title: "Isi Persuasi",
    levels: [
      {
        score: 4,
        label: "Sangat Baik",
        description:
          "Argumen kuat, terstruktur, relevan, dan sangat meyakinkan audiens.",
      },
      {
        score: 3,
        label: "Baik",
        description:
          "Argumen cukup jelas, relevan, dan mampu meyakinkan audiens.",
      },
      {
        score: 2,
        label: "Cukup",
        description:
          "Argumen masih sederhana dan daya persuasinya belum konsisten.",
      },
      {
        score: 1,
        label: "Perlu Bimbingan",
        description:
          "Isi kurang terstruktur dan belum mampu meyakinkan audiens.",
      },
    ],
  },
];

const STUDENTS_STORAGE_KEY =
  "speak-score-students";

const SCORES_STORAGE_KEY =
  "speak-score-scores";

export default function Home() {
  const [students, setStudents] =
    useState<Student[]>(defaultStudents);

  const [selectedStudentId, setSelectedStudentId] =
    useState(defaultStudents[0].id);

  const [scoresByStudent, setScoresByStudent] =
    useState<Record<number, StudentScores>>({});

  const [scores, setScores] =
    useState<StudentScores>(emptyScores);

  const [savedMessage, setSavedMessage] =
    useState("");

  const [isLoaded, setIsLoaded] =
    useState(false);

  /*
   * ==========================================
   * MEMUAT DATA
   * ==========================================
   */

  useEffect(() => {
    try {
      const savedStudents =
        localStorage.getItem(
          STUDENTS_STORAGE_KEY
        );

      const savedScores =
        localStorage.getItem(
          SCORES_STORAGE_KEY
        );

      if (savedStudents) {
        const parsedStudents =
          JSON.parse(savedStudents);

        if (
          Array.isArray(parsedStudents) &&
          parsedStudents.length > 0
        ) {
          setStudents(parsedStudents);

          setSelectedStudentId(
            parsedStudents[0].id
          );
        }
      }

      if (savedScores) {
        const parsedScores =
          JSON.parse(savedScores);

        if (
          parsedScores &&
          typeof parsedScores === "object"
        ) {
          setScoresByStudent(
            parsedScores
          );
        }
      }
    } catch (error) {
      console.error(
        "Gagal memuat data:",
        error
      );
    }

    setIsLoaded(true);
  }, []);

  /*
   * ==========================================
   * SIMPAN DAFTAR SISWA
   * ==========================================
   */

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    localStorage.setItem(
      STUDENTS_STORAGE_KEY,
      JSON.stringify(students)
    );
  }, [students, isLoaded]);

  /*
   * ==========================================
   * SIMPAN NILAI
   * ==========================================
   */

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    localStorage.setItem(
      SCORES_STORAGE_KEY,
      JSON.stringify(
        scoresByStudent
      )
    );
  }, [
    scoresByStudent,
    isLoaded,
  ]);

  /*
   * ==========================================
   * SISWA AKTIF
   * ==========================================
   */

  const selectedStudentIndex =
    students.findIndex(
      (student) =>
        student.id ===
        selectedStudentId
    );

  const currentStudentIndex =
    selectedStudentIndex >= 0
      ? selectedStudentIndex
      : 0;

  const currentStudent =
    students[currentStudentIndex];

  /*
   * ==========================================
   * IMPORT SISWA
   * ==========================================
   */

  const handleImport = (
    importedStudents: Student[]
  ) => {
    setStudents(importedStudents);

    setSelectedStudentId(
      importedStudents[0].id
    );

    setScoresByStudent({});

    setScores({
      ...emptyScores,
    });

    setSavedMessage(
      `${importedStudents.length} siswa berhasil diimport.`
    );
  };

  /*
   * ==========================================
   * GANTI SISWA
   * ==========================================
   */

  const handleStudentChange = (
    studentId: number
  ) => {
    setSelectedStudentId(
      studentId
    );

    const savedScores =
      scoresByStudent[studentId];

    setScores(
      savedScores
        ? savedScores
        : { ...emptyScores }
    );

    setSavedMessage("");
  };

  /*
   * ==========================================
   * UPDATE NILAI
   * ==========================================
   */

  const updateScore = (
    aspect: keyof StudentScores,
    score: number
  ) => {
    setScores((current) => ({
      ...current,
      [aspect]: score,
    }));

    setSavedMessage("");
  };

  /*
   * ==========================================
   * SIMPAN NILAI
   * ==========================================
   */

  const saveCurrentStudent = () => {
    setScoresByStudent(
      (current) => ({
        ...current,
        [selectedStudentId]: {
          ...scores,
        },
      })
    );

    const student =
      students.find(
        (item) =>
          item.id ===
          selectedStudentId
      );

    setSavedMessage(
      `${student?.name ?? "Siswa"} berhasil dinilai. Data tersimpan otomatis.`
    );
  };

  /*
   * ==========================================
   * TOMBOL SIMPAN & BERIKUTNYA
   * ==========================================
   */

  const handleSaveAndNext = () => {
    /*
     * Simpan nilai siswa saat ini
     */
    setScoresByStudent(
      (current) => ({
        ...current,
        [selectedStudentId]: {
          ...scores,
        },
      })
    );

    /*
     * Cari siswa berikutnya
     */
    const nextIndex =
      currentStudentIndex + 1;

    if (
      nextIndex >=
      students.length
    ) {
      setSavedMessage(
        "Penilaian siswa terakhir berhasil disimpan. Semua siswa telah dilewati."
      );

      return;
    }

    const nextStudent =
      students[nextIndex];

    /*
     * Pindah ke siswa berikutnya
     */
    setSelectedStudentId(
      nextStudent.id
    );

    /*
     * Tampilkan nilai yang sudah
     * tersimpan jika sebelumnya pernah
     * dinilai.
     */
    const nextScores =
      scoresByStudent[
        nextStudent.id
      ];

    setScores(
      nextScores
        ? nextScores
        : { ...emptyScores }
    );

    setSavedMessage(
      `${currentStudent?.name ?? "Siswa"} tersimpan. Berikutnya: ${nextStudent.name}`
    );

    /*
     * Scroll ke bagian atas penilaian
     */
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /*
   * ==========================================
   * SISWA SEBELUMNYA
   * ==========================================
   */

  const handlePrevious = () => {
    if (
      currentStudentIndex <= 0
    ) {
      return;
    }

    const previousStudent =
      students[
        currentStudentIndex - 1
      ];

    setSelectedStudentId(
      previousStudent.id
    );

    const previousScores =
      scoresByStudent[
        previousStudent.id
      ];

    setScores(
      previousScores
        ? previousScores
        : { ...emptyScores }
    );

    setSavedMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /*
   * ==========================================
   * SISWA BERIKUTNYA
   * ==========================================
   */

  const handleNext = () => {
    if (
      currentStudentIndex >=
      students.length - 1
    ) {
      return;
    }

    const nextStudent =
      students[
        currentStudentIndex + 1
      ];

    setSelectedStudentId(
      nextStudent.id
    );

    const nextScores =
      scoresByStudent[
        nextStudent.id
      ];

    setScores(
      nextScores
        ? nextScores
        : { ...emptyScores }
    );

    setSavedMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /*
   * ==========================================
   * RENDER
   * ==========================================
   */

  return (
    <main>
      <div className="app-container">

        {/* HEADER */}

        <header className="app-header">
          <div className="brand">

            <div className="school-logo-wrapper">
              <img
                src="/school-logo.jpg"
                alt="Logo sekolah"
                className="school-logo"
              />
            </div>

            <div className="brand-divider" />

            <div className="brand-mark">
              S
            </div>

            <div className="brand-text">
              <h1>
                Speak Score
              </h1>

              <p>
                Public Speaking Assessment
              </p>
            </div>

          </div>

          <div className="header-label">
            Assessment Tool
          </div>
        </header>

        {/* INTRO */}

        <section className="page-intro">
          <h2>
            Student Assessment
          </h2>

          <p>
            Evaluate public speaking performance
            across four key competencies.
          </p>
        </section>

        {/* IMPORT */}

        <ImportStudents
          onImport={handleImport}
        />

        {/* DASHBOARD */}

        <DashboardSummary
          students={students}
          scoresByStudent={
            scoresByStudent
          }
        />

        {/* SELECTOR */}

        <StudentSelector
          students={students}
          selectedStudentId={
            selectedStudentId
          }
          onStudentChange={
            handleStudentChange
          }
        />

        {/* NAVIGASI */}

        {currentStudent && (
          <StudentNavigation
            currentIndex={
              currentStudentIndex
            }
            totalStudents={
              students.length
            }
            studentName={
              currentStudent.name
            }
            onPrevious={
              handlePrevious
            }
            onNext={
              handleNext
            }
            onSaveAndNext={
              handleSaveAndNext
            }
            canGoPrevious={
              currentStudentIndex >
              0
            }
            canGoNext={
              currentStudentIndex <
              students.length - 1
            }
          />
        )}

        {/* RUBRIK */}

        <section className="rubric-section">

          <div className="section-heading">

            <h3>
              Assessment Rubric
            </h3>

            <span>
              4 criteria · Scale 1–4
            </span>

          </div>

          <div className="rubric-grid">

            {rubricData.map(
              (
                rubric,
                index
              ) => {

                const aspect =
                  [
                    "pemilihanKata",
                    "intonasi",
                    "gestur",
                    "isiPersuasi",
                  ][index] as keyof StudentScores;

                return (
                  <RubricCard
                    key={
                      rubric.title
                    }
                    number={
                      index + 1
                    }
                    title={
                      rubric.title
                    }
                    levels={
                      rubric.levels
                    }
                    selectedScore={
                      scores[aspect]
                    }
                    onScoreChange={(
                      score
                    ) =>
                      updateScore(
                        aspect,
                        score
                      )
                    }
                  />
                );
              }
            )}

          </div>

        </section>

        {/* HASIL NILAI */}

        <ScoreSummary
          scores={[
            scores.pemilihanKata,
            scores.intonasi,
            scores.gestur,
            scores.isiPersuasi,
          ]}
          onSave={
            saveCurrentStudent
          }
        />

        {/* PESAN */}

        {savedMessage && (
          <div className="saved-message">
            ✓ {savedMessage}
          </div>
        )}

        {/* REKAP */}

        <ClassRecap
          students={
            students
          }
          scoresByStudent={
            scoresByStudent
          }
        />

      </div>
    </main>
  );
}