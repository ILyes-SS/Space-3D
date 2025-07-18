import "./SpaceBtn.css";

const SpaceBtn = () => {
  return (
    <div className="galaxy-button para ">
      <button className="space-button ">
        <span className="backdrop"></span>
        <span className="galaxy"></span>
        <label className="text">Explore</label>
      </button>
      <div className="bodydrop "></div>
    </div>
  );
};

export default SpaceBtn;
