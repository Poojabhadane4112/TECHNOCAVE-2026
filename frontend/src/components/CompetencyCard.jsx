function CompetencyCard({ name, score, description }) {
  return (
    <div className="competency-item">
      <div className="competency-header">
        <div>
          <strong>{name}</strong>
          <p>{description}</p>
        </div>

        <span className="competency-score">{score}%</span>
      </div>

      <div className="progress-background">
        <div
          className="progress-fill"
          style={{ width: `${score}%` }}
        ></div>
      </div>
    </div>
  );
}

export default CompetencyCard;