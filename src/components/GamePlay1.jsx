
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import styled from "styled-components";
import RollDice from "./RollDice";
import { useState } from 'react';
import { Button } from '../../styled/button';
import Rules from './Rules';
const GamePlay = () => {
  const [selectedNumber, setSelectedNumber] = useState();
  const [diceNumber, setDiceNumber] = useState(1);
  const [totalScore, setTotalScore] = useState(0);
  const[error,setError] = useState("");
  const [showRules, setShowRules] = useState(false);

  const generateRandomNumber = () => {
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    setDiceNumber(randomNumber);
  }
  const rollDice = () => {
    
    if(!selectedNumber){setError("Please select a number first"); return;}
    setError("");

    const randomNumber = Math.floor(Math.random() * 6) + 1;
  
    setDiceNumber(randomNumber);

    if (randomNumber === selectedNumber) {
      setTotalScore((prev) => prev + randomNumber);
    } else {
      setTotalScore((prev) => prev - 2);
    }
    setSelectedNumber(undefined);
  }
  const resetScore = () => {
    setTotalScore(0);
  }


  return (

    <Maincontainer>
      <div className="top_section">
        <TotalScore totalScore={totalScore} />
        <NumberSelector selectedNumber={selectedNumber} setSelectedNumber={setSelectedNumber} error={error} setError={setError} />

      </div>
      <RollDice diceNumber={diceNumber} rollDice={rollDice} />
      <div className="btns">
        <Button onClick={resetScore}>Reset Score</Button>
        <Button onClick={() => setShowRules(!showRules)}>
          {showRules ? 'Hide Rules' : 'Show Rules'}
        </Button>
      </div>
      {showRules && <Rules />}
    </Maincontainer>


  )
}


export default GamePlay
const Maincontainer = styled.main`
.top_section{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top : 20px;
}
.btns{
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
  align-items: center;
  margin-top: 40px;
}
`