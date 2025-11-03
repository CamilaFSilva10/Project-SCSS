import styles from '../styles/NavbarItems.module.scss';
import { NavLink } from 'react-router-dom';

export const NavbarItems = ({ url, children, onClick }) => {
    return (
        <li className={styles.listItem} onClick={onClick}>
            <NavLink
                to={`/${url}`}
                className={({ isActive }) =>
                    isActive ? styles.active : undefined
                }
            >
                {children}
            </NavLink>
        </li>
    );
}

export default NavbarItems;