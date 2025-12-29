import { useState } from "react"
import type { GameStatus } from "../hooks/use-game-manager"

interface Props {
  handlePokemonNameSubmit: (userInput: string) => void
  gameStatus : GameStatus
}

const PokemonForm = ({handlePokemonNameSubmit, gameStatus}: Props) => {

  const [inputvalue, setInputValue] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputvalue.trim()) {
      console.log("input vacío")
      return
    }
    handlePokemonNameSubmit(inputvalue.trim().toLowerCase())
    setInputValue("")
  }

  return (
  <form className="input-group my-4"onSubmit={handleSubmit}>
    <input
    type="text"
    className="form-control"
    placeholder="¿Quién es ese pokemon?"
    aria-label="¿Quién es ese pokemon?"
    value={inputvalue}
    onChange={(e) => setInputValue (e.target.value)}
    autoFocus
    />
  <button
    className="btn btn-outline-dark"
    type="submit"
    disabled={!inputvalue.trim()||gameStatus !== 'playing'}
  >
    Button
  </button>
</form>
  )
}

export default PokemonForm
