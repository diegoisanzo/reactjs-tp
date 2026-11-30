import styles from './Footer.module.css'

export function Footer() {
    const currentYear = new Date().getFullYear().toString(10);

    return (
        <footer className={`${styles.footer} container`}>
            <p className="lead">
                Powered by ReactJS.
                <br />
                Curso Talento Tech 2026.
                <br />
                Diego Sanzo
                <br />
                &copy; {currentYear}
            </p>
        </footer>
    );
}