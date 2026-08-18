type ScoreSummaryProps = {
  scores: number[];
  onSave: () => void;
};

export default function ScoreSummary({
  scores,
  onSave,
}: ScoreSummaryProps) {
  const totalScore = scores.reduce(
    (total, score) => total + score,
    0
  );

  const maxScore = scores.length * 4;

  const isComplete = scores.every(
    (score) => score > 0
  );

  const finalScore = isComplete
    ? (totalScore / maxScore) * 100
    : 0;

  const getPredicate = () => {
    if (!isComplete) {
      return "Belum Lengkap";
    }

    if (finalScore >= 90) {
      return "Sangat Baik";
    }

    if (finalScore >= 80) {
      return "Baik";
    }

    if (finalScore >= 70) {
      return "Cukup";
    }

    return "Perlu Bimbingan";
  };

  return (
    <section className="score-summary">
      <div className="score-summary-info">
        <div className="score-summary-label">
          Assessment Result
        </div>

        <div className="score-summary-title">
          Nilai Akhir
        </div>

        <div className="score-summary-note">
          {isComplete
            ? `Total skor ${totalScore} dari ${maxScore} poin`
            : "Lengkapi seluruh aspek penilaian"}
        </div>
      </div>

      <div className="score-value-wrapper">
        <div className="score-value">
          <div className="score-number">
            {isComplete
              ? finalScore.toFixed(2)
              : "—"}
          </div>

          <div className="score-max">
            {isComplete
              ? "FINAL SCORE"
              : "NOT COMPLETE"}
          </div>
        </div>

        <div
          className={`score-predicate ${
            !isComplete
              ? "score-incomplete"
              : ""
          }`}
        >
          {getPredicate()}
        </div>

        <button
          type="button"
          onClick={onSave}
          disabled={!isComplete}
          className="save-button"
        >
          Simpan Penilaian
        </button>
      </div>
    </section>
  );
}