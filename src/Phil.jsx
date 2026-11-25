import { forwardRef } from "react";

const Phil = forwardRef(function Phil(_, ref) {
  return (
    <svg
      ref={ref}
      viewBox="8 8 240 240"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Het Phil-teken, een camera-P waarvan de lens je volgt"
    >
      <g className="sym">
        <path
          fillRule="evenodd"
          d="M49 56A8 8 0 0 1 57 48H149A20 20 0 0 1 169 68V132A20 20 0 0 1 149 152H97V200A8 8 0 0 1 89 208H57A8 8 0 0 1 49 200Z M147 100A22 22 0 1 0 103 100A22 22 0 1 0 147 100Z"
        />
        <path
          className="cone"
          d="M167 84A8 8 0 0 1 170.76 77.22L194.76 62.22A8 8 0 0 1 207 69L207 131A8 8 0 0 1 194.76 137.78L170.76 122.78A8 8 0 0 1 167 116Z"
        />
        <circle className="ring" cx="125" cy="100" r="14" />
        <circle className="core" cx="125" cy="100" r="6" fill="#fff" />
      </g>
    </svg>
  );
});

export default Phil;
