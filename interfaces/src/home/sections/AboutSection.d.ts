interface IAboutSectionProps extends IBaseComponentProps {
  className?: string;
}

interface IAboutSectionState {
  activeTab: "overview" | "strengths" | "architecture";
}

interface IAboutSectionComponent<TProps = IAboutSectionProps> extends IBaseComponent<TProps> {}
