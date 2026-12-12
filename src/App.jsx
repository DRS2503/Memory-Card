import { useState, useEffect } from 'react'
import { Header } from './components/Header.jsx'
import { Section } from './components/Section.jsx'

function App() {
  const [clickedIds, setClickedIds] = useState([]);
  const [bestScore, setBestScore] = useState(0);
  const [pokemons, setPokemon] = useState([]);
  const idList = [1, 4, 7, 10, 14, 16, 18, 20, 55, 70, 75, 88]
  let score = clickedIds.length;
  let url = 'https://pokeapi.co/api/v2/pokemon/'

  function onClickHandler(id) {
    if (clickedIds.includes(id)) {
      if (score > bestScore) {
        setBestScore(score);
      }
      setClickedIds([]);
      return
    }
    setClickedIds([...clickedIds, id])
    shuffle(pokemons);
  }

  function shuffle(array){
    const copy = [...array];
    for(let i = 0; i < array.length; i++){
      const j = Math.floor(Math.random() * array.length);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setPokemon(copy);
  }

  useEffect(() => {
    let ignore = false;

    Promise.all(idList.map(id =>
      fetch(url + id)
        .then(response => response.json())
    )).then(results => {
      if (!ignore) {
        setPokemon(results);
      }
    })
      .catch(error => console.error(error));

    return () => {
      ignore = true;
    };
  }, []);


  return (
    <main>
      <Header score={score} bestScore={bestScore} />
      <Section onClickHandler={onClickHandler} pokemons={pokemons} />
      <img />
    </main>
  )
}

export default App
