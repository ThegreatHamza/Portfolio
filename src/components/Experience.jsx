import { cvData } from '../data/cv'

const Experience = () => {
    const { experience } = cvData

    return (
        <section id="experience" className="section">
            <div className="container">
                <h2 className="section-title">Expérience Professionnelle</h2>
                <div style={{ display: 'grid', gap: '2rem' }}>
                    {experience.map((exp, index) => (
                        <div key={index} style={{
                            background: 'var(--surface)',
                            padding: '2rem',
                            borderRadius: '1rem',
                            boxShadow: 'var(--shadow-sm)',
                            borderLeft: '4px solid var(--accent)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--primary)' }}>{exp.role}</h3>
                                <span style={{ color: 'var(--accent)', fontWeight: '500' }}>{exp.period}</span>
                            </div>
                            <div style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>
                                <span style={{ fontWeight: '600' }}>{exp.company}</span>
                                {exp.location && <span> | {exp.location}</span>}
                            </div>
                            {exp.description && (
                                <p style={{ color: 'var(--text)' }}>{exp.description}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
