import { useEffect } from 'react';

const DYE_COLOR_PALETTE = [
  'rgba(230, 125, 129, 0.3)',
  'rgba(212, 90, 95, 0.25)',
  'rgba(249, 213, 211, 0.35)',
  'rgba(180, 100, 120, 0.28)',
  'rgba(200, 80, 100, 0.25)',
];
const BRUSH_MINIMUM_STROKE_WIDTH = 60;
const BRUSH_STROKE_WIDTH_VARIANCE = 40;
const SPLATTER_DROPLETS_PER_STROKE = 3;
const SPLATTER_MAXIMUM_SPREAD = 80;
const SPLATTER_MINIMUM_RADIUS = 10;
const SPLATTER_RADIUS_VARIANCE = 30;
const FADE_OVERLAY_COLOR = 'rgba(255, 255, 255, 0.01)';
const FADE_INTERVAL_MILLISECONDS = 100;

export default function useDyeBrushCanvas(containerElementRef, canvasElementRef) {
  useEffect(() => {
    const containerElement = containerElementRef.current;
    const canvasElement = canvasElementRef.current;

    if (!containerElement || !canvasElement) {
      return undefined;
    }

    const drawingContext = canvasElement.getContext('2d');
    const previousBrushPosition = { horizontal: 0, vertical: 0 };
    let isBrushActive = false;
    let activeDyeColorIndex = 0;

    const getPositionRelativeToContainer = (pointerLocation) => {
      const containerBounds = containerElement.getBoundingClientRect();
      return {
        horizontal: pointerLocation.clientX - containerBounds.left,
        vertical: pointerLocation.clientY - containerBounds.top,
      };
    };

    const resizeCanvasToContainer = () => {
      const containerBounds = containerElement.getBoundingClientRect();
      canvasElement.width = containerBounds.width;
      canvasElement.height = containerBounds.height;
    };

    const beginBrushStroke = (pointerLocation) => {
      isBrushActive = true;
      Object.assign(previousBrushPosition, getPositionRelativeToContainer(pointerLocation));
    };

    const endBrushStroke = () => {
      isBrushActive = false;
      activeDyeColorIndex = (activeDyeColorIndex + 1) % DYE_COLOR_PALETTE.length;
    };

    const paintDyeStroke = (pointerLocation) => {
      const currentBrushPosition = getPositionRelativeToContainer(pointerLocation);
      const activeDyeColor = DYE_COLOR_PALETTE[activeDyeColorIndex];

      drawingContext.beginPath();
      drawingContext.moveTo(previousBrushPosition.horizontal, previousBrushPosition.vertical);
      drawingContext.lineTo(currentBrushPosition.horizontal, currentBrushPosition.vertical);
      drawingContext.strokeStyle = activeDyeColor;
      drawingContext.lineWidth = BRUSH_MINIMUM_STROKE_WIDTH + Math.random() * BRUSH_STROKE_WIDTH_VARIANCE;
      drawingContext.lineCap = 'round';
      drawingContext.lineJoin = 'round';
      drawingContext.stroke();

      for (let dropletIndex = 0; dropletIndex < SPLATTER_DROPLETS_PER_STROKE; dropletIndex += 1) {
        const dropletHorizontalOffset = (Math.random() - 0.5) * SPLATTER_MAXIMUM_SPREAD;
        const dropletVerticalOffset = (Math.random() - 0.5) * SPLATTER_MAXIMUM_SPREAD;
        const dropletRadius = SPLATTER_MINIMUM_RADIUS + Math.random() * SPLATTER_RADIUS_VARIANCE;

        drawingContext.beginPath();
        drawingContext.arc(
          currentBrushPosition.horizontal + dropletHorizontalOffset,
          currentBrushPosition.vertical + dropletVerticalOffset,
          dropletRadius,
          0,
          Math.PI * 2,
        );
        drawingContext.fillStyle = activeDyeColor;
        drawingContext.fill();
      }

      Object.assign(previousBrushPosition, currentBrushPosition);
    };

    const handleMouseEnter = (mouseEvent) => beginBrushStroke(mouseEvent);
    const handleMouseMove = (mouseEvent) => {
      if (isBrushActive) {
        paintDyeStroke(mouseEvent);
      }
    };
    const handleTouchStart = (touchEvent) => {
      isBrushActive = true;
      if (touchEvent.touches.length === 1) {
        beginBrushStroke(touchEvent.touches[0]);
      }
    };
    const handleTouchMove = (touchEvent) => {
      if (isBrushActive && touchEvent.touches.length === 1) {
        paintDyeStroke(touchEvent.touches[0]);
      }
    };

    resizeCanvasToContainer();

    containerElement.addEventListener('mouseenter', handleMouseEnter);
    containerElement.addEventListener('mousemove', handleMouseMove);
    containerElement.addEventListener('mouseleave', endBrushStroke);
    containerElement.addEventListener('touchstart', handleTouchStart, { passive: true });
    containerElement.addEventListener('touchmove', handleTouchMove, { passive: true });
    containerElement.addEventListener('touchend', endBrushStroke);
    window.addEventListener('resize', resizeCanvasToContainer);

    const fadeIntervalIdentifier = window.setInterval(() => {
      drawingContext.fillStyle = FADE_OVERLAY_COLOR;
      drawingContext.fillRect(0, 0, canvasElement.width, canvasElement.height);
    }, FADE_INTERVAL_MILLISECONDS);

    return () => {
      containerElement.removeEventListener('mouseenter', handleMouseEnter);
      containerElement.removeEventListener('mousemove', handleMouseMove);
      containerElement.removeEventListener('mouseleave', endBrushStroke);
      containerElement.removeEventListener('touchstart', handleTouchStart);
      containerElement.removeEventListener('touchmove', handleTouchMove);
      containerElement.removeEventListener('touchend', endBrushStroke);
      window.removeEventListener('resize', resizeCanvasToContainer);
      window.clearInterval(fadeIntervalIdentifier);
    };
  }, [containerElementRef, canvasElementRef]);
}
