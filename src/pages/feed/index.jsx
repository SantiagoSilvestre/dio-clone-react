import { Link } from "react-router-dom";

import imagem from "../../assets/images.jpg";
import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { UserInfo } from "../../components/UserInfo";
import { Card } from "../../components/Card";

import { Container, Title, TitleHighlight, Column } from "./styles";

const Feed = () => {
  return (
    <div>
      <Header autenticado={true} />
      <Container>
        <Column flex={3}>
          <Title>Feed</Title>
          <Card/>
          <Card/>
          <Card/>
          <Card/>
          <Card/>
          <Card/>
          <Card/>
        </Column>
        <Column flex={1}>
          <TitleHighlight>#RANKING TOP 5 DA SEMANA</TitleHighlight>
          <UserInfo percentual={90} name="Sant Silvestre" image="https://avatars.githubusercontent.com/u/49048537?s=400&u=e7b3225f49e51c94323a6da1e2e216c46852677b&v=4" />
          <UserInfo percentual={9} name="Sant Silvestre" image="https://avatars.githubusercontent.com/u/49048537?s=400&u=e7b3225f49e51c94323a6da1e2e216c46852677b&v=4" />
          <UserInfo percentual={19} name="Sant Silvestre" image="https://avatars.githubusercontent.com/u/49048537?s=400&u=e7b3225f49e51c94323a6da1e2e216c46852677b&v=4" />
          <UserInfo percentual={28} name="Sant Silvestre" image="https://avatars.githubusercontent.com/u/49048537?s=400&u=e7b3225f49e51c94323a6da1e2e216c46852677b&v=4" />
          <UserInfo percentual={12} name="Sant Silvestre" image="https://avatars.githubusercontent.com/u/49048537?s=400&u=e7b3225f49e51c94323a6da1e2e216c46852677b&v=4" />
        </Column>        
      </Container>
    </div>
  );
};

export default Feed;
