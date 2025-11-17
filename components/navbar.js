class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    background: white;
                    padding: 1rem 2rem;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #6366f1;
                    text-decoration: none;
                }
                .nav-links {
                    display: flex;
                    gap: 1.5rem;
                    align-items: center;
                }
                .nav-link {
                    color: #4b5563;
                    text-decoration: none;
                    font-weight: 500;
                    transition: color 0.2s;
                }
                .nav-link:hover {
                    color: #6366f1;
                }
                .language-switcher {
                    display: flex;
                    gap: 0.5rem;
                }
                .language-btn {
                    padding: 0.25rem 0.5rem;
                    border-radius: 4px;
                    font-size: 0.875rem;
                    cursor: pointer;
                }
                .language-btn.active {
                    background: #6366f1;
                    color: white;
                }
                .login-btn {
                    background: #6366f1;
                    color: white;
                    padding: 0.5rem 1rem;
                    border-radius: 6px;
                    font-weight: 500;
                    transition: background 0.2s;
                }
                .login-btn:hover {
                    background: #4f46e5;
                }
            </style>
            <nav>
                <div class="container">
                    <a href="/" class="logo">Bookify</a>
                    <div class="nav-links">
                        <div class="language-switcher">
                            <button class="language-btn active">UZ</button>
                            <button class="language-btn">RU</button>
                            <button class="language-btn">EN</button>
                        </div>
                        <a href="#" class="nav-link">Become a Seller</a>
                        <a href="#" class="login-btn">Login</a>
                    </div>
                </div>
            </nav>
        `;
    }
}
customElements.define('custom-navbar', CustomNavbar);