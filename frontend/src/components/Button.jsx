function Button({ text, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="
      bg-blue-600
      hover:bg-blue-700
      hover:scale-105
      text-white
      px-8
      py-4
      rounded-xl
      text-lg
      font-semibold
      shadow-lg
      transition-all
      duration-300
      "
    >
      {text}
    </button>
  );
}

export default Button;