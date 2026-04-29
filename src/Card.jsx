import profile from "./assets/profile.png";
function Card() {
  return (
    <div className="card">
      <img className="card-profile" src={profile} alt="profile_picture" />
      <h2 className="card-title">Pouya Ahmadi</h2>
      <ul className="card-info">
        <li className="card-info-item">(647) - 323 - 4253</li>
        <li className="card-info-item">poa.amd@gmail.com</li>
        <li className="card-info-item">Toronto, ON</li>
      </ul>
    </div>
  );
}
export default Card;
