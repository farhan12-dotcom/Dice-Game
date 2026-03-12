
import styled from "styled-components";

const TotalScoreContainer = styled.div`
  max-width: 200px;
  text-align: center;

  h1 {
    font-size: 100px;
    line-height: 100px;
  }

  p {
    font-size: 24px;
    font-weight: 500;
  }
`;

const TotalScore = ({ totalScore }) => {
  return (
    <TotalScoreContainer>
      <h1>{totalScore}</h1>
      <p>Total Score</p>
    </TotalScoreContainer>
  );
};

export default TotalScore;