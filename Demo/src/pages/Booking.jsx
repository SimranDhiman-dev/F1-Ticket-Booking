import { useParams, useNavigate } from "react-router-dom";
import { useReducer } from "react";



const initialState = {
  name: "",
  email: "",
  tickets: 1
};



function reducer(state, action) {

  switch (action.type) {

    case "SET_NAME":
      return {
        ...state,
        name: action.payload
      };

    case "SET_EMAIL":
      return {
        ...state,
        email: action.payload
      };

    case "SET_TICKETS":
      return {
        ...state,
        tickets: action.payload
      };

    default:
      return state;
  }
}


function Booking() {

  const { id } = useParams();

  const navigate = useNavigate();
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  function handleSubmit(e) {

    e.preventDefault();

    if (!state.name || !state.email) {

      alert("Please fill all details");

      return;
    }


    navigate("/confirmation", {

      state: {

        name: state.name,
        email: state.email,
        tickets: state.tickets,
        raceId: id
      }

    });

  }


  return (

    <div className="booking-page">

      <div className="booking-box">

        <h1>
          Book Your F1 Ticket
        </h1>

        <p>
          Race ID: {id}
        </p>

        <form onSubmit={handleSubmit}>

          <label>
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            value={state.name}
            onChange={(e) =>
              dispatch({
                type: "SET_NAME",
                payload: e.target.value
              })
            }
          />


          <label>
            Email
          </label>


          <input
            type="email"
            placeholder="Enter your email"
            value={state.email}
            onChange={(e) =>
              dispatch({
                type: "SET_EMAIL",
                payload: e.target.value
              })
            }
          />

          <label>
            Number of Tickets
          </label>

          <input
            type="number"
            min="1"
            value={state.tickets}
            onChange={(e) =>
              dispatch({
                type: "SET_TICKETS",
                payload: Number(e.target.value)
              })
            }
          />

          <button type="submit">
            Confirm Booking
          </button>


        </form>

      </div>

    </div>

  );
}


export default Booking;