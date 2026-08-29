import { useState } from 'react'
import {
  FaTimes,
  FaCircle,
  FaPlay,
  FaMousePointer,
  FaExchangeAlt,
  FaTrophy,
  FaHandshake,
  FaArrowLeft,
} from 'react-icons/fa'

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
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return {
        winner: squares[a],
        line: [a, b, c],
      }
    }
  }

  if (squares.every((square) => square)) {
    return {
      winner: 'draw',
      line: [],
    }
  }

  return {
    winner: null,
    line: [],
  }
}

function Square({ value, highlight, onClick }) {
  return (
    <button
      className={`square ${highlight ? 'highlight' : ''}`}
      onClick={onClick}
      aria-label={`Square ${value || 'empty'}`}
    >
      {value === 'X' && <FaTimes />}
      {value === 'O' && <FaCircle />}
    </button>
  )
}

function Instructions({ onStart }) {
  return (
    <div className="instructions-page">
      <div className="instructions-card">

        <div className="instructions-header">
          <div className="game-logo">
            <FaTimes />
            <FaCircle />
          </div>

          <h1>Tic Tac Toe</h1>

          <p>
            Learn how to play before starting the game!
          </p>
        </div>

        <div className="rules">

          <div className="rule">
            <div className="rule-icon">
              <FaMousePointer />
            </div>

            <div className="rule-content">
              <h3>1. Choose a Square</h3>
              <p>
                Click on any empty square on the board to place your symbol.
              </p>
            </div>
          </div>

          <div className="rule">
            <div className="rule-icon">
              <FaExchangeAlt />
            </div>

            <div className="rule-content">
              <h3>2. Take Turns</h3>
              <p>
                X goes first. Then O plays. Keep taking turns until the game ends.
              </p>
            </div>
          </div>

          <div className="rule">
            <div className="rule-icon">
              <FaTrophy />
            </div>

            <div className="rule-content">
              <h3>3. Get 3 in a Row</h3>
              <p>
                Place three of your symbols horizontally, vertically, or diagonally.
              </p>
            </div>
          </div>

          <div className="rule">
            <div className="rule-icon">
              <FaTrophy />
            </div>

            <div className="rule-content">
              <h3>4. Be the Winner</h3>
              <p>
                The first player to get three matching symbols in a row wins!
              </p>
            </div>
          </div>

          <div className="rule">
            <div className="rule-icon">
              <FaHandshake />
            </div>

            <div className="rule-content">
              <h3>5. It's a Draw</h3>
              <p>
                If all nine squares are filled and nobody gets three in a row,
                the game ends in a draw.
              </p>
            </div>
          </div>

        </div>

        <div className="example">
          <span className="example-title">Winning example</span>

          <div className="example-row">
            <span className="example-x">
              <FaTimes />
            </span>

            <span className="example-x">
              <FaTimes />
            </span>

            <span className="example-x">
              <FaTimes />
            </span>

            <span className="example-text">
              = X wins!
            </span>
          </div>
        </div>

        <button className="start-btn" onClick={onStart}>
          <FaPlay />
          Start Game
        </button>

      </div>
    </div>
  )
}

function GameBoard({ onBack }) {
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

  if (isDraw) {
    status = "It's a draw!"
  } else if (winner) {
    status = `Winner: ${winner}`
  } else {
    status = `${xIsNext ? 'X' : 'O'} to play`
  }

  return (
    <div className="game-page">

      <div className="game">

        <button className="back-btn" onClick={onBack}>
          <FaArrowLeft />
          How to Play
        </button>

        <h1>Tic Tac Toe</h1>

        <div className={`status ${winner ? 'status-win' : ''}`}>

          {winner === 'X' && (
            <FaTimes className="status-icon" />
          )}

          {winner === 'O' && (
            <FaCircle className="status-icon" />
          )}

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

          <button
            className="btn undo-btn"
            onClick={handleUndo}
            disabled={history.length === 0}
          >
            <FaRotateLeft />
            Undo
          </button>

          <button
            className="btn new-game-btn"
            onClick={reset}
          >
            New Game
          </button>

        </div>

      </div>

    </div>
  )
}

function Game() {
  const [showInstructions, setShowInstructions] = useState(true)

  if (showInstructions) {
    return (
      <Instructions
        onStart={() => setShowInstructions(false)}
      />
    )
  }

  return (
    <GameBoard
      onBack={() => setShowInstructions(true)}
    />
  )
}

export default Game