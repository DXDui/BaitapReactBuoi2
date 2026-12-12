import Glasses from "./Glasses";
import GlassesInfo from "./GlassesInfo";

function Model({ selectedGlasses, showGlasses }) {
  return (
    <div className="model-card">
      <img src="/glassesImage/model.jpg" alt="Model" className="model-image" />

      {showGlasses && (
        <>
          <Glasses glasses={selectedGlasses} />

          <GlassesInfo glasses={selectedGlasses} />
        </>
      )}
    </div>
  );
}

export default Model;
