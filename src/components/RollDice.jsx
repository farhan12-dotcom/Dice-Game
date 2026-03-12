
import styled from "styled-components";




const RollDice = ({ diceNumber, rollDice }) => {
   
    
  return (
    <DiceContainer>

        <div className="dice" onClick={rollDice}>
            <img src={`/images/Dice/dice_${diceNumber}.png`} alt={`dice ${diceNumber}`} />
        </div>
        <p>Click on Dice to roll</p>
      
    </DiceContainer>
  )
}

export default RollDice
const DiceContainer = styled.div`
display: flex;
flex-direction: column;
align-items:    center;
margin-top: 40px;
img{    
height: 120px;
width: 120px;
}
p{
    font-size: 24px;
    font-weight: 700;   
}
.dice{
    cursor: pointer;
}

`
