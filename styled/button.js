import styled from "styled-components";


export const Button = styled.button`
    background-color: #000000; /* Green */
    border: none;
    color: white;
    padding: 15px 32px;
    text-align: center;
    text-decoration: none;
    &:hover{
        background-color: #fafffa;
        border: 1px solid #000000;
        color: #000000;
        transition: all 0.3s ease;

    }
`;