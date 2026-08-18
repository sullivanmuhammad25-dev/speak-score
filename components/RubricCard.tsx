"use client";

type RubricLevel = {
  score: number;
  label: string;
  description: string;
};

type RubricCardProps = {
  title: string;
  number: number;
  levels: RubricLevel[];
  selectedScore: number;
  onScoreChange: (score: number) => void;
};

export default function RubricCard({
  title,
  number,
  levels,
  selectedScore,
  onScoreChange,
}: RubricCardProps) {
  const selectedLevel = levels.find(
    (level) => level.score === selectedScore
  );

  return (
    <section className="rubric-card">
      <div className="rubric-card-header">
        <div className="rubric-title-wrapper">
          <div className="rubric-number">
            {String(number).padStart(2, "0")}
          </div>

          <div className="rubric-title">
            {title}
          </div>
        </div>

        <div
          className={`rubric-selected ${
            selectedScore > 0 ? "active" : ""
          }`}
        >
          {selectedScore > 0 ? selectedScore : "—"}
        </div>
      </div>

      <div className="rubric-options">
        {levels.map((level) => (
          <button
            key={level.score}
            type="button"
            className={`rubric-option ${
              selectedScore === level.score
                ? "selected"
                : ""
            }`}
            onClick={() => onScoreChange(level.score)}
          >
            <span className="rubric-score">
              {level.score}
            </span>

            <span className="rubric-label">
              {level.label}
            </span>
          </button>
        ))}
      </div>

      <div className="rubric-description">
        {selectedLevel
          ? selectedLevel.description
          : "Pilih salah satu tingkat penilaian."}
      </div>
    </section>
  );
}