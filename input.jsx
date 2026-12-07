function Input({
    label,
    placeholder,
    type = "text",
    variant = "default",
    value,
    onChange
}) {

    const variants = {
        default: "border-gray-300 focus:ring-indigo-500",
        error: "border-red-500 focus:ring-red-500",
        success: "border-green-500 focus:ring-green-500"
    };

    return (
        <label className="block">

            <span className="block mb-2 font-medium text-gray-700">
                {label}
            </span>

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className={`w-full border rounded-lg px-4 py-3
                    outline-none focus:ring-2
                    ${variants[variant] || variants.default}`}
            />

        </label>
    );
}

export default Input;