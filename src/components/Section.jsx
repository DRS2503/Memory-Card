import { Card } from './Card.jsx'

export function Section({ onClickHandler, pokemons }) {


  return (
    <section>
      {pokemons.map(pokemon =>
        <Card key={pokemon.id} onClickHandler={onClickHandler} pokemon={pokemon} />
      )}
    </section>
  )
}