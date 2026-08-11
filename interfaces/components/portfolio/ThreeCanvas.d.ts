interface IThreeCanvasProps extends IBaseComponentProps {
  className?: string;
  mode?: "planet" | "globe" | "prism" | "orbit" | "hypercube" | "beacon" | "zodiac" | "zodiac_drawing";
  activeZodiac?: string;
}

interface IThreeCanvasState {
  isCanvasLoaded: boolean;
  mousePosition: {
    x: number;
    y: number;
  };
}

interface IThreeCanvasComponent<TProps = IThreeCanvasProps> extends IBaseComponent<TProps> {}
