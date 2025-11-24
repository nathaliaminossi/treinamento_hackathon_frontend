import React, { useEffect, useState } from 'react'
import CardPerfil from '../components/CardPerfil'
import type Usuario from '../interfaces/Usuario'

useEffect(() => {
    "Banco de Sangue"
}, [])

function Home() {
    const [users, setUser] = useState<Usuario[]>([
        {
            nome: "Vitor Reis",
            tipoSanguineo: "O+",
            idade: 21,
            peso: 75,
            CPF: '123.456.789-00'
        }, {
            nome: "Vitor Reis",
            tipoSanguineo: "O+",
            idade: 21,
            peso: 75,
            CPF: '123.456.789-00'
        }, {
            nome: "Vitor Reis",
            tipoSanguineo: "O+",
            idade: 21,
            peso: 75,
            CPF: '123.456.789-00'
        }
    ])


    return (
        <div>
            <h1>Bem vindo seu filho da putinha💋  ai ~~~~ que dilicia</h1>
            <h3>Aqui você pode visualizar todos os doadores do seu banco.</h3>
            {/* Pega todos os usuários e cria um card para cada */}
            <div>
                {users.map((user) => (
                    <CardPerfil user={user} />
                ))}
            </div>


        </div>
    )
}

export default Home