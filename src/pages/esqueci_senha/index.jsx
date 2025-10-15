import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { MdEmail } from "react-icons/md";

import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Input } from "../../components/Input";
import {
  Column,
  Container,
  CriarText,
  SubtitleLogin,
  Title,
  TitleLogin,
  Wrapper,
} from "./styles";

const schema = yup
  .object({
    email: yup
      .string()
      .email("e-mail não é válido")
      .required("Campo obrigatório"),
  })
  .required();

const EsqueciSenha = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const onSubmit = (formData) => {
    alert("Um e-mail foi enviado para redefinir a sua senha");
  };

  return (
    <div>
      <Header />
      <Container>
        <Column>
          <Title>
            Domine as tecnologias utilizadas pelas empresas mais inovadoras.
          </Title>
        </Column>
        <Column>
          <Wrapper>
            <TitleLogin>Recuperar senha</TitleLogin>
            <SubtitleLogin>
              Digite seu e-mail que enviaremos um link para definir uma nova
              senha
            </SubtitleLogin>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                name="email"
                errorMessage={errors.email?.message}
                control={control}
                leftIcon={<MdEmail />}
                placeholder="E-mail"
                type="email"
              />
              <Button title="Redefinir" variant="secondary" type="submit" />
            </form>
            <br/>
            <CriarText href="/login">Lembrei minha senha</CriarText>
          </Wrapper>
        </Column>
      </Container>
    </div>
  );
};

export default EsqueciSenha;
