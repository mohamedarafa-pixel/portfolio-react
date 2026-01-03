import styles from './contact.module.css';
function Contact() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Contact Me</h2>
      <p>Feel free to reach out to me at:</p>
      <ul className={styles.list}>
        <li>Email: <a href="mailto:mohamedaminearafa@gmail.com">mohamedaminearafa@gmail.com</a></li>
        <li>github: <a href="https://github.com/mohamedarafa-pixel" target="_blank">github.com/mohamedarafa-pixel</a></li>
        <li>whatsapp: (123) 456-7890</li>
      </ul>
    </section>
    );
}
export default Contact;