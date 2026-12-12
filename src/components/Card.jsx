import bulbasaur from '../assets/Happy-Bulbasaur.jpg'
export function Card({ onClickHandler, pokemon }) {

  return (
    <>
      <button key={pokemon.id} className="card" onClick={() => onClickHandler(pokemon.id)}>
        <img src={pokemon.sprites.front_default} />
        <h4>{pokemon.name}</h4>
      </button>
    </>
  )
}