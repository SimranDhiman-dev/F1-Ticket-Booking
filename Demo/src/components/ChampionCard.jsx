function ChampionCard({ racer }) {
  return (
    <div className="champion-card">

      <div className="champion-image">
        <img src={racer.image} alt={racer.name} />

        

        <div className="champion-badge">
           WORLD CHAMPION
        </div>

        <div className="champion-number">
          {racer.number}
        </div>
      </div>

      <div className="champion-info">
        <p className="champion-year">{racer.year} CHAMPION</p>

        <h2>{racer.name}</h2>

        <p className="champion-description">
          {racer.description}
        </p>

        <div className="champion-line"></div>

        <p className="champion-quote">
          "{racer.quote}"
        </p>
      </div>

    </div>
  );
}

export default ChampionCard;