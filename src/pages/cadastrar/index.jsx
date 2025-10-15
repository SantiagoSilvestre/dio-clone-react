import { MdEmail, MdLock, MdPerson } from "react-icons/md";
import { Header } from "../../components/Header";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";

import {
  Container,
  Column,
  Title,
  TitleLogin,
  SubtitleLogin,
  Wrapper,
  JaTenhoConta,
  SubTextForm,
  FazerLogin,
} from "./styles";

const schema = yup
  .object({
    nome: yup
    .string()
    .min(3, "No mínimo 3 caracteres")
    .required("Campo obrigatório"),
    email: yup
      .string()
      .email("e-mail não é válido")
      .required("Campo obrigatório"),
    password: yup
      .string()
      .min(3, "No mínimo 3 caracteres")
      .required("Campo obrigatório"),
  })
  .required();

const Cadastrar = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const onSubmit = async () => {
    navigate("/feed");
  };

  const navigate = useNavigate();

  return (
    <>
      <Header />
      <Container>
        <Column>
          <Title>
            A plataforma para você aprender com experts, dominar as principais
            tecnologias e entrar mais rápido nas empresas mais desejadas.
          </Title>
        </Column>
        <Column>
          <Wrapper>
            <TitleLogin>Começe agora grátis</TitleLogin>
            <SubtitleLogin>Crie sua conta e make the change._</SubtitleLogin>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                name="nome"
                errorMessage={errors.nome?.message}
                control={control}
                leftIcon={<MdPerson />}
                placeholder="Nome completo"
                type="text"
              />
              <Input
                name="email"
                errorMessage={errors.email?.message}
                control={control}
                leftIcon={<MdEmail />}
                placeholder="E-mail"
                type="email"
              />
              <Input
                name="password"
                errorMessage={errors.password?.message}
                control={control}
                leftIcon={<MdLock />}
                placeholder="Senha"
                type="password"
              />
              <Button
                title="Criar minha conta"
                variant="secondary"
                type="submit"
              />
            </form>
            <SubTextForm>Ao clicar em "Cria minha conta grátis", declaro que aceito as Políticas de Privacidade e os Termos de Uso da DIO. </SubTextForm>
            <JaTenhoConta>Já tenho conta <FazerLogin href="/login">Fazer Login</FazerLogin></JaTenhoConta>
          </Wrapper>
        </Column>
      </Container>
    </>
  );
};

export default Cadastrar;
