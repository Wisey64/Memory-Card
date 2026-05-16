import { useState, useEffect } from 'react';
import './App.css';
import Card from './card';
import Score from './score';
import StartScreen from './StartScreen';
import WinModal from './WinModal';

function App() {
  const [cards, setCards] = useState([]);
  const [clickedCards, setClicked] = useState([]);
  const [score, setScore] = useState(0);
  const [bestscore, setBestScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [hasWon, setHasWon] = useState(false);
  
  function handleClick(id) {
    if (clickedCards.includes(id)) {
      // reset on repeat click
      setScore(0);
      setClicked([]);
      return;
    }

    const newScore = score + 1;
    const newClicked = [...clickedCards, id];

    setScore(newScore);
    setClicked(newClicked);
    shuffleCards();

    if (newScore > bestscore) {
      setBestScore(newScore);
    }

    // win condition: all 9 cards clicked
    if (newClicked.length === cards.length && cards.length > 0) {
      setHasWon(true);
    }
  }

  function shuffleCards() {
    setCards(prev => {
      const shuffled = [...prev];
      shuffled.sort(() => Math.random() - 0.5);
      return shuffled;
    });
  }

  function restartGame() {
    setScore(0);
    setClicked([]);
    setHasWon(false);
    shuffleCards();
  }

  useEffect(() => {
    async function fetchimg() {
      const response = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=Uv4F3G73c0fesC7JAizlESs07TAw946M&q=adventuretime&limit=9`
      );
      const data = await response.json();
      const gifs = data.data.map((gif) => ({
        id: gif.id,
        name: gif.title,
        image: gif.images.downsized.url,
      }));
      
      setCards(gifs);
      
    }
     console.log(cards)
    fetchimg();
  }, []);

  if (!gameStarted) {
    return <StartScreen onStart={() => setGameStarted(true)} />;
  }

  return (
    <div className="cardscontainer">
      <Score score={score} bestscore={bestscore} />
      {cards.map((card) => (
        <Card
          name={card.name}
          imgurl={card.image}
          key={card.id}
          id={card.id}
          onClick={handleClick}
        />
      ))}
      {hasWon && <WinModal onRestart={restartGame} />}
    </div>
  );


  
}
export default App;
