
import styled from "styled-components"


const NumberSelector = ({ selectedNumber, setSelectedNumber,error, setError }) => {
  const numbers = [1, 2, 3, 4, 5, 6];
 
  
  return (
        <NumberSelectorContainer>
          <p className='error'>{error}</p>
          <div className="flex">
      {numbers.map((number) => (
        <Box isSelected={selectedNumber === number}
         key={number} onClick={() => {
           setSelectedNumber(number);
           setError("");
         }}>
          {number}
        </Box>
      ))}
  </div>
  <p>Selected Number</p>
        </NumberSelectorContainer>
  )
}
const Box = styled.div`
height: 72px;
width: 72px;
border: 1px solid black;
display: grid;
place-items: center;
font-size: 24px;
font-weight: 700;
background-color: ${(props) => props.isSelected ? "black" : "white"};
color: ${(props) => props.isSelected ? "white" : "black"};

`;
const NumberSelectorContainer = styled.div`
.flex{
  display: flex;
  gap: 16px;
}
p{
  font-size: 24px;
  font-weight: 700px;
}
.error{
  color: red;
}
`

export default NumberSelector
