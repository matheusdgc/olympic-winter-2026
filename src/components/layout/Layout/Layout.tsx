import { ReactNode } from 'react'
import Header from '../../common/Header/Header'
import Footer from '../../common/Footer/Footer'
import styles from './Layout.module.css'

interface LayoutProps {
  children?: ReactNode
}

function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles['layout__main']}>{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
