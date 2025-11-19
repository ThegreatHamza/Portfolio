import { cvData } from '../data/cv'

const About = () => {
    const { bio } = cvData.personalInfo

    return (
        <section id="about" className="section" style={{ background: 'var(--surface)' }}>
            <div className="container">
                <h2 className="section-title">À Propos</h2>
                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    fontSize: '1.1rem',
                    color: 'var(--text-light)',
                    textAlign: 'center'
                }}>
                    <p>{bio}</p>
                </div>
            </div>
        </section>
    )
}

export default About
