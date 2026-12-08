export function PageHeading(props: { page: string }) {
  const ddmmyyyy = new Date().toLocaleDateString("vi-VN");
  return (
    <div className="container ">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 ">
          <div className="d-flex flex-column">
            <h2 className="mb-0 text-danger fw-bold">KHO GAME ADMIN</h2>
            <span className="text-secondary">
              <span>&#47;</span> {props.page}
            </span>
          </div>
        </div>
        <div className="col-12 col-md-6 d-flex justify-content-md-end">
          <div className="d-flex align-items-center">
            <small className="mb-0 text-success fw-bold">
              Ngày hôm nay: {ddmmyyyy}
            </small>
          </div>
        </div>
      </div>
      <hr style={{ border: "none", height: "3px", backgroundColor: "white" }} />
    </div>
  );
}
