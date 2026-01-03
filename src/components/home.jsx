import styles from "./home.module.css";

function Home() {
  const handleViewProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.container}>
        <h2 className={styles.title}>Mohamed Amine</h2>
        <p className={styles.subtitle}> i'm a junior web developer , i did my studies on computer science and i'm passionate about creating responsive websites and web applications.</p>
        <button className={styles.button} onClick={handleViewProjects}>
          View Projects
        </button>
    </section>
  );
}
export default Home;