import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      <section className="hero">

        <div className="hero-content">

          <h1>
            EXPERIENCE
            <br />
            FORMULA 1
          </h1>

          <p>
            Feel the speed. Experience the race.
          </p>

          <Link to="/races" className="hero-btn">
            Explore Races
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;