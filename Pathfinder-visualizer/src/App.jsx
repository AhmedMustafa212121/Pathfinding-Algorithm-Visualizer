import './App.css'
import './App.css'
import MazeGrid from './MazeGrid'

export default function App() {
  return (
    <main className="app">
      <h1>Maze Pathfinder Visualizer</h1>
      <MazeGrid width={16} height={12} />
    </main>
  )
}
