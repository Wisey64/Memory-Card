import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import Card from './card';
import score from './score';

function App() {

  const [cards,setCards] = useState([])
  const [clickedcards,setClicked] = useState([])

  function handleClick(id){
    if(clickedcards.includes(id)) {
      //reset the game
      setClicked([])
    } else {
      // add id 
      setClicked([...clickedcards,id])
    }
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
          {cards.map(card => <Card name={card.name}
          imgurl={card.image} key={card.id} id={card.id}
          onClick={handleClick}  ></Card>)}
      </div>
      ) 
}

export default App
