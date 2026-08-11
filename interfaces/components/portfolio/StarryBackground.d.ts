interface IStarryBackgroundProps extends IBaseComponentProps {
  className?: string;
  starCount?: number;
}

interface IStarryBackgroundState {
  isInitialized: boolean;
}

interface IStarryBackgroundComponent<TProps = IStarryBackgroundProps> extends IBaseComponent<TProps> {}
