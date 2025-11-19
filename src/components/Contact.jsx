import { cvData } from '../data/cv'

const Contact = () => {
    const { email, phone, location } = cvData.personalInfo

    return (
        <section id="contact" className="section" style={{ background: 'var(--primary)', color: 'white' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h2 className="section-title" style={{ color: 'white' }}>Contactez-moi</h2>
                <p style={{ maxWidth: '600px', margin: '0 auto 3rem', opacity: '0.9' }}>
                    Je suis prêt à apporter une valeur ajoutée immédiate à tout projet d'ingénierie. N'hésitez pas à me contacter.
                </p>

                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: '2rem'
                }}>
                    <a href={`mailto:${email}`} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '1rem 2rem',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '0.5rem',
                        transition: 'all 0.3s ease'
                    }} className="contact-card">
                        <span style={{ fontSize: '1.5rem' }}>✉️</span>
                        <span>{email}</span>
                    </a>

                    <a href={`tel:${phone}`} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '1rem 2rem',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '0.5rem',
                        transition: 'all 0.3s ease'
                    }} className="contact-card">
                        <span style={{ fontSize: '1.5rem' }}>📞</span>
                        <span>{phone}</span>
                    </a>

                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '1rem 2rem',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '0.5rem'
                    }}>
                        <span style={{ fontSize: '1.5rem' }}>📍</span>
                        <span>{location}</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
