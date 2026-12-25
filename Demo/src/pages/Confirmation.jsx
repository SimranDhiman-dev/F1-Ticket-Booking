import { Link, useLocation } from "react-router-dom";

function Confirmation() {

  const location = useLocation();

  const booking = location.state;

  return (

    <div className="confirmation-page">

      <div className="confirmation-box">

        <h1>
          ✅ Booking Confirmed!
        </h1>

        {booking ? (

          <>

            <p>
              <strong>Name:</strong> {booking.name}
            </p>

            <p>
              <strong>Email:</strong> {booking.email}
            </p>

            <p>
              <strong>Tickets:</strong> {booking.tickets}
            </p>

            <p>
              <strong>Race ID:</strong> {booking.raceId}
            </p>

          </>

        ) : (

          <p>
            No booking information found.
          </p>

        )}

        <Link to="/races" className="back-btn" >
          Browse More Races
        </Link>

      </div>

    </div>

  );
}

export default Confirmation;