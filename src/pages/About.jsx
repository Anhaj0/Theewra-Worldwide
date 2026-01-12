export default function About() {
    return (
        <div className="py-section">
            <div className="container">

                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '6rem' }}>
                    <h1>Principled Consulting.</h1>
                    <p style={{ fontSize: '1.2rem' }}>
                        Theewra Worldwide was founded on the belief that integrity and insight are the most valuable currencies in business.
                    </p>
                </div>

                <div className="grid-2" style={{ alignItems: 'flex-start', marginBottom: '6rem' }}>
                    <div>
                        <h3>Our History</h3>
                        <p>
                            Established in Colombo, Theewra Worldwide has grown from a boutique advisory firm to a trusted partner for some of the region's most respected conglomerates.
                        </p>
                        <p>
                            We have successfully guided clients through economic recessions, policy shifts, and technological disruptions, always maintaining our focus on long-term value creation.
                        </p>
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"
                            alt="Team Meeting"
                            style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '4px', marginTop: '2rem' }}
                        />
                    </div>
                    <div style={{ background: '#F4F6F7', padding: '3rem' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Our Values</h3>
                        <ul style={{ display: 'grid', gap: '1rem' }}>
                            <li><strong>Integrity:</strong> We tell you what you need to hear, not just what you want to hear.</li>
                            <li><strong>Discretion:</strong> We treat client confidentiality as sacrosanct.</li>
                            <li><strong>Excellence:</strong> We do not settle for "good enough."</li>
                        </ul>
                    </div>
                </div>

                <div>
                    <h2 className="text-center" style={{ marginBottom: '3rem' }}>Why Clients Choose Us</h2>
                    <div className="grid-3">
                        <div className="text-center">
                            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1C2533', marginBottom: '0.5rem' }}>15+</div>
                            <p>Years of Excellence</p>
                        </div>
                        <div className="text-center">
                            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1C2533', marginBottom: '0.5rem' }}>200+</div>
                            <p>Projects Delivered</p>
                        </div>
                        <div className="text-center">
                            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1C2533', marginBottom: '0.5rem' }}>$50M+</div>
                            <p>Client Value Generated</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
