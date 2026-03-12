export const Button = ({ children, ...props }: React.ComponentProps<"button">) => (
  <button
    {...props}
    onTouchStart={(e) => e.stopPropagation()}
    onTouchEnd={(e) => e.stopPropagation()}
    onMouseDown={(e) => e.stopPropagation()}
    onMouseUp={(e) => e.stopPropagation()}
    style={{
      position: "absolute",
      bottom: "10px",
      right: "10px",
      zIndex: 100,
      backgroundColor: "rgba(0,0,0,0.4)",
      color: "white",
      fontWeight: "bold",
      borderRadius: "100px",
      border: "none",
      padding: "10px",
      backdropFilter: "blur(10px)",
      cursor: "pointer",
    }}
  >
    {children}
  </button>
);
