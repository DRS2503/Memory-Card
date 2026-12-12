
export function Header({ score, bestScore }){

  return(
    <header>
      <div className="header-left">
        <h1>Memorization Game</h1>
        <p>By: Derek Schramm</p>
      </div>
      <div className="header-right">
        <p>Score: {score}</p>
        <p>Best Score: {bestScore}</p>
      </div>
    </header>
  )
}