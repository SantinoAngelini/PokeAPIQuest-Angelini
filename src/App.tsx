import PokemonResult from './components/pokemon-result';
import PokemonDisplay from './components/pokemon-display';
import PokemonForm from './components/pokemon-form';
import { useGameManager, GameStatus } from './hooks/use-game-manager';
import { useWindowSize } from 'react-use';
import ReactConfetti from 'react-confetti';

const App = () => {

  const { loadNewPokemon, pokemon, error, isLoading, gameStatus, handlePokemonNameSubmit } = useGameManager();

  const {width, height} =  useWindowSize();
  
  if (error) {
    return <div className='text-center mt-5 text-danger'>Error: {error}</div>
  }

  return (
    <div className='container mx-auto my-5'>
      {gameStatus === GameStatus.Correct && (
        <ReactConfetti
          width={width}
          height={height}
          numberOfPieces={300}
          recycle={false}
        />
      )}
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6 ">
          <PokemonDisplay pokemon={pokemon} isLoading={isLoading} gameStatus={gameStatus} />
          <PokemonForm gameStatus={gameStatus}
          handlePokemonNameSubmit={handlePokemonNameSubmit} />
          <PokemonResult loadNewPokemon={loadNewPokemon} 
          gameStatus={gameStatus} />
        </div>
      </div>
    </div>
  )
}

export default App
