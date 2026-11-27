import { Link } from "react-router-dom";
import styles from '../styles/components/LandingCTA.module.css'
import buttonStyles from '../styles/components/Button.module.css'

function LandingCTA() {
    return(
        <section className={styles.wrapper}>
            <h2 className={styles.titulo}> Pronto para organizar sua rotina?</h2>
            <Link to="/Register"
            className={`
            ${buttonStyles.button} 
            ${buttonStyles.primary} 
            ${buttonStyles.lg}
            `}> Comece Agora!</Link>
        </section>
    )
}export {LandingCTA}
