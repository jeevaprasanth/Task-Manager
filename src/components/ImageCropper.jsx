import React, { useState } from "react";
import Cropper from "react-easy-crop";

function ImageCropper({ image, onSave, onCancel }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const saveImage = async () => {
    onSave(image); // simplified (frontend project)
  };

  return (
    <div className="card p-3">
      <div style={{ position: "relative", height: 300 }}>
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={1}
          onCropChange={setCrop}
          onZoomChange={setZoom}
        />
      </div>

      <div className="mt-2">
        <input
          type="range"
          min={1}
          max={3}
          step={0.1}
          value={zoom}
          onChange={(e) => setZoom(e.target.value)}
        />
      </div>

      <button className="btn btn-success me-2" onClick={saveImage}>
        Save
      </button>
      <button className="btn btn-secondary" onClick={onCancel}>
        Cancel
      </button>
    </div>
  );
}

export default ImageCropper;
