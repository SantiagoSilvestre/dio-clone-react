import { useNavigate } from "react-router-dom";

import imagem from "../../assets/images.jpg";
import { Button } from "../../components/Button";
import { Header } from "../../components/Header";

import { Container, Title, TitleHighlight, TextContent } from "./styles";

const Home = () => {

  const navigate = useNavigate();

  return (
    <div>
      <Header />
      <Container>
        <div>
          <Title>
            <TitleHighlight>
              Implemente <br />
            </TitleHighlight>
            o seu futuro global agora!
          </Title>
          <TextContent> 
            Domine as tecnologias mais modernas de desenvolvimento web e
            mobile, como React, React Native, Node.js, Python e muito mais.
            <br />
          </TextContent>
          <Button title="Começar agora" variant="secondary" onClick={() => {
            navigate("/login");
          }}/>
        </div>
        <div><img src={imagem} alt="imagem principal" /></div>
      </Container>
    </div>
  );
};

export default Home;
