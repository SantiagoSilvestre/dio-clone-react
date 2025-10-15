import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup";


import {MdEmail, MdLock} from 'react-icons/md';

import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Input } from "../../components/Input";
import {api} from "../../services/api";
import {
  Column,
  Container,
  CriarText,
  EsqueciText,
  Row,
  SubtitleLogin,
  Title,
  TitleLogin,
  Wrapper,
} from "./styles";

const schema = yup
  .object({
    email: yup.string().email('e-mail não é válido').required('Campo obrigatório'),
    password: yup.string().min(3, 'No mínimo 3 caracteres').required('Campo obrigatório'),
  })
  .required()

const Login = () => {

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = async formData => {
    try {
     const response = await api.get('users', {
      params: {
        email: formData.email,
        senha: FormData.password,
      },
     });

     if(response.data.length === 1 ) {
      navigate('/feed')
     } else { 
      alert("E-mail ou senha inválidos");
     }

     console.log('retorno api', response.data)
    } catch(error) {
      console.error('API error', error.response?.data || error.message);
      alert(error.response?.data?.message || 'Houve um erro, tente novamente mais tarde!');
    }
  }


  const navigate = useNavigate();


  return (
    <div>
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
            <TitleLogin>Faça seu login</TitleLogin>
            <SubtitleLogin>Faça seu login e make the change._</SubtitleLogin>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input name="email" errorMessage={errors.email?.message}  control={control} leftIcon={<MdEmail/>}  placeholder="E-mail" type="email" />
              <Input name="password" errorMessage={errors.password?.message} control={control} leftIcon={<MdLock/>} placeholder="Senha" type="password" />
              <Button title="Entrar" variant="secondary" type="submit" />
            </form>
            <Row>
              <EsqueciText href="/esqueci_senha">Esqueci minha senha</EsqueciText>
                <CriarText href="/cadastrar" >Criar conta</CriarText>
            </Row>
          </Wrapper>
        </Column>
      </Container>
    </div>
  );
};

export default Login;
