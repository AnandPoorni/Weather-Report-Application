import Weather from "./components/Weather";

export default function App() {
  return (
    <main className="page">
      <div className="page-glow page-glow-one" />
      <div className="page-glow page-glow-two" />
      <Weather />
      <footer className="page-footer">A little forecast goes a long way <span>☀</span></footer>
    </main>
  );
}
