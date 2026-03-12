
import styled from "styled-components"
import { Button } from '../../styled/button';


const StartGameContainer = styled.div`
  /* Add your styles here */
  max-width: 1180px;
  display: flex;
  margin: 0 auto;
  align-items: center;
  justify-content: space-between;
  height: 100vh;
  .Content{
    h1{
        font-size: 96px;
        white-space: nowrap;
    }
  }
    
`;


const StartGame = ({ toggle }) => {
  return (
    <StartGameContainer>
        <div><img src="/images/dices.png" alt="Dice Game" /></div>
    
    <div className='Content'>
        <h1>Dice Game</h1>
        <Button onClick={toggle}>Play Now</Button>
    </div>
    </StartGameContainer>
  )
}

export default StartGame
