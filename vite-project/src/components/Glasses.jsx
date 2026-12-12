function Glasses({ glasses }) {
  return (
    <img src={glasses.url} alt={glasses.name} className="glasses-overlay" />
  );
}

export default Glasses;
