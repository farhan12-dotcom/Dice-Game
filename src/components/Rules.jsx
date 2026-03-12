
import styled from "styled-components"

const RulesContainer = styled.div`
max-width: 800px;
margin: 0 auto;
background-color:#FBF1F1;
padding: 20px;
margin-top: 40px;
margin-bottom: 40px;
border-radius: 10px;
h2{
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 20px;
}
.text{
    margin-top: 20px;


}
`;

const Rules = () => {
  return (
    <RulesContainer>
     <h2>How to Play</h2>
     < div className="text">
        <p>1. Select a number between 1 and 6.</p>
        <p>2. Click on the dice to roll it.</p>
        <p>3. If the rolled number matches your selected number, you earn points equal to that number.</p>
        <p>4. If the rolled number does not match, you lose 2 points.</p>
     </div>
    </RulesContainer>
  )
}

export default Rules
