import React from 'react';
import './App.css';
import Navbar from './Component/Navbar';
import Dashboard from './Component/Dashboard';
import Form from './Component/Form';
import Status from './Component/Status';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/form' element={<Form />} />
          <Route path='/status' element={<Status />} />
        </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;
