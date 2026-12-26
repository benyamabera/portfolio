import { profile, projects } from "./data/portfolio";

function App() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>{profile.headline}</h1>
      <p>{profile.label}</p>
      <ul>
        {projects.map((project) => (
          <li key={project.id}>{project.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
