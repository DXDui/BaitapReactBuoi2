function GlassesInfo({ glasses }) {
  return (
    <div className="glasses-info">
      <h3>{glasses.name}</h3>

      <p>{glasses.desc}</p>

      <p>Price: ${glasses.price}</p>
    </div>
  );
}

export default GlassesInfo;
