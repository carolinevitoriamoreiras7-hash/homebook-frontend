import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import styles from '../styles/components/PublicLayout.module.css'
function PublicLayout() {
    return (
        <div className={styles.shell}>
            <a href="#conteúdo-principal" className={styles.skipLink}>
            Pular o conteúdo
            </a>
            <Header />
            <main id="#conteúdo-principal" className={styles.content}>
                <Outlet/>
            </main>
        </div>
    )
} export { PublicLayout } 