// styles
import styles from './Login.module.css'

// components
import Users from '../../components/Users';

// hooks
import { useRef, useState } from 'react';
import useUsuarios from '../../hooks/usuarios'

export default function Login() {
    // const inputName = useRef();
    // const inputAge = useRef();
    // const inputEmail = useRef();

    const [inputName, setInputName] = useState("");
    const [inputAge, setInputAge] = useState("");
    const [inputEmail, setInputEmail] = useState("");
    const [editId, setEditId] = useState(null);

    const { postUsers, updateUsers } = useUsuarios();

    function handleName(e){
        e.preventDefault();
        setInputName(e.target.value)
    }

    function handleAge(e){
        e.preventDefault();
        setInputAge(e.target.value)
    }

    function handleEmail(e){
        e.preventDefault();
        setInputEmail(e.target.value)
    }

    function handleEditUser(user) {
        setInputName(user.name);
        setInputAge(user.age);
        setInputEmail(user.email);
        setEditId(user.id);
    }

    function handleSubmit() {
        if (editId) {
            updateUsers(editId, inputName, inputAge, inputEmail);

            setEditId(null);
        } else {
            postUsers({ inputName, inputAge, inputEmail });
        }

        setInputName("");
        setInputAge("");
        setInputEmail("");
    }

    

    return(
        <div>
            <form>
                <h1>{editId ? "Editar Usuário" : "Cadastre um Usuário"}</h1>
                <input type="text" name='nome' placeholder='Nome' onChange={handleName} value={inputName}/>
                <input type="number" name='idade' placeholder='Idade' onChange={handleAge} value={inputAge}/>
                <input type="email" name="email" placeholder='Email' onChange={handleEmail} value={inputEmail}/>

                <input type="submit" value={editId ? "Editar" : "Cadastrar"} onClick={handleSubmit}/>
            </form>

            <Users onEditUser={handleEditUser} />
        </div>
    )
}