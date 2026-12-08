import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faStar as faStarRegular } from "@fortawesome/free-regular-svg-icons";

interface Props {
  value: number;
  // Có onChange thì cho phép bấm chọn sao, không có thì chỉ hiển thị
  onChange?: (value: number) => void;
}

export function StarRating({ value, onChange }: Props) {
  const rounded = Math.round(value);
  return (
    <span className="star-rating text-warning">
      {[1, 2, 3, 4, 5].map((n) => {
        const icon = (
          <FontAwesomeIcon icon={n <= rounded ? faStar : faStarRegular} />
        );
        return onChange ? (
          <button
            type="button"
            key={n}
            aria-label={`${n} sao`}
            className="star-btn text-warning"
            onClick={() => onChange(n)}
          >
            {icon}
          </button>
        ) : (
          <span key={n}>{icon}</span>
        );
      })}
    </span>
  );
}
