import { useState } from "react";
import axios from "axios";
import { CloudSun, MapPin, ThermometerSun, Cloud } from "lucide-react";

const API_URL = "https://api.weatherapi.com/v1/current.json";
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

export default function Weather() {
  const [city, setCity] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getReport = async (event) => {
    event.preventDefault();
    const cityName = city.trim();

    if (!cityName) {
      setError("Please enter a city name.");
      setReport(null);
      return;
    }
    if (!API_KEY || API_KEY.includes("your_")) {
      setError("Please add your WeatherAPI key in the .env file.");
      setReport(null);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await axios.get(
        API_URL,
        { params: { key: API_KEY, q: cityName, aqi: "yes" } }
      );
      setReport(response.data);
    } catch (err) {
      setReport(null);
      if (err.response?.data?.error?.code === 1006) {
        setError("City not found. Please check the spelling and try again.");
      } else if (
        err.response?.data?.error?.code === 2006 ||
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {
        setError("Invalid or inactive API key. Check your key and try again.");
      } else {
        setError("Unable to get the weather report. Please check your internet connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="weather-card">
      <div className="brand-row">
        <div className="brand-icon"><CloudSun size={25} /></div>
        <span>SKY<span className="brand-accent">CHECK</span></span>
        <span className="live-pill"><span /> LIVE WEATHER</span>
      </div>

      <div className="heading">
        <p className="overline">YOUR CITY, YOUR FORECAST</p>
        <h1>Weather <span>Report</span></h1>
        <p className="subtitle">I can give you a weather report about your city!</p>
      </div>

      <form className="search-form" onSubmit={getReport}>
        <label htmlFor="city">Enter city name</label>
        <div className="input-row">
          <div className="input-wrap">
            <MapPin size={19} />
            <input
              id="city"
              type="text"
              placeholder="e.g. Bengaluru, Chennai, London"
              value={city}
              onChange={(event) => setCity(event.target.value)}
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? <><span className="spinner" /> Loading</> : "Get Report"}
          </button>
        </div>
      </form>

      {error && <div className="error-box" role="alert">{error}</div>}

      {report ? (
        <section className="report" aria-live="polite">
          <div className="report-title">
            <div>
              <p className="result-label">WEATHER RESULT</p>
              <h2>{report.location.name}, {report.location.country}</h2>
            </div>
            <div className="weather-symbol"><Cloud size={28} /></div>
          </div>
          <div className="result-grid">
            <article className="result-item">
              <div className="result-icon"><CloudSun size={19} /></div>
              <span>Weather</span>
              <strong className="capitalize">{report.current.condition.text}</strong>
            </article>
            <article className="result-item">
              <div className="result-icon"><ThermometerSun size={19} /></div>
              <span>Temperature</span>
              <strong>{Math.round(report.current.temp_c)}°C</strong>
            </article>
            <article className="result-item result-description">
              <div className="result-icon"><Cloud size={19} /></div>
              <span>Description</span>
              <strong className="capitalize">{report.current.condition.text}</strong>
            </article>
          </div>
          <p className="updated-note">Current conditions · Feels like {Math.round(report.current.feelslike_c)}°C</p>
        </section>
      ) : (
        !error && (
          <div className="empty-state">
            <div className="empty-illustration"><CloudSun size={34} /></div>
            <div>
              <strong>Your weather report will appear here</strong>
              <p>Search for a city to see its current conditions.</p>
            </div>
          </div>
        )
      )}
      <div className="card-bottom"><span>☀</span> Stay prepared. Enjoy your day.</div>
    </section>
  );
}
