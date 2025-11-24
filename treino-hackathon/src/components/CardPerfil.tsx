import React from 'react'
import type Usuario from '../interfaces/Usuario';
import {Trash, SquarePen} from 'lucide-react';



function CardPerfil( {user}:{user:Usuario} ) {
    const handleEditarPerfil = () => {
        // Lógica para editar o perfil
        console.log("Editar perfil clicado");
    }

    const handleExcluirPerfil = () => {
        // Lógica para excluir o perfil
        console.log("Excluir perfil clicado");
    }
  return (
    <div>
        <div>
            <div>
                <img src="https://api.dicebear.com/9.x/miniavs/svg?seed=vitorreis.svg" alt="Imagem de perfil do usuário" />
            </div>
            <div>
                <h2>{user.nome} <span>{user.tipoSanguineo}</span></h2>
                <p>{user.idade}</p>
                <p>{user.peso}</p>
            </div>
        </div>
        <div>
            <button onClick={handleEditarPerfil}>
                <SquarePen size={32} />
                Editar Perfil
            </button> 
            
            <button onCanPlay={handleExcluirPerfil}>
                <Trash size={32}/>
                Excluir Perfil
            </button> 
        </div>

    </div>
  )
}

export default CardPerfil