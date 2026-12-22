import { useRef, useEffect } from "react";

export const ValueDisplay = ({ value }) => {
  const prevValueRef = useRef("");

  useEffect(() => {
    prevValueRef.current = value;
  }, [value]);

  return (
    <div className="values-box">
      <p className="value-text">
        <strong>Текущее значение:</strong> {value || "—"}
      </p>
      <p className="value-text">
        <strong>Предыдущее значение:</strong>{" "}
        {/* eslint-disable-next-line react-hooks/refs */}
        {prevValueRef.current || "—"}
      </p>
    </div>
  );
};
