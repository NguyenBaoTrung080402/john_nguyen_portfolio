interface IThreeDBlockProps extends IBaseComponentProps {
  className?: string;
  accentColor?: string;
  name: string;
  category: string;
  level: number;
  delay?: number;
}

interface IThreeDBlockState {
  rotateX: number;
  rotateY: number;
  isHovered: boolean;
}

interface IThreeDBlockComponent<TProps = IThreeDBlockProps> extends IBaseComponent<TProps> {}
