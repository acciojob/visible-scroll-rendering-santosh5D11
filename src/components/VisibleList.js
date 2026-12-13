import React, { useRef, useState } from "react";

function VisibleList() {
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);

  const items = Array.from({ length: 1000 }, (_, i) => `Item ${i + 1}`);

  const itemHeight = 50;
  const containerHeight = 500;

  // Handle scrolling
  function handleScroll() {
    setScrollTop(containerRef.current.scrollTop);
  }

  // Calculate visible items
  const startIndex = Math.floor(scrollTop / itemHeight);

  const visibleCount = Math.ceil(containerHeight / itemHeight);

  const endIndex = Math.min(startIndex + visibleCount, items.length);

  const visibleItems = items.slice(startIndex, endIndex);

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      style={{
        height: "500px",
        overflowY: "auto",
        border: "1px solid #ccc",
      }}
    >
      <div
        style={{
          height: `${items.length * itemHeight}px`,
          position: "relative",
        }}
      >
        {visibleItems.map((item, index) => (
          <div
            key={startIndex + index}
            style={{
              height: `${itemHeight}px`,
              position: "absolute",
              top: `${(startIndex + index) * itemHeight}px`,
              width: "100%",
              boxSizing: "border-box",
              padding: "12px",
              borderBottom: "1px solid #ddd",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default VisibleList;
