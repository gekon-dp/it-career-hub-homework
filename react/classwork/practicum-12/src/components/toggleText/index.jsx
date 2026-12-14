import { useRef, useState } from "react";

function ToggleText() {
  const textRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);
  const [duration, setDuration] = useState(1);

  const handleToggle = () => {
    const textStyle = textRef.current.style;

    textStyle.transition = `max-height ${duration}s ease, opacity ${duration}s ease`;

    if (isVisible) {
      textStyle.maxHeight = "0";
      textStyle.opacity = "0";
    } else {
      textStyle.maxHeight = "200px";
      textStyle.opacity = "1";
    }
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={handleToggle}>
        {isVisible ? "Hide text" : "Show text"}
      </button>
      <input
        type="number"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        style={{ marginLeft: "10px" }}
        placeholder="Enter text"
      />
      <div ref={textRef}>This is a text that will be hidden and shown</div>
    </div>
  );
}
export default ToggleText;
