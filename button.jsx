function Button({ children, variant = "primary", onClick }) {

    const variants = {
        primary: "bg-indigo-600 hover:bg-indigo-700 text-white",
        danger: "bg-red-600 hover:bg-red-700 text-white",
        success: "bg-green-600 hover:bg-green-700 text-white",
        secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800"
    };

    return (
        <button
            type="button"
            onClick={onClick}
            className={`px-4 py-2 rounded-lg font-medium transition
                ${variants[variant] || variants.primary}`}
        >
            {children}
        </button>
    );
}

export default Button;