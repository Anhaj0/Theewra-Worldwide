import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <>
            {/* Hero */}
            <section className="py-section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
                <div className="container">
                    <div style={{ maxWidth: '700px' }}>
                        <h1 style={{ fontSize: '3.5rem', marginBottom: '2rem' }}>
                            Strategic clarity in a complex world.
                        </h1>
                        <p style={{ fontSize: '1.25rem', color: '#555', marginBottom: '3rem', maxWidth: '600px' }}>
                            We partner with established enterprises to navigate transition, optimize operations, and secure sustainable growth through principled management consulting.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/contact" className="btn btn-primary">Request a Consultation</Link>
                            <Link to="/about" className="btn btn-outline">Our Approach</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Philosophy */}
            <section className="bg-light py-section">
                <div className="container">
                    <div className="grid-2" style={{ alignItems: 'center' }}>
                        <div>
                            <h2>Not just advice. Solutions.</h2>
                            <p>
                                Many consultants offer theories. Theewra Worldwide offers roadmaps.
                                Our team brings decades of operational experience to the table, focusing
                                on what is practical, executable, and measurable.
                            </p>
                            <p>
                                We believe that true business resilience comes from strong foundations—clear governance, efficient processes, and aligned leadership.
                            </p>
                        </div>
                        <div style={{ background: '#E0E5E9', height: '100%', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ color: '#8A959E', letterSpacing: '2px' }}>[Image: Office Interior / Boardroom]</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="py-section">
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '4rem' }}>
                        <h2>Core Practice Areas</h2>
                        <p>Focused expertise for critical business functions.</p>
                    </div>

                    <div className="grid-3">
                        {[
                            { title: "Strategic Advisory", desc: "Long-term planning, market entry strategy, and organizational restructuring." },
                            { title: "Operational Excellence", desc: "Process optimization, supply chain efficiency, and cost management." },
                            { title: "Risk & Governance", desc: "Compliance frameworks, internal controls, and corporate governance standards." }
                        ].map(s => (
                            <div key={s.title} style={{ padding: '2rem', border: '1px solid #eee' }}>
                                <h3 style={{ fontSize: '1.25rem' }}>{s.title}</h3>
                                <p style={{ fontSize: '0.95rem', margin: 0 }}>{s.desc}</p>
                                <Link to="/services" style={{ display: 'inline-block', marginTop: '1rem', fontSize: '0.9rem', textDecoration: 'underline' }}>Learn more</Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
