class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background: white;
                    padding: 3rem 2rem;
                    border-top: 1px solid #e5e7eb;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 2rem;
                }
                .footer-column h3 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    margin-bottom: 1rem;
                    color: #111827;
                }
                .footer-column ul {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .footer-column li {
                    margin-bottom: 0.75rem;
                }
                .footer-column a {
                    color: #6b7280;
                    text-decoration: none;
                    transition: color 0.2s;
                }
                .footer-column a:hover {
                    color: #6366f1;
                }
                .copyright {
                    text-align: center;
                    margin-top: 3rem;
                    padding-top: 2rem;
                    border-top: 1px solid #e5e7eb;
                    color: #9ca3af;
                }
            </style>
            <footer>
                <div class="container">
                    <div class="footer-column">
                        <h3>Company</h3>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Press</a></li>
                        </ul>
                    </div>
                    <div class="footer-column">
                        <h3>Support</h3>
                        <ul>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Safety Center</a></li>
                            <li><a href="#">Community Guidelines</a></li>
                        </ul>
                    </div>
                    <div class="footer-column">
                        <h3>Legal</h3>
                        <ul>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Cookie Policy</a></li>
                        </ul>
                    </div>
                    <div class="footer-column">
                        <h3>Download App</h3>
                        <div class="app-buttons">
                            <button style="background: black; color: white; padding: 0.5rem 1rem; border-radius: 8px; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                                <i class="fab fa-apple"></i> App Store
                            </button>
                            <button style="background: black; color: white; padding: 0.5rem 1rem; border-radius: 8px; display: flex; align-items: center; gap: 0.5rem;">
                                <i class="fab fa-google-play"></i> Google Play
                            </button>
                        </div>
                    </div>
                </div>
                <div class="copyright">
                    © 2023 Bookify. All rights reserved.
                </div>
            </footer>
        `;
    }
}
customElements.define('custom-footer', CustomFooter);