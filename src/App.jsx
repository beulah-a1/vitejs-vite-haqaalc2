import { useState } from 'react';
import Home from './pages/Home';
import Login from './pages/Login';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return <>{loggedIn ? <Home /> : <Login onLogin={setLoggedIn} />}</>;
}

export default App;
