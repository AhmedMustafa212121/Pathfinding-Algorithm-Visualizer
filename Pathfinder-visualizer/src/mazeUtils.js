export const cellTypes = {
  wall: 'wall',
  path: 'path',
  start: 'start',
  end: 'end',
  visited: 'visited',
}

export const DIRECTIONS = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
]

export const encodeCell = (x, y, width) => y * width + x
export const decodeCell = (value, width) => ({
  x: value % width,
  y: Math.floor(value / width),
})

export const isInside = (x, y, width, height) =>
  x >= 0 && x < width && y >= 0 && y < height

export function generateMaze(width, height) {
  const maze = Array.from({ length: height }, () =>
    Array.from({ length: width }, () => cellTypes.wall),
  )

  function carve(x, y) {
    maze[y][x] = cellTypes.path

    const directions = [...DIRECTIONS].sort(() => Math.random() - 0.5)

    for (const [dx, dy] of directions) {
      const nx = x + dx * 2
      const ny = y + dy * 2

      if (isInside(nx, ny, width, height) && maze[ny][nx] === cellTypes.wall) {
        maze[y + dy][x + dx] = cellTypes.path
        carve(nx, ny)
      }
    }
  }

  carve(1, 1)
  maze[1][0] = cellTypes.start
  maze[height - 2][width - 1] = cellTypes.end

  return maze
}

export function searchMaze(maze, width, height, algorithm) {
  const startId = encodeCell(0, 1, width)
  const endId = encodeCell(width - 1, height - 2, width)
  const visited = new Set([startId])
  const container = [startId]
  const sequence = []

  while (container.length) {
    const current = algorithm === 'dfs' ? container.pop() : container.shift()
    const { x, y } = decodeCell(current, width)

    for (const [dx, dy] of DIRECTIONS) {
      const nx = x + dx
      const ny = y + dy
      if (!isInside(nx, ny, width, height)) continue

      const nextId = encodeCell(nx, ny, width)
      if (visited.has(nextId)) continue

      const cell = maze[ny][nx]
      if (cell === cellTypes.path || cell === cellTypes.end || cell === cellTypes.start) {
        visited.add(nextId)
        sequence.push(nextId)
        container.push(nextId)

        if (nextId === endId) {
          return sequence
        }
      }
    }
  }

  return sequence
}
