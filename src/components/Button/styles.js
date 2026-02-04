
import { styled } from "styled-components";

export const Button = styled.button`
    border: ${props => props.theme === 'primary' ? 'none' : '1px solid #fff'};
    background: ${props => props.theme === 'primary' ? 'linear-gradient(120deg, rgb(135, 196, 237) 0%,rgb(240, 146, 235 ) 100%)' : 'transparent'};
    font-size: 16px;
    color: #fff;
    padding: 16px 32px;
    width: fit-content;
    border-radius: 30px;
    cursor: pointer;

&:hover {
    background: ${props => props.theme === 'primary' ? 'linear-gradient(180deg, rgba(4, 0, 255, 0.5) 0%,rgba(195, 0, 255, 0.5) 100%)' : 'rgb(255, 255, 255)'};
    color: ${props => props.theme === 'primary' ? 'rgba(255, 255, 255, 1)' : 'rgb(0, 0, 0)'};
    opacity: 0.5;
}

&:active {
    opacity: 0.5;
}
`