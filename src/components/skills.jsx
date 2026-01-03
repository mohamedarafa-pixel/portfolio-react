import styles from './skills.module.css';

function Skills() {
    const skillsData = {
        languages: ['JavaScript', 'Python', 'html', 'css'],
        frameworks: ['React', 'Node.js'],
        tools: ['Git', 'vite','jupyter'],
    };
    
    return (
        <section className={styles.section}>
            <h2 className={styles.title}>My Skills</h2>
            
            <h3 className={styles.subtitle}>Languages</h3>
            <ul className={`${styles.list} ${styles.languagesList}`}>
                {skillsData.languages.map((lang, index) => (
                    <li key={index}>{lang}</li>
                ))}
            </ul>   
            
            <h3 className={styles.subtitle}>Frameworks</h3>
            <ul className={styles.list}>
                {skillsData.frameworks.map((framework, index) => (
                    <li key={index}>{framework}</li>
                ))} 
            </ul>
            
            <h3 className={styles.subtitle}>Tools</h3>
            <ul className={styles.list}>
                {skillsData.tools.map((tool, index) => (
                    <li key={index}>{tool}</li>
                ))}
            </ul>
        </section>
    );
}

export default Skills;