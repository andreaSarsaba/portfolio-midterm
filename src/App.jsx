import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Reflection from "./components/Reflection";
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Home />
        <Skills />
        <Projects />
        <Reflection />
      </main>
    </div>
  );
}

export default App;