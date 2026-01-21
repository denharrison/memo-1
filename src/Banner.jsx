import { useRef, memo } from "react";

const Banner =  memo(({ title, style }) => {

  const renders = useRef(0);
  renders.current++;

  return (
    <div style={{ padding: 12, border: "1px solid #ddd", ...style }}>
      <b>{title}</b>{" "}
      <small style={{ color: "#999" }}>(renders: {renders.current})</small>
    </div>
  );
}, )

export default Banner