import { cvData } from '../data/cv'

const Skills = () => {
    const { skills } = cvData

    return (
        <section id="skills" className="section" style={{ background: 'var(--primary)', color: 'white' }}>
            <div className="container">
                <h2 className="section-title" style={{ color: 'white' }}>Compétences</h2>

                <div style={{ display: 'grid', md: { gridTemplateColumns: '1fr 1fr' }, gap: '4rem' }}>
                    {/* Languages */}
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--accent)' }}>Langues</h3>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {skills.languages.map((lang, index) => (
                                <div key={index} style={{
                                    background: 'rgba(255,255,255,0.1)',
                                    padding: '1rem',
                                    borderRadius: '0.5rem',
                                    display: 'flex',
                                    justifyContent: 'space-between'
                                }}>
                                    <span style={{ fontWeight: '600' }}>{lang.name}</span>
                                    <span style={{ opacity: 0.8 }}>{lang.level}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Software */}
                    <div style={{ marginTop: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--accent)' }}>Logiciels Maîtrisés</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                            {skills.software.map((soft, index) => (
                                <span key={index} style={{
                                    background: 'var(--accent)',
                                    color: 'white',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '2rem',
                                    fontSize: '0.9rem',
                                    fontWeight: '500'
                                }}>
                                    {soft}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skills
