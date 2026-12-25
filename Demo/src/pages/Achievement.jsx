import ChampionCard from "../components/ChampionCard";


function Achievements() {

  const champions = [
    {
      name: "MAX VERSTAPPEN",
      year: "2024",
      number: "01",
      image: "/images/Max Verstappen.jpeg",
      description:
        "A legendary performance that secured another world championship.",
      quote:
        "Winning is about pushing beyond your limits."
    },

    {
      name: "LEWIS HAMILTON",
      year: "2020",
      number: "44",
      image: "/images/Lewis Hamilton.jpeg",
      description:
        "One of the most successful championship journeys in racing history.",
      quote:
        "The harder you work, the luckier you get."
    },

    {
      name: "CHARLES LECLERC",
      year: "2025",
      number: "16",
      image: "/images/Charles Leclerc.jpeg",
      description:
        "A remarkable championship journey filled with speed and determination.",
      quote:
        "Never stop believing in the impossible."
    }
  ];

  return (
    <section className="achievements">

      
      <div className="speed-line line1"></div>
      <div className="speed-line line2"></div>
      <div className="speed-line line3"></div>

      <div className="achievement-heading">

        <p className="small-title">
          OUR LEGENDS
        </p>

        <h1>
          WORLD <span>CHAMPIONS</span>
        </h1>


        <p className="heading-description">
          Meet the racers who made history on the world's greatest tracks.
        </p>

      </div>

      <div className="champions-container">

        {champions.map((racer, index) => (
          <ChampionCard
            racer={racer}
            key={index}
          />
        ))}

      </div>

    </section>
  );
}

export default Achievements;