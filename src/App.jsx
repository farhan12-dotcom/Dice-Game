
import StartGame from "./components/StartGame"
import GamePlay1 from "./components/GamePlay1"
import { useState } from "react"



function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const toggleplay = () => {    setGameStarted(!gameStarted);
  }

  return (
    <>
     {gameStarted ? <GamePlay1 /> : <StartGame toggle={toggleplay} />}
     
     
      
    </>
  )
}

export default App
