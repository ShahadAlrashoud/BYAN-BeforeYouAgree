// The BYAN logo as a page header mark. Decorative: the page heading names the page.
export default function HeroLogo({
  size = 56,
  align = "center",
}: {
  size?: number;
  align?: "center" | "start";
}) {
  return (
    <img
      src="/BYAN-logo.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        display: "block",
        margin: align === "center" ? "0 auto 16px" : "0 0 16px",
      }}
    />
  );
}
