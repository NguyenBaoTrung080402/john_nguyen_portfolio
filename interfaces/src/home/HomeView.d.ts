interface IHomeViewProps extends IBasePageProps {
  className?: string;
}

interface IHomeViewState {
  selectedProject: IProjectItem | null;
  activeSection: string;
}

interface IHomeViewComponent<TProps = IHomeViewProps> extends IBasePageComponent<TProps> {}
