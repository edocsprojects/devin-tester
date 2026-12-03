import './style.css'
import { BOARD_SIZE, createGame, DIRECTIONS, step } from './game.js'

const TICK_MS = 140
const board = document.querySelector('#board')
const context = board.getContext('2d')
const score = document.querySelector('#score')
const overlay = document.querySelector('#overlay')
const result = document.querySelector('#result')
const play = document.querySelector('#play')
const cellSize = board.width / BOARD_SIZE

const keys = new Map([
  ['arrowup', DIRECTIONS.up], ['w', DIRECTIONS.up],
  ['arrowright', DIRECTIONS.right], ['d', DIRECTIONS.right],
  ['arrowdown', DIRECTIONS.down], ['s', DIRECTIONS.down],
  ['arrowleft', DIRECTIONS.left], ['a', DIRECTIONS.left],
])

let game = createGame()
let queuedDirection
let timer

function draw() {
  context.fillStyle = '#121612'
  context.fillRect(0, 0, board.width, board.height)
  context.strokeStyle = '#263026'
  context.beginPath()
  for (let i = 1; i < BOARD_SIZE; i++) {
    const position = i * cellSize + 0.5
    context.moveTo(position, 0)
    context.lineTo(position, board.height)
    context.moveTo(0, position)
    context.lineTo(board.width, position)
  }
  context.stroke()

  if (game.food) {
    context.fillStyle = '#ff525d'
    context.beginPath()
    context.arc((game.food.x + 0.5) * cellSize, (game.food.y + 0.5) * cellSize, cellSize * 0.31, 0, 2 * Math.PI)
    context.fill()
  }

  game.snake.forEach(({ x, y }, index) => {
    context.fillStyle = index === 0 ? '#d7ff9c' : '#9cf53f'
    context.fillRect(x * cellSize + 2, y * cellSize + 2, cellSize - 4, cellSize - 4)
  })
  score.value = String(game.score).padStart(2, '0')
}

function tick() {
  game = step(game, queuedDirection)
  queuedDirection = undefined
  draw()

  if (game.status !== 'playing') {
    clearInterval(timer)
    timer = undefined
    result.textContent = game.status === 'won' ? 'Board cleared!' : 'Game over'
    play.textContent = 'Restart'
    overlay.hidden = false
    play.focus()
  }
}

play.addEventListener('click', () => {
  game = createGame()
  queuedDirection = undefined
  overlay.hidden = true
  draw()
  timer = setInterval(tick, TICK_MS)
})

window.addEventListener('keydown', event => {
  const direction = keys.get(event.key.toLowerCase())
  if (!direction || event.altKey || event.ctrlKey || event.metaKey) return
  event.preventDefault()
  if (timer === undefined || queuedDirection || direction === game.direction) return
  if (direction.x === -game.direction.x && direction.y === -game.direction.y) return
  queuedDirection = direction
})

draw()
