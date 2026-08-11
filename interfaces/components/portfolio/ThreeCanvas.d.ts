interface IThreeCanvasProps extends IBaseComponentProps {
  className?: string;
}

interface IThreeCanvasState {
  isCanvasLoaded: boolean;
  mousePosition: {
    x: number;
    y: number;
  };
}

interface IThreeCanvasComponent<TProps = IThreeCanvasProps> extends IBaseComponent<TProps> {}
