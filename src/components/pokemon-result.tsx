import { GameStatus } from '../hooks/use-game-manager';

interface Props {
  loadNewPokemon: () => void;
  gameStatus: GameStatus;
}

const PokemonResult = ({ loadNewPokemon, gameStatus }: Props) => {

  if (gameStatus === GameStatus.Playing) {
    return null;
  }

  return (
    <div 
      className={`alert alert-${
        gameStatus === GameStatus.Correct ? "success" : "danger"
        } text-center`}
      >
        {gameStatus === GameStatus.Correct ? (
          <h2 >Correcto <i className="bi bi-arrow-through-heart"></i></h2>
          ) : (
          <h2>Incorrecto<i className="bi bi-bookmark-x"></i></h2>)}
        <button 
        className="btn btn-dark mt-3"
        onClick={loadNewPokemon}
        >Volver a jugar
        </button>
    </div>
  )
}

export default PokemonResult