import type { Pokemon } from "../types/pokemon.interface";
import Spinner from "./spinner";
import { GameStatus } from '../hooks/use-game-manager';

interface Props {
  pokemon: Pokemon | null;
  isLoading: boolean;
  gameStatus: GameStatus;
}


const PokemonDisplay = ({ pokemon, isLoading, gameStatus }: Props) => {

  const showAnswer = gameStatus !== GameStatus.Playing;
  const image= pokemon?.image
  const name= pokemon?.name

  console.log(name);


  return (
    <div className="card">
      <div className="card-header">
        <h1 className="text-center">{showAnswer ? name?.toUpperCase() : "¿Quien es ese Pokemon?"}
        </h1>
      </div>
      <div className="card-body">
        {
          isLoading ? (
            <Spinner/>
          ) : (
            <img src={image} 
            alt=""
            className="img-fluid mx-auto d-block"
            style={{
              maxHeight: "300 px",
              filter: showAnswer ? "none" : "brightness(0)",
              transition: "filter 0.3s ease-in-out"
            }}
            />
          )
        }
      </div>
    </div>
  )
}

export default PokemonDisplay
