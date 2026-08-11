function Button({ text, onClick }) {
  return (
    <button 
      className="common-btn"
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;