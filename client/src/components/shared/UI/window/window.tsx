import type { JSX } from "react";
import React, { useEffect, useRef, useState } from "react";

export interface WindowProps {
  rowHeight: number;
  children: Array<JSX.Element>;
  gap?: number;
  height: number;
}

export const Window = ({
  rowHeight,
  children,
  gap = 0,
  height
}:WindowProps) => {
  const containerRef = useRef<HTMLUListElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  const isAtBottomRef = useRef(true)
  const hasUserScrolledRef = useRef(false)
  const isProgrammaticScrollRef = useRef(false)

  const itemAtTopOfListRef = useRef(null);

  var scrollTimer = -1;
  const onScroll = (e: React.UIEvent<HTMLUListElement>) => {
    setIsScrolling(true);
    
    

    if (scrollTimer != -1)
      clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout("scrollFinished()", 500);
    setScrollPosition(e.currentTarget.scrollTop);
  };

  function scrollFinished() {
    setIsScrolling(false);
  }

  useEffect(()=>{
    if(isScrolling){
      return;
    }
    containerRef.current.scroll(0, containerRef.current?.scrollHeight);
  }, [children]);

  const visibleChildren = React.useMemo(() => {
    const startIndex = Math.max(
      Math.floor(scrollPosition / (rowHeight + gap)),
      0
    );
    const endIndex = Math.min(
      Math.ceil((scrollPosition + height) / (rowHeight + gap)),
      children.length - 1
    );

    return children.slice(startIndex, endIndex + 1).map((child, index) => {
      const actualIndex = startIndex + index;

      return React.cloneElement(child, {
        key: actualIndex,
        style: {
          position: "absolute",
          top: actualIndex * (rowHeight + gap),
          height: rowHeight,
          left: 0,
          right: 0,
        }
      });
    });
  }, [children, height, rowHeight, scrollPosition, gap]);

  const totalHeight = children.length * (rowHeight + gap);

  return (
    <ul
      ref={containerRef}
      onScroll={onScroll}
      style={{
        position: "relative",
        height: height,
        overflow: "auto",
        margin: 0,
        padding: 0,
        listStyle: "none"
      }}
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        {visibleChildren}
      </div>
    </ul>
  );
};
