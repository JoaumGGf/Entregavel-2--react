function Alert({ children, variant = "success" }) {

    const variants = {
        success: "bg-green-100 text-green-800 border-green-300",
        error: "bg-red-100 text-red-800 border-red-300",
        warning: "bg-yellow-100 text-yellow-800 border-yellow-300"
    };

    return (
        <div
            role="alert"
            className={`border rounded-lg p-4
                ${variants[variant] || variants.success}`}
        >
            {children}
        </div>
    );
}

export default Alert;