import { describe, expect, it } from 'vitest'
import { createGame, DIRECTIONS, step } from '../src/game.js'

const firstCell = () => 0

describe('Snake', () => {
  it('moves one cell and drops the old tail', () => {
    const game = createGame(firstCell)
    const next = step(game)
    expect(next.snake).toEqual([{ x: 11, y: 10 }, ...game.snake.slice(0, -1)])
    expect(next.score).toBe(0)
  })

  it('ignores an immediate reversal', () => {
    const game = createGame(firstCell)
    expect(step(game, DIRECTIONS.left)).toEqual(step(game))
  })

  it('consumes food, grows, and scores one point per food', () => {
    const start = createGame(firstCell)
    const next = step({ ...start, food: { x: 11, y: 10 } }, DIRECTIONS.right, firstCell)
    expect(next.snake).toEqual([{ x: 11, y: 10 }, ...start.snake])
    expect(next.food).toEqual({ x: 0, y: 0 })
    expect(next.score).toBe(1)
    const second = step({ ...next, food: { x: 12, y: 10 } }, DIRECTIONS.right, firstCell)
    expect(second.score).toBe(2)
  })

  it('ends the game on self-collision', () => {
    const game = {
      ...createGame(firstCell),
      snake: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 4, y: 6 }, { x: 5, y: 6 }, { x: 6, y: 6 }],
    }
    const lost = step(game, DIRECTIONS.down)
    expect(lost.status).toBe('lost')
    expect(step(lost)).toBe(lost)
  })

  it('can move into the cell vacated by the tail', () => {
    const game = {
      ...createGame(firstCell),
      snake: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 4, y: 6 }, { x: 5, y: 6 }],
    }
    const next = step(game, DIRECTIONS.down)
    expect(next.status).toBe('playing')
    expect(next.snake[0]).toEqual({ x: 5, y: 6 })
  })

  it('starts a fresh game with the initial snake, direction, and score', () => {
    const previous = step({ ...createGame(firstCell), food: { x: 11, y: 10 } }, DIRECTIONS.right)
    const reset = createGame(firstCell)
    expect(previous.score).toBe(1)
    expect(reset).toEqual({
      snake: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }],
      direction: DIRECTIONS.right,
      food: { x: 0, y: 0 },
      score: 0,
      status: 'playing',
    })
  })
})
