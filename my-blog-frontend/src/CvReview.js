import React, { useState, useRef } from "react";
import * as pdfjsLib from "pdfjs-dist/webpack";
import "./CvReview.css";

const CvReview = () => {
  const containerRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");

  const renderAllPages = (pdf) => {
    const container = containerRef.current;
    container.innerHTML = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      pdf.getPage(i).then((page) => {
        const canvas = document.createElement("canvas");
        canvas.id = "pdf-canvas";
        const ctx = canvas.getContext("2d");

        const containerWidth = container.offsetWidth;
        const viewport = page.getViewport({ scale: 1 });
        const scale = containerWidth / viewport.width;
        const scaledViewport = page.getViewport({ scale });

        canvas.height = scaledViewport.height;
        canvas.width = scaledViewport.width;

        const renderContext = {
          canvasContext: ctx,
          viewport: scaledViewport,
        };

        page.render(renderContext);

        const pageWrapper = document.createElement("div");
        pageWrapper.className = "pdf-content";
        pageWrapper.appendChild(canvas);

        container.appendChild(pageWrapper);
      });
    }
  };

  const onDocumentLoad = (pdf) => {
    renderAllPages(pdf);
    setLoading(false);
  };

  const onDocumentError = () => {
    setError("Không thể tải PDF. Vui lòng thử lại.");
    setLoading(false);
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file.type !== "application/pdf") {
      alert("Vui lòng chọn file PDF");
      return;
    }
    setLoading(true);
    setError("");

    const fileReader = new FileReader();
    fileReader.onload = function () {
      const typedarray = new Uint8Array(this.result);
      pdfjsLib
        .getDocument(typedarray)
        .promise.then(onDocumentLoad)
        .catch(onDocumentError);

      const blob = new Blob([typedarray], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
    };
    fileReader.readAsArrayBuffer(file);
  };

  return (
    <div>
      <div className="pdf-card">
        <h2>PDF Review Tool</h2>
        <div className="file-input-container">
          <input
            type="file"
            accept="application/pdf"
            id="file-upload"
            className="custom-file-input"
            onChange={handleFile}
          />
          <label htmlFor="file-upload" className="file-input-label">
            Chọn file PDF
          </label>
          {downloadUrl && (
            <a
              href={downloadUrl}
              download="cv.pdf"
              className="file-input-label"
              style={{ marginLeft: "1rem" }}
            >
              Tải xuống
            </a>
          )}
        </div>
        {loading && <p className="info-text" id="loading-message">Đang tải PDF...</p>}
        {error && <p className="error-text" id="error-message">{error}</p>}
        <div ref={containerRef}></div>
      </div>
    </div>
  );
};

export default CvReview;