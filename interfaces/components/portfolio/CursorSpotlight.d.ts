interface ICursorSpotlightProps extends IBaseComponentProps {
  className?: string;
}

interface ICursorSpotlightState {
  x: number;
  y: number;
  isVisible: boolean;
}

interface ICursorSpotlightComponent<TProps = ICursorSpotlightProps> extends IBaseComponent<TProps> {}
