import GlassesItem from "./GlassesItem";

function GlassesList({ glassesList, onChoose }) {
  return (
    <section className="glasses-list">
      {glassesList.map((glasses) => (
        <GlassesItem key={glasses.id} glasses={glasses} onChoose={onChoose} />
      ))}
    </section>
  );
}

export default GlassesList;
