import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import Card from './card';
import Score from './score';

function App() {

  const [cards,setCards] = useState([])
  const [clickedCards,setClicked] = useState([])
  const [score,setScore] = useState(0)
  const [bestscore,setBestScore] = useState(0)

  function handleClick(id){
    if(clickedCards.includes(id)) {
      //reset the game
      setScore(0)
      setClicked([]);
      return
    } 
    
    const newScore = score + 1;

    setScore(newScore);
    setClicked(prev => [...prev, id]);
    shuffleCards()

    if (newScore > bestscore) {
      setBestScore(newScore);
    }


  }

  function shuffleCards() {
  const shuffled = [...cards];

  shuffled.sort(() => Math.random() - 0.5);

  setCards(shuffled);
}
  

  useEffect(() => {
    async function fetchimg() {
      const response = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=Uv4F3G73c0fesC7JAizlESs07TAw946M&q=adventuretime&limit=9`)

        const data = await response.json()

        const gifs = data.data.map((gif) => ({
      id: gif.id,
      name: gif.title,
      image: gif.images.downsized.url
      
    }));

    setCards(gifs)

    }

    fetchimg();
  }, [] ); 

  console.log(cards)
  
  return (
      <div className='cardscontainer'>
        <Score score={score} bestscore={bestscore} ></Score>
          {cards.map(card => <Card name={card.name}
          imgurl={card.image} key={card.id} id={card.id}
          onClick={handleClick}  ></Card>)}
      </div>
      ) 
}

export default App
