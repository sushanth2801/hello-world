import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import CompA from './ComponentA.jsx';
import CompB from './ComponentB.jsx';
import CompC from './ComponentC.jsx';

function Navigation() {
    const navigate = useNavigate();

    return (
        <div>
            <button onClick={() => navigate('/a')}>Component A</button>
            <button onClick={() => navigate('/b')}>Component B</button>
            <button onClick={() => navigate('/c')}>Component C</button>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Navigation />

            <div className="MasterCard">
                <Routes>
                    <Route path="/" element={<h1>Welcome! Select a component.</h1>} />
                    <Route path="/a" element={<CompA />} />
                    <Route path="/b" element={<CompB />} />
                    <Route path="/c" element={<CompC />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;