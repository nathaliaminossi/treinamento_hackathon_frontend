import React from 'react'
import 'lucide-react'
import './Cadastro.css'

function Cadastro() {
    return (
        <div className='container-principal' >


            <div className='container'>
                <div className='texto'><h1>Bem-vindo ao Cadastro!</h1></div>

                <div className='informacoes'>
                    <input type="text" name='nome' />
                    <input type="number" name='idade' />
                    <input type="number" name='cpf' />
                    <input type="number" name='peso' />
                    <select name='tipo sanguinio'></select>
                    <input type="number" name="date" />
                    <input type="password" name="" id="" />
                </div>


                <hr className='linha' />

                <div className='buttons'>
                    <button> Prosseguir </button>
                    <button>Log-in</button>
                </div>

                <div className='possui-conta'>
                    <h2>Já possui uma conta?</h2><span>Entrar</span>
                </div>

            </div>
        </div>
    )
}

export default Cadastro