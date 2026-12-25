import RaceCard from "../components/RaceCard";

function Races() {

  const races = [
    {
      id: 1,
      name: "Bahrain Grand Prix",
      location: "Bahrain International Circuit",
      date: "March 2027",
      price: 5000,
      image: "images/Bahrain.jpeg"
    },

    {
      id: 2,
      name: "Monaco Grand Prix",
      location: "Monte Carlo, Monaco",
      date: "May 2027",
      price: 8500,
      image: "images/monaco.jpeg"
    },

    {
      id: 3,
      name: "British Grand Prix",
      location: "Silverstone Circuit",
      date: "July 2027",
      price: 6500,
      image: "images/Silverstone.jpeg"
    },

    {
      id: 4,
      name: "Italian Grand Prix",
      location: "Monza, Italy",
      date: "September 2027",
      price: 7000,
      image: "images/italian.jpeg"
    }
  ];

  return (
    <div className="races-page">

      <h1>F1 GRAND PRIX</h1>

      <p className="subtitle">
        Choose your race and book your tickets
      </p>

      <div className="race-container">

        {races.map((race) => (
          <RaceCard
            key={race.id}
            race={race}
          />
        ))}

      </div>

    </div>
  );
}

export default Races;