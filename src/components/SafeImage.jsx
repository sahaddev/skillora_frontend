import { useEffect, useState } from "react";

// neutral grey avatar, used when the URL is missing or fails to load
const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
      '<rect width="100" height="100" fill="#9ca3af"/>' +
      '<circle cx="50" cy="38" r="18" fill="#e5e7eb"/>' +
      '<path d="M16 100c0-22 15-36 34-36s34 14 34 36z" fill="#e5e7eb"/></svg>',
  );

const SafeImage = ({ src, alt = "", ...props }) => {
  const [failed, setFailed] = useState(false);

  // a new URL gets a fresh attempt
  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <img
      {...props}
      alt={alt}
      src={failed || !src ? FALLBACK : src}
      onError={() => setFailed(true)}
    />
  );
};

export default SafeImage;
