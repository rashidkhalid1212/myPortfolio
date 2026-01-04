import './App.css';
import About from './components/About';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <i style={{paddingRight: "9vw"}}>Hello There,</i>
        <i> I'm Khalid Rashid</i>
      </header>

      <div>
        <About/>
      </div>
    </div>
  );
}

export default App;
