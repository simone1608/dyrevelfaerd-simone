import "../style/newsletter.scss";

export default function Newsletter() {
    return (
        <section className="newsletter">
            <div className="newsletter-text">
                <h2>Tilmeld dig vores nyhedsbrev</h2>
                <p>
                    Få inspiration og nyheder om dyrevelfærd
                </p>
                <p>
                    og vores arbejde, direkte i din indbakke.
                </p>
            </div>

            <form className="newsletter-form">
                <input type="text" placeholder="Navn" aria-label="Navn" />

                <input type="email" placeholder="Email" aria-label="Email" />

                <button type="button">
                    Tilmeld
                </button>
            </form>
        </section>
    );
}
