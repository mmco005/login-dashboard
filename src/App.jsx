import { useState } from 'react';
import './App.css';

// Component Architecture: Reusable Input [cite: 42]
const InputField = ({ label, type, value, onChange }) => (
  <div className="input-group">
    <label>{label}</label>
    <input type={type} value={value} onChange={onChange} />
  </div>
);

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault(); // [cite: 47]
    // Mock Auth Check [cite: 43]
    if (email === "user@pink.com" && password === "1234") {
      setIsLoggedIn(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div className="app-container">
      {/* Conditional Rendering [cite: 44, 47] */}
      {isLoggedIn ? (
        <div className="card">
          <h2>Welcome, Analyst!</h2>
          <p>You have accessed the SkyLine Gateway.</p>
          <button onClick={() => setIsLoggedIn(false)}>Logout</button>
        </div>
      ) : (
        <form 
          onSubmit={handleLogin} 
          [cite_start]className={`card ${error ? 'border-red' : 'border-gray'}`} // Template Literal [cite: 47]
        >
          <h2>Project Gatekeeper</h2>
          <InputField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <InputField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="error-msg">Login Failed. Check credentials.</p>}
          <button type="submit">Enter Dashboard</button>
        </form>
      )}
    </div>
  );
};

export default App;