import { useEffect, useRef, useState } from 'react'
import {
  cellTypes,
  decodeCell,
  generateMaze,
  searchMaze,
} from './mazeUtils'

export default function MazeGrid({ width = 16, height = 12 }) {
  const [maze, setMaze] = useState(() => generateMaze(width, height))
  const [isSearching, setIsSearching] = useState(false)
  const [activeAlgorithm, setActiveAlgorithm] = useState(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current)
    }
  }, [])

  function resetMaze() {
    clearInterval(intervalRef.current)
    setIsSearching(false)
    setActiveAlgorithm(null)
    setMaze(generateMaze(width, height))
  }

  function animateSearch(sequence) {
    if (!sequence.length) {
      setIsSearching(false)
      return
    }

    let nextIndex = 0
    setIsSearching(true)
    intervalRef.current = setInterval(() => {
      if (nextIndex >= sequence.length) {
        clearInterval(intervalRef.current)
        setIsSearching(false)
        setActiveAlgorithm(null)
        return
      }

      const { x, y } = decodeCell(sequence[nextIndex], width)
      nextIndex += 1

      setMaze((prevMaze) =>
        prevMaze.map((row, rowIndex) =>
          rowIndex === y
            ? row.map((cell, cellIndex) => {
                if (cellIndex !== x) return cell
                return cell === cellTypes.end ? cellTypes.end : cellTypes.visited
              })
            : row,
        ),
      )
    }, 40)
  }

  function handleSearch(type) {
    if (isSearching) return

    clearInterval(intervalRef.current)
    const sequence = searchMaze(maze, width, height, type)
    setActiveAlgorithm(type)
    animateSearch(sequence)
  }

  return (
    <section className="maze-grid">
      <div className="controls">
        <button className="maze-button" onClick={resetMaze} disabled={isSearching}>
          Refresh Maze
        </button>
        <button
          className="maze-button"
          onClick={() => handleSearch('bfs')}
          disabled={isSearching}
        >
          Breadth-First Search
        </button>
        <button
          className="maze-button"
          onClick={() => handleSearch('dfs')}
          disabled={isSearching}
        >
          Depth-First Search
        </button>
      </div>

      <div className="maze" style={{ gridTemplateColumns: `repeat(${width}, 32px)` }}>
        {maze.flatMap((row, y) =>
          row.map((cell, x) => (
            <div key={`${x}-${y}`} className={`cell ${cell}`} />
          )),
        )}
      </div>
      <div className="status">
        {activeAlgorithm ? `Searching: ${activeAlgorithm.toUpperCase()}` : 'Ready'}
      </div>
    </section>
  )
}
