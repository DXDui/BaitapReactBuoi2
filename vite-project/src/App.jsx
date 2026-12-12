import { useState } from "react";

import "./App.css";

import glassesList from "./data/glassesData";

import Header from "./components/Header";
import Model from "./components/Model";
import GlassesList from "./components/GlassesList";

function App() {
  // State lưu chiếc kính đang được chọn
  const [selectedGlasses, setSelectedGlasses] = useState(glassesList[0]);

  // Xử lý khi người dùng chọn kính
  const handleChooseGlasses = (glasses) => {
    setSelectedGlasses(glasses);
  };

  return (
    <div className="glasses-app">
      {/* Header */}
      <Header />

      {/* Khu vực người mẫu */}
      <section className="model-container">
        {/* Người mẫu bên trái: Có đeo kính */}
        <Model selectedGlasses={selectedGlasses} showGlasses={true} />

        {/* Người mẫu bên phải: Không đeo kính */}
        <Model selectedGlasses={selectedGlasses} showGlasses={false} />
      </section>

      {/* Danh sách kính */}
      <GlassesList glassesList={glassesList} onChoose={handleChooseGlasses} />
    </div>
  );
}

export default App;
