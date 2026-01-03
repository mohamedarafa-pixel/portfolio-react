import Home from "./components/home.jsx";
import Projects from "./components/projects.jsx";
import Skills from "./components/skills.jsx";
import Contact from "./components/contact.jsx";
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Home />
      <Projects />
      <Skills />
      <Contact />
    </div>  
  )
};
export default App;