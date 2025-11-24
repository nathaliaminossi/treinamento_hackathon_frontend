import React from 'react'
import '../css/Login.css';

function Login() {
  return (
     <div className="container">
      <div className="card">
        
        <label htmlFor="email">Email</label>
        <input 
          id="email" 
          type="email" 
          placeholder="Digite seu email"
        />

        <label htmlFor="senha">Senha</label>
        <input 
          id="senha" 
          type="password" 
          placeholder="Digite sua senha"
        />

       <button>Entrar</button>

      </div>
    </div>
  )
}

export default Login;