
import styled from "styled-components";

export const Container = styled.div`
background-color:rgb(46, 50, 80);
min-height: 100vh;
display: flex;
flex-direction: column;
align-items: center;
justify-content: space-evenly;
padding: 20px;

`

export const ContainerUsers = styled.div`
display: grid;
grid-template-columns: 1fr 1fr;
gap: 20px;
margin: 30px 0;

@media (max-width: 750px) {
    
    grid-template-columns: 1fr;
    gap: 20px;
    
}
`

export const CardUsers = styled.div`
background: linear-gradient(180deg, rgba(135, 196, 237, 0.42) 0%,rgba(240, 146, 235, 0.5) 100%);
padding: 16px;
border-radius: 32px;
display: flex;
justify-content: space-between;
align-items: center;
gap: 20px;
max-width: 380px;

p {
    color: #fff;
    font-size: 12px;
    font-weight: 200px;
}

h3 {
    color: #fff;
    font-size: 24px;
    margin-bottom: 3px;
    text-transform: capitalize;
}
`

export const TrashIcon = styled.img`
cursor: pointer;
&:hover {
    opacity: 0.8;
}

&:active {
    opacity: 0.5;
}
`

export const AvatarUser = styled.img`
height: 80px;
`
