import { describe, expect, it } from 'vitest'
import { BOARD_SIZE, createGame, DIRECTIONS, step } from '../src/game.js'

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

  describe.each([
    { wall: 'top', direction: DIRECTIONS.up, head: { x: 5, y: 0 }, neck: { x: 5, y: 1 } },
    { wall: 'right', direction: DIRECTIONS.right, head: { x: BOARD_SIZE - 1, y: 5 }, neck: { x: BOARD_SIZE - 2, y: 5 } },
    { wall: 'bottom', direction: DIRECTIONS.down, head: { x: 5, y: BOARD_SIZE - 1 }, neck: { x: 5, y: BOARD_SIZE - 2 } },
    { wall: 'left', direction: DIRECTIONS.left, head: { x: 0, y: 5 }, neck: { x: 1, y: 5 } },
  ])('$wall wall', ({ direction, head, neck }) => {
    const game = { ...createGame(firstCell), snake: [head, neck], direction }

    it('ends the game instead of wrapping to the opposite side', () => {
      const lost = step(game, direction)
      expect(lost.status).toBe('lost')
      expect(lost.snake).toEqual(game.snake)
      expect(lost.score).toBe(game.score)
      expect(step(lost)).toBe(lost)
    })

    it('ends the game even when food sits on the opposite edge', () => {
      const wrapped = {
        x: (head.x + direction.x + BOARD_SIZE) % BOARD_SIZE,
        y: (head.y + direction.y + BOARD_SIZE) % BOARD_SIZE,
      }
      const lost = step({ ...game, food: wrapped }, direction, firstCell)
      expect(lost.status).toBe('lost')
      expect(lost.score).toBe(0)
    })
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
