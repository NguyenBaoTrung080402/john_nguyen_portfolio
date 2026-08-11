interface ICockpitHudProps extends IBaseComponentProps {
  className?: string;
}

interface ICockpitHudState {
  isExpanded: boolean;
  ping: number;
  systemLoad: number;
  activeSection: string;
  isSoundEnabled: boolean;
}

interface ICockpitHudComponent<TProps = ICockpitHudProps> extends IBaseComponent<TProps> {}
