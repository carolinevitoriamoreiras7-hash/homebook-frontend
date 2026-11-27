import { RegisterForm } from '../components/RegisterForm'
import styles from '../styles/pages/RegisterPage.module.css'

function Register() {
    return(
        <div className={styles.wrapper}>
            <RegisterForm/>
        </div>
    )
}
export { Register }