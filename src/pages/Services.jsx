export default function Services() {
    return (
        <div className="py-section">
            <div className="container">
                <h1 style={{ marginBottom: '1rem' }}>Our Expertise</h1>
                <p style={{ maxWidth: '700px', fontSize: '1.2rem', marginBottom: '5rem' }}>
                    We provide specialized consulting services tailored to the unique regulatory and economic landscape of Sri Lanka and the broader region.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>

                    {/* Service 1 */}
                    <div className="grid-2" style={{ borderTop: '1px solid #eee', paddingTop: '3rem', alignItems: 'center' }}>
                        <div>
                            <h2>Business Strategy & Advisory</h2>
                            <img
                                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
                                alt="Strategy"
                                style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '4px', marginTop: '1rem', display: 'block' }}
                            />
                        </div>
                        <div>
                            <p>
                                In an era of rapid change, static business plans are obsolete. We help leadership teams develop dynamic strategies that can withstand market volatility.
                            </p>
                            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
                                <li>Market Entry & Feasibility Studies</li>
                                <li>Mergers & Acquisitions (M&A) Support</li>
                                <li>Succession Planning for Family Businesses</li>
                            </ul>
                            <p><strong>Outcome:</strong> Clear strategic direction and improved resource allocation.</p>
                        </div>
                    </div>

                    {/* Service 2 */}
                    <div className="grid-2" style={{ borderTop: '1px solid #eee', paddingTop: '3rem', alignItems: 'center' }}>
                        <div>
                            <h2>Operational Improvement</h2>
                            <img
                                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
                                alt="Operations"
                                style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '4px', marginTop: '1rem', display: 'block' }}
                            />
                        </div>
                        <div>
                            <p>
                                Inefficiency bleeds profit. We diagnose bottlenecks in your value chain and implement lean methodologies to streamline workflows without sacrificing quality.
                            </p>
                            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
                                <li>Supply Chain Optimization</li>
                                <li>Business Process Re-engineering (BPR)</li>
                                <li>Cost Reduction Programs</li>
                            </ul>
                            <p><strong>Outcome:</strong> Reduced overheads and faster turnaround times.</p>
                        </div>
                    </div>

                    {/* Service 3 */}
                    <div className="grid-2" style={{ borderTop: '1px solid #eee', paddingTop: '3rem', alignItems: 'center' }}>
                        <div>
                            <h2>Financial Management</h2>
                            <img
                                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
                                alt="Finance"
                                style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '4px', marginTop: '1rem', display: 'block' }}
                            />
                        </div>
                        <div>
                            <p>
                                Robust financial health is the bedrock of longevity. We assist in structuring your finances to support investment and weather economic downturns.
                            </p>
                            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
                                <li>Cash Flow Management</li>
                                <li>Investment Appraisal</li>
                                <li>Capital Structure Optimization</li>
                            </ul>
                            <p><strong>Outcome:</strong> Improved liquidity and financial stability.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
