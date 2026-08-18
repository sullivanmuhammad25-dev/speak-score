"use client";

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

type DashboardSummaryProps = {
  students: Student[];
  scoresByStudent: Record<number, StudentScores>;
};

export default function DashboardSummary({
  students,
  scoresByStudent,
}: DashboardSummaryProps) {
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

  const completedStudents =
    students.filter(
      (student) =>
        scoresByStudent[student.id]
    );

  const totalStudents =
    students.length;

  const completedCount =
    completedStudents.length;

  const pendingCount =
    totalStudents - completedCount;

  const completionPercentage =
    totalStudents > 0
      ? Math.round(
          (completedCount /
            totalStudents) *
            100
        )
      : 0;

  const scoreList =
    completedStudents.map(
      (student) =>
        getFinalScore(
          scoresByStudent[student.id]
        )
    );

  const average =
    scoreList.length > 0
      ? scoreList.reduce(
          (total, score) =>
            total + score,
          0
        ) / scoreList.length
      : 0;

  const highest =
    scoreList.length > 0
      ? Math.max(...scoreList)
      : 0;

  const lowest =
    scoreList.length > 0
      ? Math.min(...scoreList)
      : 0;

  const className =
    students[0]?.className ||
    "Belum ada kelas";

  return (
    <section className="dashboard-summary">

      {/* ================================
          HEADER DASHBOARD
          ================================ */}

      <div className="dashboard-heading">

        <div className="dashboard-heading-text">

          <div className="dashboard-title-row">
            <span className="dashboard-eyebrow">
              CLASS OVERVIEW
            </span>

            <span className="dashboard-live">
              LIVE
            </span>
          </div>

          <h2>
            {className}
          </h2>

          <p>
            Public Speaking Assessment
          </p>

        </div>

        <div className="dashboard-completion">

          <div className="dashboard-completion-ring">
            <strong>
              {completionPercentage}%
            </strong>
          </div>

          <div className="dashboard-completion-info">

            <span>
              Assessment
            </span>

            <strong>
              {completedCount} /{" "}
              {totalStudents}
            </strong>

            <small>
              siswa selesai
            </small>

          </div>

        </div>

      </div>

      {/* ================================
          STATISTIK UTAMA
          ================================ */}

      <div className="dashboard-stats">

        {/* TOTAL SISWA */}

        <div className="dashboard-stat">

          <span className="dashboard-stat-label">
            TOTAL SISWA
          </span>

          <strong className="dashboard-stat-value">
            {totalStudents}
          </strong>

          <span className="dashboard-stat-note">
            siswa terdaftar
          </span>

        </div>

        {/* SUDAH DINILAI */}

        <div className="dashboard-stat">

          <span className="dashboard-stat-label">
            SUDAH DINILAI
          </span>

          <strong className="dashboard-stat-value dashboard-value-success">
            {completedCount}
          </strong>

          <span className="dashboard-stat-note dashboard-note-success">
            penilaian selesai
          </span>

        </div>

        {/* BELUM DINILAI */}

        <div className="dashboard-stat">

          <span className="dashboard-stat-label">
            BELUM DINILAI
          </span>

          <strong className="dashboard-stat-value">
            {pendingCount}
          </strong>

          <span className="dashboard-stat-note">
            menunggu penilaian
          </span>

        </div>

        {/* RATA-RATA */}

        <div className="dashboard-stat dashboard-stat-highlight">

          <span className="dashboard-stat-label">
            RATA-RATA KELAS
          </span>

          <strong className="dashboard-stat-value dashboard-average">
            {average > 0
              ? average.toFixed(2)
              : "—"}
          </strong>

          <span className="dashboard-stat-note">
            dari siswa yang dinilai
          </span>

        </div>

      </div>

      {/* ================================
          PROGRESS PENILAIAN
          ================================ */}

      <div className="dashboard-progress">

        <div className="dashboard-progress-header">

          <div>

            <span>
              Progress Penilaian
            </span>

            <small>
              Tingkat penyelesaian assessment
            </small>

          </div>

          <strong>
            {completedCount} dari{" "}
            {totalStudents}
          </strong>

        </div>

        <div className="dashboard-progress-track">

          <div
            className="dashboard-progress-fill"
            style={{
              width: `${completionPercentage}%`,
            }}
          />

        </div>

        <div className="dashboard-progress-footer">

          <span>
            {pendingCount > 0
              ? `${pendingCount} siswa belum dinilai`
              : "Semua siswa sudah dinilai"}
          </span>

          <strong>
            {completionPercentage}%
          </strong>

        </div>

      </div>

      {/* ================================
          PERFORMANCE
          ================================ */}

      <div className="dashboard-performance">

        {/* NILAI TERTINGGI */}

        <div className="performance-item">

          <span>
            Nilai Tertinggi
          </span>

          <strong>
            {highest > 0
              ? highest.toFixed(2)
              : "—"}
          </strong>

        </div>

        <div className="performance-divider" />

        {/* RATA-RATA */}

        <div className="performance-item">

          <span>
            Rata-rata
          </span>

          <strong>
            {average > 0
              ? average.toFixed(2)
              : "—"}
          </strong>

        </div>

        <div className="performance-divider" />

        {/* NILAI TERENDAH */}

        <div className="performance-item">

          <span>
            Nilai Terendah
          </span>

          <strong>
            {lowest > 0
              ? lowest.toFixed(2)
              : "—"}
          </strong>

        </div>

      </div>

    </section>
  );
}