import { initials } from "../../utils/format.ts";

interface Props {
  name: string;
  gradient: string;
  size?: "sm" | "lg";
}

// Chưa có ảnh bìa thật nên dùng ô gradient làm placeholder
export function GameThumb({ name, gradient, size = "sm" }: Props) {
  return (
    <div className={`game-thumb ${size}`} style={{ background: gradient }}>
      {size === "lg" ? name : initials(name)}
    </div>
  );
}
