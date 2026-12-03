export const BOARD_SIZE = 20

export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  right: { x: 1, y: 0 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
}

function sameCell(a, b) {
  return a.x === b.x && a.y === b.y
}

function outOfBounds({ x, y }) {
  return x < 0 || x >= BOARD_SIZE || y < 0 || y >= BOARD_SIZE
}

function spawnFood(snake, random) {
  const free = []
  for (let y = 0; y < BOARD_SIZE; y++) {
    for (let x = 0; x < BOARD_SIZE; x++) {
      const cell = { x, y }
      if (!snake.some(segment => sameCell(segment, cell))) free.push(cell)
    }
  }
  return free.length ? free[Math.floor(random() * free.length)] : null
}

export function createGame(random = Math.random) {
  const snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]
  return { snake, direction: DIRECTIONS.right, food: spawnFood(snake, random), score: 0, status: 'playing' }
}

export function step(game, requestedDirection = game.direction, random = Math.random) {
  if (game.status !== 'playing') return game

  const reversing = requestedDirection.x === -game.direction.x &&
    requestedDirection.y === -game.direction.y
  const direction = reversing ? game.direction : requestedDirection
  const head = {
    x: game.snake[0].x + direction.x,
    y: game.snake[0].y + direction.y,
  }
  if (outOfBounds(head)) return { ...game, status: 'lost' }

  const eating = game.food !== null && sameCell(head, game.food)
  const body = eating ? game.snake : game.snake.slice(0, -1)
  if (body.some(segment => sameCell(segment, head))) {
    return { ...game, status: 'lost' }
  }

  const snake = [head, ...body]
  const food = eating ? spawnFood(snake, random) : game.food
  return {
    snake,
    direction,
    food,
    score: game.score + Number(eating),
    status: food === null ? 'won' : 'playing',
  }
}
