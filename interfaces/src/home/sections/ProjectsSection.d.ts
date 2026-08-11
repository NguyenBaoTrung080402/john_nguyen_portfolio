interface IProjectsSectionProps extends IBaseComponentProps {
  className?: string;
  onSelectProject?: (project: IProjectItem) => void;
}

interface IProjectsSectionState {
  filterCategory: string;
  hoveredProjectId: string | null;
}

interface IProjectsSectionComponent<TProps = IProjectsSectionProps> extends IBaseComponent<TProps> {}
