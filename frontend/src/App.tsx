import { useState, useEffect } from 'react'

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    // Appel à l'API du backend
    fetch('http://localhost:5000/api/hello')
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(error => console.error("Erreur de connexion:", error));
  }, [])

  return (
    <div>
      <h1>Mon App Full Stack</h1>
      <p>Message du serveur : <strong>{message}</strong></p>
    </div>
  )
}

export default App