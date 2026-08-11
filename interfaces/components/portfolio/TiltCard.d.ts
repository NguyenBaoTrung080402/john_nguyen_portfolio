interface ITiltCardProps extends IBaseComponentProps {
  className?: string;
  onClick?: () => void;
  accentColor?: string;
}

interface ITiltCardState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  isHovered: boolean;
}

interface ITiltCardComponent<TProps = ITiltCardProps> extends IBaseComponent<TProps> {}
