export default function Contact() {
    return (
        <div className="py-section">
            <div className="container">

                <div className="grid-2">
                    <div>
                        <h1>Begin the Conversation</h1>
                        <p style={{ fontSize: '1.2rem', marginBottom: '3rem' }}>
                            We invite you to discuss your business challenges with our senior consultants.
                            All inquiries are treated with strict confidentiality.
                        </p>

                        <div style={{ marginBottom: '3rem' }}>
                            <h3>Corporate Office</h3>
                            <p>
                                Level 14, West Tower,<br />
                                World Trade Center,<br />
                                Colombo 01, Sri Lanka.
                            </p>
                        </div>

                        <div>
                            <h3>Direct Lines</h3>
                            <p>T: +94 11 200 8888</p>
                            <p>E: consult@theewra.com</p>
                        </div>
                    </div>

                    <div style={{ background: '#F9FAFB', padding: '3rem', border: '1px solid #eee' }}>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
                                <input type="text" style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', fontFamily: 'inherit' }} />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Company Organization</label>
                                <input type="text" style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', fontFamily: 'inherit' }} />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
                                <input type="email" style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', fontFamily: 'inherit' }} />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Nature of Inquiry</label>
                                <select style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', fontFamily: 'inherit' }}>
                                    <option>General Business Consulting</option>
                                    <option>Strategic Planning</option>
                                    <option>Operational Review</option>
                                    <option>Financial Advisory</option>
                                </select>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
                                <textarea style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', fontFamily: 'inherit', minHeight: '120px' }}></textarea>
                            </div>

                            <button className="btn btn-primary" style={{ width: '100%' }}>Submit Inquiry</button>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
}
