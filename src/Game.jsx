import { useState } from 'react'
import { FaTimes, FaCircle } from 'react-icons/fa'
import { FaRotateLeft } from 'react-icons/fa6'

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] }
    }
  }
  if (squares.every((s) => s)) return { winner: 'draw', line: [] }
  return { winner: null, line: [] }
}

function Square({ value, highlight, onClick }) {
  return (
    <button className={`square ${highlight ? 'highlight' : ''}`} onClick={onClick}>
      {value === 'X' && <FaTimes />}
      {value === 'O' && <FaCircle />}
    </button>
  )
}

function Game() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [history, setHistory] = useState([])

  const { winner, line } = calculateWinner(board)
  const isDraw = winner === 'draw'
  const gameOver = Boolean(winner)

  function handleClick(index) {
    if (board[index] || gameOver) return
    const next = [...board]
    next[index] = xIsNext ? 'X' : 'O'
    setHistory([...history, board])
    setBoard(next)
    setXIsNext(!xIsNext)
  }

  function handleUndo() {
    if (history.length === 0) return
    setBoard(history[history.length - 1])
    setXIsNext(!xIsNext)
    setHistory(history.slice(0, -1))
  }

  function reset() {
    setBoard(Array(9).fill(null))
    setXIsNext(true)
    setHistory([])
  }

  let status
  if (isDraw) status = "It's a draw!"
  else if (winner) status = `Winner: ${winner}`
  else status = `${xIsNext ? 'X' : 'O'}  to play`

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>

      <div className={`status ${winner ? 'status-win' : ''}`}>
        {winner === 'X' && <FaTimes className="status-icon" />}
        {winner === 'O' && <FaCircle className="status-icon" />}
        <span>{status}</span>
      </div>

      <div className="board">
        {board.map((value, i) => (
          <Square
            key={i}
            value={value}
            highlight={line.includes(i)}
            onClick={() => handleClick(i)}
          />
        ))}
      </div>

      <div className="controls">
        <button className="btn" onClick={handleUndo} disabled={history.length === 0}>
          <FaRotateLeft /> Undo
        </button>
        <button className="btn" onClick={reset}>
          New Game
        </button>
      </div>
    </div>
  )
}

export default Game
