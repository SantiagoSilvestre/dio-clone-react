
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Login from './pages/login';
import Feed from './pages/feed';
import Teste from './pages';
import Cadastrar from './pages/cadastrar';
import EsqueciSenha from './pages/esqueci_senha';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/feed" element={<Feed/>} />
        <Route path="/cadastrar" element={<Cadastrar/>} />
        <Route path="/esqueci_senha" element={<EsqueciSenha/>} />
      </Routes>
    </Router>
  );
}

export default App;
