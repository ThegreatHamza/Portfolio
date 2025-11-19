import { cvData } from '../data/cv'

const Hero = () => {
    const { name, title, quote } = cvData.personalInfo

    return (
        <section className="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            background: 'linear-gradient(135deg, var(--bg) 0%, #e2e8f0 100%)',
            padding: '0 1rem'
        }}>
            <div className="container animate-fade-in">
                <h1 style={{
                    fontSize: 'clamp(3rem, 8vw, 5rem)',
                    fontWeight: '800',
                    color: 'var(--primary)',
                    lineHeight: '1.1',
                    marginBottom: '1rem'
                }}>
                    {name}
                </h1>
                <h2 style={{
                    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                    color: 'var(--accent)',
                    fontWeight: '600',
                    marginBottom: '2rem'
                }}>
                    {title}
                </h2>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-light)',
                    fontStyle: 'italic',
                    maxWidth: '600px',
                    margin: '0 auto 3rem'
                }}>
                    "{quote}"
                </p>
                <a href="#contact" className="btn btn-primary">
                    Contact Me
                </a>
            </div>
        </section>
    )
}

export default Hero
