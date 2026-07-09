import { getInitials } from "../../../utils/helpers";
import "./Avatar.css";

const Avatar = ({ src, name, size = "md", className = "" }) => {
  if (src) {
    return (
      <img
        src={src}
        alt={name || "Avatar"}
        className={`avatar avatar-${size} ${className}`}
      />
    );
  }

  return (
    <div className={`avatar avatar-${size} avatar-fallback ${className}`}>
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
