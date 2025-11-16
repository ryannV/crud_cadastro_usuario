// images
import Trash from '../assets/trash.svg' 
import Pencil from '../assets/pencil.svg'

// styles
import styles from './Users.module.css'

// hooks
import useUsuarios  from '../hooks/usuarios.js'
import { useEffect } from 'react';

export default function Users({ onEditUser }) {
    const { usuarios, getUsers, deleteUsers} = useUsuarios();
    
    useEffect(() => {
        getUsers();
    }, []);

    return(
        <>
            {usuarios &&  usuarios.map((user) => (
                <section key={user.id} className={styles.card}>
                    <div>
                        <p>Nome:<span>{user.name}</span></p>
                        <p>Idade:<span>{user.age}</span></p>
                        <p>Email:<span>{user.email}</span></p>
                    </div>

                    <div className={styles.grid}>
                        <button onClick={() => onEditUser(user)}>
                            <img className={styles.img} src={Pencil} alt='lapis'/>
                        </button>

                         <button onClick={() => deleteUsers(user.id)}>
                            <img className={styles.img} src={Trash} alt="lixeira" />
                        </button>
                    </div>
                </section>
            ))}
        </>
    )
}