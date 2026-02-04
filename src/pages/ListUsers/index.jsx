import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

import Button from "../../components/Button";
import TopBackground from "../../components/TopBackground";
import Title from "../../components/Title";

import Trash from "../../assets/trash.svg";
import {
  Container,
  ContainerUsers,
  CardUsers,
  TrashIcon,
  AvatarUser,
} from "./styles";

// TODA VEZ que a tela carrega, o useEffect é chamado
// TODA VEZ que uma determinada variável MUDA de valor, ele é chamado

function ListUsers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getUsers() {
      const { data } = await api.get("/usuarios");

      setUsers(data);
    }
    getUsers();
  }, []);

  async function deleteUsers(id) {
    await api.delete(`/usuarios/${id}`);

    const updateUsers = users.filter((user) => user.id !== id);

    setUsers(updateUsers);
  }

  return (
    <Container>
      <TopBackground />

      <Title>Listagem de Usuários</Title>

      <ContainerUsers>
        {users.map((user) => (
          <CardUsers key={user.id}>
            <AvatarUser
              src={`https://avatar.iran.liara.run/public?username=${user.id}`}
            />
            <div>
              <h3>{user.name}</h3>
              <p>{user.age}</p>
              <p>{user.email}</p>
            </div>
            <TrashIcon
              onClick={() => deleteUsers(user.id)}
              src={Trash}
              alt="Lixeira"
            />
          </CardUsers>
        ))}
      </ContainerUsers>

      <Button onClick={() => navigate("/")}>Voltar</Button>
    </Container>
  );
}

export default ListUsers;
