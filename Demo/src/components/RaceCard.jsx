import { Link } from "react-router-dom";

function RaceCard({ race }) {

  return (

    <div className="race-card">

      <div className="race-image">

        <img
          src={race.image}
          alt={race.name}
        />

      </div>

      <div className="race-info">

        <h2>{race.name}</h2>

        <p>
           {race.location}
        </p>

        <p>
           {race.date}
        </p>

        <p className="price">
          Starting from ₹{race.price}
        </p>

        <Link to={`/booking/${race.id}`} className="book-btn">
          Book Ticket
        </Link>

      </div>

    </div>

  );
}

export default RaceCard;