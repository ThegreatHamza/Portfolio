import { cvData } from '../data/cv'

const Education = () => {
    const { education } = cvData

    return (
        <section id="education" className="section" style={{ background: 'var(--surface)' }}>
            <div className="container">
                <h2 className="section-title">Formation</h2>
                <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
                    {/* Timeline line */}
                    <div style={{
                        position: 'absolute',
                        left: '0',
                        top: '0',
                        bottom: '0',
                        width: '2px',
                        background: 'var(--border)',
                        display: 'none', // Hidden on mobile, could enable on desktop with media query
                        md: { display: 'block' }
                    }}></div>

                    <div style={{ display: 'grid', gap: '2rem' }}>
                        {education.map((edu, index) => (
                            <div key={index} style={{
                                position: 'relative',
                                paddingLeft: '1.5rem',
                                borderLeft: '2px solid var(--accent)'
                            }}>
                                <span style={{
                                    display: 'inline-block',
                                    background: 'var(--accent)',
                                    color: 'white',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '1rem',
                                    fontSize: '0.85rem',
                                    marginBottom: '0.5rem'
                                }}>
                                    {edu.year}
                                </span>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--primary)', marginBottom: '0.25rem' }}>
                                    {edu.degree}
                                </h3>
                                <p style={{ color: 'var(--text-light)' }}>
                                    {edu.institution}
                                </p>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', fontStyle: 'italic' }}>
                                    {edu.location}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Education
