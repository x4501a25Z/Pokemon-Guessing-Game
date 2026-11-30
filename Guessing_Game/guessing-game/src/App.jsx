import { useEffect, useState } from 'react'
import { fetchPokemonNames, fetchRandomPokemon, formatPokemonName, normalizePokemonName } from './services/PokeAPI'
import HintCard from './components/HintCard'
// import StartMenu from './components/StartMenu'
import './App.css'
// 1. Render the start menu page everytime the page is loaded (possibly let the user leave mid-game and join back where they were?)


function App() {
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState(null);
  const [guess, setGuess] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  // This const makes sure the hint level is initialized to 0 so it actually starts the game on the first hint
  const [hintLevel, setHintLevel] = useState(0); 
  const [gameStarted, setGameStarted] = useState(false); // Controls which screen shows
  const [score, setScore] = useState(0);
  const [highestScore, setHighestScore] = useState(0);
  const [message, setMessage] = useState("");
  const [pokemonNames, setPokemonNames] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const saveGameState = () => {
    const state = {
      gameStarted,
      pokemon,
      hintLevel,
      isCorrect,
      isGameOver,
      guess,
      score
    };
    localStorage.setItem('pokeGuessState', JSON.stringify(state));
    localStorage.setItem('pokeGuessHighest', highestScore.toString());
  };

  const startNewRound = async () => {
    try {
      setPokemon(null); // Shows loading state
      setIsCorrect(false); // Reset reveal
      setIsGameOver(false);
      setHintLevel(0); // Back to first hint
      setGuess(''); // Clear input
      setError(null);
      setMessage(''); // Clear message
      const data = await fetchRandomPokemon();
      setPokemon(data);
    } catch (err) {
      setError('Failed to find a new Pokémon.');
    }
  };

  const exitToMenu = () => {
    setGameStarted(false);
    // Keep all other state for resuming
  };

  const startGame = async () => {
    setGameStarted(true);
    if (!pokemon) {
      await startNewRound();
    }
  };

  useEffect(() => {
    const loadPokemonNames = async () => {
      try {
        const names = await fetchPokemonNames();
        setPokemonNames(names);
      } catch (error) {
        console.error('Could not load Pokémon suggestions:', error);
      }
    };

    loadPokemonNames();

    const saved = localStorage.getItem('pokeGuessState');
    const savedHighest = localStorage.getItem('pokeGuessHighest');
    if (savedHighest) setHighestScore(parseInt(savedHighest));
    if (saved) {
      const state = JSON.parse(saved);
      setGameStarted(state.gameStarted);
      setPokemon(state.pokemon);
      setHintLevel(state.hintLevel);
      setIsCorrect(state.isCorrect);
      setIsGameOver(state.isGameOver);
      setGuess(state.guess);
      setScore(state.score || 0);
    } else {
      const loadGame = async () => {
        try {
          const data = await fetchRandomPokemon();
          setPokemon(data);
        } catch (error) {
          setError("Wild Pokémon fled! Please refresh.");
        }
      };
      loadGame();
    }
  }, []);

  useEffect(() => {
    saveGameState();
  }, [gameStarted, pokemon, hintLevel, isCorrect, isGameOver, guess, score]);

  // If game hasn't started, show the Start Menu
  if (!gameStarted) {
    return (
      <div className="start-menu">
        <div className="menu-content">
          <h1>PokéGuess</h1>
          <p>Can you identify the Pokémon before the hints run out?</p>
          <button className="start-btn" onClick={startGame}>
            START GAME
          </button>
        </div>
      </div>
    );
  }

  if (error) return <div className="error">{error}</div>
  if (!pokemon) return <div className="loading">Loading...</div>;


  const suggestions = pokemonNames
    .filter((name) => normalizePokemonName(name).includes(normalizePokemonName(guess)))
    .slice(0, 8);

  const selectSuggestion = (name) => {
    setGuess(formatPokemonName(name));
    setShowSuggestions(false);
  };

  const handleGuess = (e) => {
  e.preventDefault();
  
  if (normalizePokemonName(guess) === normalizePokemonName(pokemon.name)) {
    setIsCorrect(true);
    setIsGameOver(true);
    const points = 5 - hintLevel;
    setScore(prev => {
      const newScore = prev + points;
      if (newScore > highestScore) setHighestScore(newScore);
      return newScore;
    });
    setMessage(`You got it! +${points} points`);
  } else {
    if (hintLevel < 4) {
      setHintLevel(prev => prev + 1);
      setGuess(""); 
    } else {
      // They failed the 5th hint
      setIsGameOver(true); // This will now flip all cards and show the image!
      setScore(0);
      const capitalizedName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
      setMessage(`Game Over! It was ${capitalizedName}`);
    }
  }
};


  // One of my hints needs a more complex logic than just returning a value, that will go here
  const sortedStats = [... pokemon.stats].sort((a, b) => b.base_stat - a.base_stat);
  const topStat = sortedStats[0];

  let genOfMon;

  if (pokemon.id <= 151) genOfMon = 'Gen 1 (Kanto)';
  else if(pokemon.id <= 251) genOfMon = 'Gen 2 (Johto)';
  else if(pokemon.id <= 386) genOfMon = 'Gen 3 (Hoenn)';
  else if(pokemon.id <= 493) genOfMon = 'Gen 4 (Sinnoh)';
  else if(pokemon.id <= 649) genOfMon = 'Gen 5 (Unova)';
  else if (pokemon.id <= 721) genOfMon = 'Gen 6 (Kalos)';
  else if (pokemon.id <= 809) genOfMon = 'Gen 7 (Alola)';
  else if (pokemon.id <= 905) genOfMon = 'Gen 8 (Galar)';
  else if (pokemon.id <= 1025) genOfMon = 'Gen 9 (Paldea)';
  // The ID's in the API don't go past 1025 so we don't need any case handling here

  // Enter the const for the list of hints here
  const hints = [
    {
      level: 1,
      text: `Generation: ${genOfMon}`
    },
    {
      level: 2,
      text: `Highest Base Stat: ${topStat.stat.name.toUpperCase()} (${topStat.base_stat})`
    },
    {
      level: 3,
      text: `Abilities: ${pokemon.abilities.map(a => a.ability.name).join(', ')}`
    },
    {
      level: 4,
      text: `Type: ${pokemon.types.map(t => t.type.name).join('/')}`
    }, 
    {
      level: 5,
      text: `Who's that Pokémon?`
    }
  ]

  const isSilhouetteLevel = hintLevel === 4; // We need this here to be able to only see the silhouette on the last card

  // 1. Logic for the image reveal
  let imageStatus = "hidden";
  if (isCorrect || isGameOver) {
    imageStatus = "revealed"; // Show full color if correct or game over
  } else if (isSilhouetteLevel) {
    imageStatus = "silhouette"; // Show black silhouette at Level 5
  }

  return (
    <div className="game-container">

    {/* Hint cards will be rendered here */}
      <div className="hints-container">
        {hints.map((hint, index) => (
          <HintCard
            key={index}
            level={hint.level}
            text={hint.text}
            isActive={hintLevel === index} 
            isRevealed={isCorrect || hintLevel >= index} 
          />
        ))}
      </div>

      {/* The silhouette will be rendered here */}
      <div className="right-side-content">
        <div className="score-display">
          <p>Score: {score}</p>
          <p>Highest: {highestScore}</p>
        </div>

        <div className={`pokemon-display ${isCorrect || isGameOver ? 'flipped' : ''} ${isGameOver && !isCorrect ? 'game-over-loss' : ''}`}>
          <div className="pokemon-inner">
            {/* FRONT: The Silhouette */}
            <div className="pokemon-front">
              <img 
                src={pokemon.sprites.front_default}  
                className={`pokemon-img ${imageStatus}`} 
                alt="Silhouette"
              />
            </div>
            
            {/* BACK: The Revealed Image */}
            <div className="pokemon-back">
              <img 
                src={pokemon.sprites.front_default}  
                className="pokemon-img revealed" 
                alt="Revealed Pokemon"
              />
            </div>
          </div>
        </div>

        {isCorrect ? (
          <button className="next-btn" onClick={startNewRound} type="button">
            Catch Next Pokémon!
          </button>
        ) : isGameOver ? (
          <button className="try-again-btn" onClick={startNewRound} type="button">
            Try Again
          </button>
        ) : null}
      </div>

      {message && <div className="game-message">{message}</div>}

      <button className="menu-btn" onClick={exitToMenu} type="button">
        Main Menu
      </button>
      
      {/* The input for guessing will be here */}
      <form onSubmit={handleGuess} className="guess-form">
        <div className="guess-input-wrapper">
          <input 
            type="text" 
            value={guess}
            onChange={(e) => {
              setGuess(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Enter your guess here..."
            autoComplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={showSuggestions && guess.trim().length > 0 && suggestions.length > 0}
          />
          {showSuggestions && guess.trim() && suggestions.length > 0 && !isGameOver && !isCorrect && (
            <ul className="suggestions-list" role="listbox">
              {suggestions.map((name) => (
                <li key={name} role="option">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => selectSuggestion(name)}
                  >
                    {formatPokemonName(name)}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button className="guess-btn" type="submit" disabled={!guess.trim()}>
          GUESS
        </button>
      </form>
    </div>
  )
}

export default App
