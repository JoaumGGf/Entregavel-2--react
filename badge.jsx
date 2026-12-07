function Badge({ children, variant = "pending" }) {

    const variants = {
        pending: "bg-yellow-100 text-yellow-800",
        progress: "bg-blue-100 text-blue-800",
        completed: "bg-green-100 text-green-800"
    };

    return (
        <span
            className={`px-3 py-1 rounded-full text-sm font-medium
                ${variants[variant] || variants.pending}`}
        >
            {children}
        </span>
    );
}

export default Badge;