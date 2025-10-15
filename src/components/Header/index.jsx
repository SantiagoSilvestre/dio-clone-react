import { useNavigate } from "react-router-dom";
import React from "react";
import { Link } from 'react-router-dom';

import {
  BuscarInputContainer,
  Column,
  Container,
  Input,
  Menu,
  MenuRight,
  Row,
  UserPicture,
  Wrapper,
} from "./styles";
import { Button } from "../Button";
import logo from "../../assets/logo.webp";

const Header = ({ autenticado}) => {

  const navigate = useNavigate();

  const handleClickSignIn = () => {
    navigate("/login")
  }

  const handleClickSignUp = () => {
    navigate("/cadastrar");
  }

  return (
    <Wrapper>
      <Container>
        <Row>
          <img src={logo} alt="Logo da DIO" />
          {autenticado ? (
            <>
              <BuscarInputContainer>
                <Input placeholder="Buscar..." />
              </BuscarInputContainer>
              <Menu href="#">Live Code</Menu>
              <Menu href="#">Global</Menu>
            </>
          ) : null}
        </Row>
        <Row>
          {autenticado ? 
            (<UserPicture alt="Foto do usuário" src="https://avatars.githubusercontent.com/u/49048537?s=400&u=e7b3225f49e51c94323a6da1e2e216c46852677b&v=4" />)
          : (
            <>
              <MenuRight href="/" >Home</MenuRight>
              <Button title="Entrar" onClick={handleClickSignIn} />
              <Button title="Cadastrar" onClick={handleClickSignUp} />
            </>
          )}
        </Row>
      </Container>
    </Wrapper>
  );
};

export { Header };
