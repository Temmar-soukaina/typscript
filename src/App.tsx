import { useState } from 'react';
import { Car } from './types/vehicle';
import './App.css';

function App() {
  const [output, setOutput] = useState<string[]>([]);

  const demoVehicle = () => {
    const messages: string[] = [];
    
    // Create an instance of Car
    const myCar = new Car("Toyota", "Camry", 2023);
    
    messages.push(`Created car: ${myCar.year} ${myCar.make} ${myCar.model}`);
    
    // Call the start method
    myCar.start();
    messages.push("Called start() method - check browser console for output");
    
    setOutput(messages);
  };

  const clearOutput = () => {
    setOutput([]);
  };

  return (
    <div className="App">
      <h1>Vehicle Interface Demo</h1>
      <div className="card">
        <button onClick={demoVehicle}>
          Run Vehicle Demo
        </button>
        <button onClick={clearOutput} style={{ marginLeft: '10px' }}>
          Clear Output
        </button>
        
        {output.length > 0 && (
          <div className="output">
            <h3>Output:</h3>
            {output.map((message, index) => (
              <p key={index}>{message}</p>
            ))}
          </div>
        )}
      </div>
      
      <div className="info">
        <h3>What's happening:</h3>
        <ul>
          <li>✅ Vehicle interface defined with make, model, year, and start()</li>
          <li>✅ Car class implements Vehicle interface</li>
          <li>✅ Constructor initializes properties</li>
          <li>✅ start() method logs "Car engine started"</li>
          <li>✅ Instance created and method called</li>
        </ul>
      </div>
    </div>
  );
}

export default App;