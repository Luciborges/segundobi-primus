interface ICardProps {
    icon: string;
    altText: string;
    title: string;
    description: string;
}

export default function Card({ icon, altText, title, description }: ICardProps) {
    return (
        <div className="card">
            <span>
                <img src={icon} alt={altText} width={64} height={64} />
            </span>
            <div>
                <h3>{title}</h3>
                <p>{description}</p>
                <hr />
            </div>
        </div>
    );
}