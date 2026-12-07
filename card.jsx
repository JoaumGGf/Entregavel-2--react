function Card({ titulo, descricao, children, variant = "default" }) {

    const variants = {
        default: "bg-white border-gray-200",
        primary: "bg-indigo-50 border-indigo-200",
        success: "bg-green-50 border-green-200"
    };

    return (
        <div
            className={`border rounded-xl shadow-sm p-6
                ${variants[variant] || variants.default}`}
        >

            <h2 className="text-xl font-bold text-gray-800 mb-2">
                {titulo}
            </h2>

            <p className="text-gray-500 mb-4">
                {descricao}
            </p>

            {children}

        </div>
    );
}

export default Card;