import React from 'react';
import logo from './logo.svg';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import AgentComponent from './components/AgentComponent';
import AgentLoginComponent from './components/AgentLoginComponent';
import AgentDashboardComponent from './components/AgentDashboardComponent';

function App() {
    return (
      <Router>
        <div className="App">
          <header className="App-header">
            <Routes>
              <Route path="/" element={<AgentComponent />} />
              <Route path="/login" element={<AgentLoginComponent />} />
              <Route path="/dashboard" element={<AgentDashboardComponent />} />
            </Routes>
          </header>
        </div>
      </Router>
  );
}

export default App;
