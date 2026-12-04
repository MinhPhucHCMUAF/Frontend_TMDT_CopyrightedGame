import { faFlag, faShare, faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function CommentCard({ comment }: { comment: any }) {
  return (
    <div className="comment-rating mt-3 mb-3 p-3 rounded-5">
      <div className="comment-top">
        <div className="row g-3 align-items-center">
          <div className="col-auto">
            <div className="image-profile">
              <img
                src={comment.userAvatar}
                alt={comment.userName}
                className="avatar-comment"
              />
            </div>
          </div>
          <div className="col">
            <div className="name-profile fw-bold">{comment.userName}</div>
            <div className="rating-profile">
              {Array.from({ length: comment.rating }, (_, index) => (
                <FontAwesomeIcon
                  key={index}
                  icon={faStar}
                  style={{ color: "rgb(255, 212, 59)" }}
                />
              ))}
            </div>
            <div className="date-comment text-secondary">{comment.date}</div>
            <div className="options-comment d-flex align-items-center gap-3 mt-2">
              <a href="#" className="text-white">
                Phản hồi
              </a>
              <a href="#">
                <FontAwesomeIcon
                  icon={faShare}
                  style={{ color: "rgb(223, 224, 228)" }}
                />
              </a>
              <a href="#">
                <FontAwesomeIcon
                  icon={faFlag}
                  style={{ color: "rgb(223, 224, 228)" }}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="comment-bottom mt-3 fs-3">
        <p>{comment.content}</p>
      </div>
    </div>
  );
}
