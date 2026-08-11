interface IExperienceSectionProps extends IBaseComponentProps {
  className?: string;
}

interface IExperienceSectionState {
  activeExpId: string;
}

interface IExperienceSectionComponent<TProps = IExperienceSectionProps> extends IBaseComponent<TProps> {}
