import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // Récupérer la date et l'heure
  const currentDate = new Date().toLocaleString();

  // Variable JSX
  const subtitle = <h2>✨ Ceci est mon premier composant React ✨</h2>;

  return (
    <div>
      <header>
        <h1>Bienvenue dans mon premier projet React 🚀</h1>
      </header>
      <main>
        <p>Nous sommes le : {currentDate}</p>
        {subtitle}
        <section>
          <img src={reactLogo} alt="Logo React" width={100} />
          <p>
            Ceci est une photo du logo React. React est une bibliothèque JavaScript pour construire des interfaces utilisateur.
          </p>
        </section>
        <section>
          <h3>À propos de ce projet</h3>
          <p>
            Ce projet est un exemple simple pour découvrir les bases de React, y compris les composants, le JSX et la gestion de l'état.
          </p>
        </section>
      </main>
      <footer>
        <p>&copy; 2025 Mon premier projet React</p>
      </footer>
    </div>
  )
}

export default App