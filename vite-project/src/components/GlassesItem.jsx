function GlassesItem({ glasses, onChoose }) {
  return (
    <div className="glasses-item" onClick={() => onChoose(glasses)}>
      <img src={glasses.url} alt={glasses.name} />
    </div>
  );
}

export default GlassesItem;
