interface IProjectModalProps extends IBaseComponentProps {
  project: IProjectItem | null;
  onClose: () => void;
}

interface IProjectModalState {
  activeTab: "overview" | "architecture" | "highlights";
}

interface IProjectModalComponent<TProps = IProjectModalProps> extends IBaseComponent<TProps> {}
