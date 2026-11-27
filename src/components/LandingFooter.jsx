import { Link } from "react-router-dom";
import styles from '../styles/components/LandingFooter.module.css'

function LandingFooter(){
    return(
        <footer className={styles.footer}>
            <span className={styles.marca}>Todo-list</span>
            <nav className={styles.nav}>
                <Link to="/" className={styles.Link}>Inicio</Link>
                <Link to="/about" className={styles.Link}>Sobre</Link>
                <Link to="/Register" className={styles.Link}>Cadastro</Link>
                <Link to="/Login" className={styles.Link}>Login</Link>
            </nav>
            <p className={styles.copyright}>
                Desenvolvido por Caroline Vitória - Projeto de estudo senac tec
            </p>
        </footer>
    )
}export {LandingFooter}