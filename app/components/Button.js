import Link from "next/link";
import Icon from "./Icons";

export default function Button({
  href,
  children,
  variant = "primary",
  compact = false,
  download,
  external = false,
  icon,
  className = "",
  ...rest
}) {
  const classes = [
    "btn",
    `btn--${variant}`,
    compact ? "btn--compact" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const useLink =
    typeof href === "string" &&
    href.startsWith("/") &&
    !download &&
    !href.includes(".");
  const Component = useLink ? Link : "a";

  return (
    <Component
      className={classes}
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      {...rest}
    >
      {icon ? <Icon name={icon} /> : null}
      {children}
    </Component>
  );
}
