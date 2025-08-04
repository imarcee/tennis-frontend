import React, { useEffect, useState } from 'react';

function App() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    fetch('https://tennis-backend.onrender.com/api/tennis')
      .then(res => res.json())
      .then(data => setMatches(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Live Tennis Matches (Set 3 Flag)</h1>
      <ul>
        {matches.map((match, i) => (
          <li key={i} className="mb-3 border p-2 rounded">
            <p><strong>{match.players.join(' vs ')}</strong></p>
            <p>Scores: {match.scores.join(' | ')}</p>
            {match.inSet3 && <p className="text-red-600 font-bold">⚠️ Match is in Set 3</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;