import Star from "../assets/icons/star.svg";
import StarOuter from "../assets/icons/starOuter.svg";

interface ITestimonialCardProps {
    profileImage: string;
    testimony: string;
    rating: number;
    name: string;
    role: string;
}

export default function TestimonialCard({
    profileImage,
    testimony,
    rating,
    name,
    role,
}: ITestimonialCardProps) {
    return (
        <div className="carousel-card">
            <img src={profileImage} alt={`Imagem perfil ${name}`} />
            <span className="testimony">
                <p>{testimony}</p>
            </span>
            <span className="rating">
                {[1, 2, 3, 4, 5].map((starIndex) => (
                    <img
                        key={starIndex}
                        src={starIndex <= rating ? Star : StarOuter}
                        alt={starIndex <= rating ? "ícone estrela" : "ícone estrela sem fundo"}
                        width={22}
                        height={20}
                    />
                ))}
            </span>
            <span className="names">
                <p>{name}</p>
                <p>{role}</p>
            </span>
        </div>
    );
}