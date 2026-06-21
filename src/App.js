import './App.css';
import About from './components/About';
import Scramble from './components/Scramble';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <i style={{ paddingRight: "9vw" }}><Scramble text="Hello There..." /></i>
        <i> <Scramble text="I'm Khalid Rashid" /></i>
      </header>

      <div className="Second-line">
        <Scramble text="A software engineer with a passion for building innovative and efficient solutions." />
      </div>

      {/* I can do this */}
      {/* and this */}
      {/* click here for a different experience */}

      <div>
        <About/>
      </div>
    </div>
  );
}

export default App;
