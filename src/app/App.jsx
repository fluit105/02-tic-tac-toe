import { useState } from "react"
import { WinnerModal } from "../game/ui/WinnerModal.jsx"
import { TurnIndicator } from "../game/ui/TurnIndicator.jsx"
import { TURNS } from "../game/constants.js"
import { createGameLogic } from "../game/domain/game.js"
import { Board } from "../game/ui/Board.jsx"

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [turn, setTurn] = useState(TURNS.X)
  const [winner, setWinner] = useState(null)

  // Lógica del juego (reset y actualización del tablero)
  const { resetGame, updateBoard } = createGameLogic({
    board, setBoard, turn, setTurn, winner, setWinner
  })

  return (
    <main className="board">
      <h1>Tic tac toe</h1>

      {/* Botón de reinicio */}
      <button onClick={resetGame}>Reset del juego</button>

      {/* Tablero completo del juego */}
      <Board board={board} updateBoard={updateBoard} />

      {/* Indicador del turno actual */}
      <TurnIndicator turn={turn} />

      {/* Modal del ganador o empate */}
      <WinnerModal resetGame={resetGame} winner={winner} />
    </main>
  )
}

export default App
