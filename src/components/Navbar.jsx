import styles from '../styles/Navbar.module.scss';
import NavbarItems from './NavbarItems';

import {
    AiOutlineHome,
    AiOutlineUser,
    AiOutlineMoon 
} from 'react-icons/ai';

export default function Navbar() {
    return (
        <div className={styles.container}>
            <nav className={styles.nav}>
                <ul>
                    <NavbarItems url="">
                        <AiOutlineHome />
                        <h3>Home</h3>
                    </NavbarItems>
                    
                    <NavbarItems url="user">
                        <AiOutlineUser />
                        <h3>Usuario</h3>
                    </NavbarItems>
                    
                    <NavbarItems url="darkLight">
                        <AiOutlineMoon />
                        <h3>Dark/Light</h3>
                    </NavbarItems>
                </ul>
            </nav>
        </div>
    );
}