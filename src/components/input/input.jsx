import "./input.css";

function Input({ placeholder, type, inputText, setInputText }) {
  return (
    <>
      <input
        className="input"
        type={type}
        value={inputText}
        onChange={(e) => {
          setInputText(e.target.value);
        }}
        placeholder={placeholder}
      />
    </>
  );
}

export default Input;
