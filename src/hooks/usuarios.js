import api from '../services/api';
import { useEffect, useState } from 'react';

export default function Usuarios(){
    const [usuarios, setUsuarios] = useState([]);

    async function getUsers(){
        const usuariosApi = await api.get('/usuarios');
        setUsuarios(usuariosApi.data)
    }

    async function deleteUsers(id) {
        await api.delete(`/usuarios/${id}`)
        getUsers();
    }

    async function postUsers({inputName, inputAge, inputEmail}){
        await api.post('/usuarios', {
            name: inputName,
            age: inputAge,
            email: inputEmail
        });
        getUsers();
    }

    async function updateUsers(id, inputName, inputAge, inputEmail){
        await api.put(`/usuarios/${id}`, {
            name: inputName,
            age: inputAge,
            email: inputEmail
        });
        getUsers();
    }

    return {
        usuarios,
        getUsers,
        deleteUsers,
        postUsers, 
        updateUsers
    };
}