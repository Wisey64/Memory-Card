import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import Card from './card';

function App() {

  const [cards,setCards] = useState([])
  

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
      <div>
          {cards.map(card => <Card name={card.name}
          imgurl={card.image} key={card.id} ></Card>)}
      </div>
      ) 
}

export default App
