import { useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Logo from "../assets/icons/logo.svg";
import Menu from "../assets/icons/menu.svg";
import Close from "../assets/icons/close.svg";
import ShieldIcon from "../assets/icons/shield.svg";
import ClipboardIcon from "../assets/icons/clipboard.svg";
import ChartIcon from "../assets/icons/chart.svg";
import Check from "../assets/icons/check.svg";
import HeroRectangleOne from "../assets/images/rectangleOne.png";
import HeroRectangleTwo from "../assets/images/rectangleTwo.png";
import Button from "../components/Button";
import Card from "../components/Card";
import TestimonialCard from "../components/TestimonialCard";
import "../styles/header.css";
import "../styles/hero.css";
import "../styles/solution.css";
import "../styles/testimonials.css";
import "../styles/pricing.css";
import "../styles/contact.css";
import "../styles/utility.css";

const testimonialsData = [
    {
        profileImage: ShieldIcon,
        testimony:
            "Antes da Primus, controlávamos centenas de fichas de EPI em papel. Hoje temos assinatura digital e alertas automáticos de vencimento do CA sem dor de cabeça.",
        rating: 5,
        name: "Carlos Mendes",
        role: "Engenheiro de Segurança do Trabalho",
    },
    {
        profileImage: ClipboardIcon,
        testimony:
            "Reduzimos em 70% o tempo gasto preparando documentação para auditorias de NR-12 e NR-35. Toda a equipe de campo se adaptou na primeira semana.",
        rating: 5,
        name: "Fernanda Oliveira",
        role: "Coordenadora de SST - Metalúrgica Sul",
    },
    {
        profileImage: ChartIcon,
        testimony:
            "Os indicadores de prevenção nos ajudaram a zerar os afastamentos no último semestre. É uma ferramenta indispensável para qualquer gestor industrial.",
        rating: 4,
        name: "Ricardo Almeida",
        role: "Gerente Industrial - Construtora Alfa",
    },
];

export default function Home() {
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [captchaValidated, setCaptchaValidated] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const recaptchaRef = useRef<ReCAPTCHA>(null);

    useEffect(() => {
        const html = document.querySelector("html");
        if (html) {
            html.style.overflow = showMobileMenu ? "hidden" : "auto";
        }
    }, [showMobileMenu]);

    function handleCaptcha(value: string | null) {
        setCaptchaValidated(Boolean(value));
    }

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        if (!captchaValidated) {
            toast.warning("Por favor, marque a caixa 'Não sou um robô' antes de enviar.");
            return;
        }

        setIsSending(true);

        try {
            const response = await fetch("/api/send-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, message }),
            });

            const body = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(body.error ?? "Erro ao enviar mensagem.");
            }

            toast.success("Mensagem enviada! Nossa equipe de SST responderá em breve.");
            setEmail("");
            setMessage("");
            setCaptchaValidated(false);
            recaptchaRef.current?.reset();
        } catch (error) {
            const errorMessage =
                error instanceof Error ? error.message : "Falha ao enviar o e-mail.";
            toast.error(errorMessage);
        } finally {
            setIsSending(false);
        }
    }

    return (
        <>
            <ToastContainer position="bottom-right" autoClose={4000} />

            <header className="container py-sm">
                <nav className="flex items-center justify-between">
                    <img src={Logo} alt="Logo Primus" width={220} height={80} />

                    <div className="desktop-only">
                        <ul className="flex gap-1">
                            <li>
                                <a href="#">Home</a>
                            </li>
                            <li>
                                <a href="#solution">Soluções</a>
                            </li>
                            <li>
                                <a href="#testimonials">Depoimentos</a>
                            </li>
                            <li>
                                <a href="#pricing">Preços</a>
                            </li>
                            <li>
                                <a href="#contact">Contato</a>
                            </li>
                        </ul>
                    </div>

                    <div className="desktop-only">
                        <div className="flex items-center">
                            <a className="reverse-color ml-lg" href="">Login</a>
                            <Button text="Cadastre-se" />
                        </div>
                    </div>

                    <div className="mobile-menu">
                        {showMobileMenu ? (
                            <div className="mobile-menu-content">
                                <div className="container flex">
                                    <ul>
                                        <li>
                                            <a onClick={() => setShowMobileMenu(false)} href="#">Home</a>
                                        </li>
                                        <li>
                                            <a onClick={() => setShowMobileMenu(false)} href="#solution">Soluções</a>
                                        </li>
                                        <li>
                                            <a onClick={() => setShowMobileMenu(false)} href="#testimonials">Depoimentos</a>
                                        </li>
                                        <li>
                                            <a onClick={() => setShowMobileMenu(false)} href="#pricing">Preços</a>
                                        </li>
                                        <li>
                                            <a onClick={() => setShowMobileMenu(false)} href="#contact">Contato</a>
                                        </li>
                                        <li>
                                            <a onClick={() => setShowMobileMenu(false)} className="reverse-color" href="#">Login</a>
                                        </li>
                                    </ul>
                                    <span onClick={() => setShowMobileMenu(!showMobileMenu)} className="btn-wrapper">
                                        <img src={Close} alt="ícone fechar menu" width={24} height={24} />
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <span onClick={() => setShowMobileMenu(!showMobileMenu)} className="btn-wrapper">
                                <img src={Menu} alt="ícone menu" width={24} height={24} />
                            </span>
                        )}
                    </div>
                </nav>
            </header>

            <section id="hero">
                <span className="desktop-only">
                    <img src={HeroRectangleTwo} alt="Retângulo um tela inicial" />
                </span>
                <img src={HeroRectangleOne} alt="Retângulo dois tela inicial" />

                <div className="container content">
                    <p className="desktop-only">
                        Segurança e conformidade em primeiro lugar
                    </p>
                    <h1>
                        Gestão inteligente de Segurança do Trabalho para proteger sua equipe e sua empresa!
                    </h1>
                    <p>
                        Controle entregas de EPIs, prazos de treinamentos, NRs e indicadores de prevenção em uma única plataforma simples e eficiente.
                    </p>
                    <div className="flex gap-1">
                        <span><Button text="Cadastre-se" /></span>
                        <span className="desktop-only">
                            <Button text="Veja mais" secondary />
                        </span>
                    </div>
                </div>
            </section>

            <section className="container" id="solution">
                <header>
                    <span>
                        <h2>Soluções</h2>
                        <span className="desktop-only">
                            <h2>Sob medida para sua empresa</h2>
                        </span>
                    </span>
                    <p>
                        Prevenção e tecnologia caminham juntas! A <strong>Primus </strong>
                        automatiza a rotina de Segurança do Trabalho para evitar multas,
                        reduzir acidentes e manter sua operação 100% em conformidade.
                    </p>
                </header>

                <section className="even-columns">
                    <Card
                        icon={ShieldIcon}
                        altText="ícone escudo de proteção"
                        title="Controle de EPIs"
                        description="Registre entregas com assinatura digital, acompanhe a validade do CA e receba alertas automáticos antes do vencimento."
                    />
                    <Card
                        icon={ClipboardIcon}
                        altText="ícone prancheta de normas"
                        title="Gestão de NRs e Treinamentos"
                        description="Organize certificações obrigatórias, cronogramas de reciclagem e documentação técnica (PGR e PCMSO) sem planilhas."
                    />
                    <Card
                        icon={ChartIcon}
                        altText="ícone gráfico de indicadores"
                        title="Indicadores e Auditorias"
                        description="Monitore taxas de frequência, inspeções de campo e planos de ação em tempo real com relatórios prontos para auditoria."
                    />
                </section>
            </section>

            <section id="testimonials">
                <header>
                    <span>
                        <p className="desktop-only">
                            Aprovado por especialistas em SST
                        </p>
                        <h2>Cada empresa importa!</h2>
                    </span>
                    <p>
                        Quem já adotou a Primus transformou a cultura de prevenção no dia a dia.
                        Veja como gestores e engenheiros de segurança estão simplificando a gestão de riscos.
                    </p>
                </header>

                <section className="carousel">
                    <div className="carousel-content">
                        {testimonialsData.map((item, index) => (
                            <TestimonialCard
                                key={`first-${index}`}
                                profileImage={item.profileImage}
                                testimony={item.testimony}
                                rating={item.rating}
                                name={item.name}
                                role={item.role}
                            />
                        ))}
                    </div>

                    <div className="carousel-content">
                        {testimonialsData.map((item, index) => (
                            <TestimonialCard
                                key={`second-${index}`}
                                profileImage={item.profileImage}
                                testimony={item.testimony}
                                rating={item.rating}
                                name={item.name}
                                role={item.role}
                            />
                        ))}
                    </div>
                </section>
            </section>

            <section id="pricing" className="container">
                <header>
                    <p className="desktop-only">Planos e preços</p>
                    <h2>Nossos planos</h2>
                </header>

                <section className="even-columns gap-1.5">
                    <div className="pricing-card">
                        <span className="plan">
                            <h3>Essencial</h3>
                            <p>Ideal para pequenas empresas iniciarem o controle digital de SST.</p>
                        </span>
                        <h2>Grátis</h2>
                        <Button text="Começar agora" secondary key="free" />
                        <span className="hr" />
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Até 15 colaboradores</p>
                        </span>
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Controle básico de entrega de EPIs</p>
                        </span>
                    </div>

                    <div className="pricing-card premium">
                        <span className="bonus">
                            <p>1º MÊS COM DESCONTO</p>
                        </span>
                        <span className="plan">
                            <h3>Profissional</h3>
                            <p>Gestão completa de NRs, EPIs e indicadores para equipes em crescimento.</p>
                        </span>
                        <span className="price">
                            <h2>R$ 199,90</h2>
                            <p>/mês</p>
                        </span>
                        <Button text="Assinar agora" key="premium" />
                        <span className="hr" />
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Até 150 colaboradores</p>
                        </span>
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Assinatura digital e alertas de CA</p>
                        </span>
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Gestão de PGR, PCMSO e treinamentos</p>
                        </span>
                    </div>

                    <div className="pricing-card">
                        <span className="plan">
                            <h3>Corporativo</h3>
                            <p>Para indústrias e operações multi-unidades com suporte dedicado.</p>
                        </span>
                        <span className="price">
                            <h2>R$ 499,90</h2>
                            <p>/mês</p>
                        </span>
                        <Button text="Falar com consultor" secondary key="enterprise" />
                        <span className="hr" />
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Colaboradores e filiais ilimitados</p>
                        </span>
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Integração com eSocial e BI avançado</p>
                        </span>
                    </div>
                </section>
            </section>

            <section id="contact" className="container">
                <header>
                    <p className="desktop-only">Fale conosco</p>
                    <h2>Entre em contato</h2>
                    <p>
                        Quer agendar uma demonstração gratuita da Primus ou tirar dúvidas sobre
                        adequação às NRs? Envie sua mensagem abaixo.
                    </p>
                </header>

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Seu melhor e-mail corporativo"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <textarea
                        placeholder="Conte-nos sobre sua empresa e suas necessidades em SST..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    />
                    <div className="recaptcha-wrapper">
                        <ReCAPTCHA
                            ref={recaptchaRef}
                            sitekey={
                                import.meta.env.VITE_RECAPTCHA_SITE_KEY ||
                                "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                            }
                            onChange={handleCaptcha}
                        />
                    </div>
                    <Button text={isSending ? "Enviando..." : "Enviar mensagem"} />
                </form>
            </section>

            <footer>
                <div className="container footer-content">
                    <img src={Logo} alt="Logo Primus" width={180} height={65} />
                    <p>© 2026 Primus SST. Todos os direitos reservados.</p>
                </div>
            </footer>
        </>
    );
}