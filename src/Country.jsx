import { useEffect, useState } from "react";
import "./Country.css";

export default function Country() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(false);

  useEffect(() => {
    async function fetchCountries() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          "https://xcountries-backend.labs.crio.do/all",
        );
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        setCountries(data);
        return data;
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    fetchCountries();
  }, [retry]);

  return (
    <div className="country-container">
      <h1>Country component</h1>
      <div className="countries">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>
            Error: {error.message}{" "}
            <button onClick={() => setRetry(!retry)}>retry</button>
          </p>
        ) : (
          countries
            .map((c) => {
              return (
                <CountryCard
                  key={c.alpha2Code}
                  name={c.name}
                  img={c.flag}
                />
              );
            })
        )}
      </div>
    </div>
  );
}

function CountryCard({ key, name, img }) {
  return (
    <div className="country-card" key={key}>
      <img src={img} alt={name} className="country-flag" />
      <h4>{name}</h4>
    </div>
  );
}
