
import './notFound.scss';

export default function NotFound() {
    return (
        <main className="notfound">
            <section className="notfound-content">

                <div className="notfound-info">

                    <h1>
                        4<span>0</span>4
                    </h1>

                    <h2>
                        PÁGINA NÃO <span>ENCONTRADA</span>
                    </h2>

                    <p>
                        A página que você está procurando não existe,
                        foi removida ou o link está incorreto.
                    </p>

                    <a href="/" className="notfound-button">
                        <span className="home-icon"><i className='fa-solid fa-house' /></span>
                        Voltar para a página inicial
                        <span className="arrow">›</span>
                    </a>

                </div>

                <div className="notfound-mascot">

                    <div className="mascot-lightning">〰</div>

                    <img src="./Assets/Images/Nuvexa-Logo.png" alt="" />

                </div>

            </section>
        </main>
    );
}