interface ICosmicSpaceSceneProps extends IBaseComponentProps {
  className?: string;
}

interface ICosmicSpaceSceneState {
  isInitialized: boolean;
}

interface ICosmicSpaceSceneComponent<TProps = ICosmicSpaceSceneProps> extends IBaseComponent<TProps> {}
