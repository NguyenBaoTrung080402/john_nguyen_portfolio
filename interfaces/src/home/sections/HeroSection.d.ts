interface IHeroSectionProps extends IBaseComponentProps {
  className?: string;
}

interface IHeroSectionState {
  isLoaded: boolean;
  copiedEmail: boolean;
}

interface IHeroSectionComponent<TProps = IHeroSectionProps> extends IBaseComponent<TProps> {}
