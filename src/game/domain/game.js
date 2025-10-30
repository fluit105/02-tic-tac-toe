import confetti from "canvas-confetti"
import { TURNS } from "../constants.js"
import { checkWinnerFrom, checkEndGame } from "./board.js"

export function createGameLogic({ board, setBoard, turn, setTurn, winner, setWinner }) {
  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setTurn(TURNS.X)
    setWinner(null)
  }

  const updateBoard = (index) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)

    const newWinner = checkWinnerFrom(newBoard)
    if (newWinner) {
      confetti()
      setWinner(newWinner)
      return
    }

    if (checkEndGame(newBoard)) {
      setWinner(false)
      return
    }

    setTurn(turn === TURNS.X ? TURNS.O : TURNS.X)
  }

  return { resetGame, updateBoard }
}
