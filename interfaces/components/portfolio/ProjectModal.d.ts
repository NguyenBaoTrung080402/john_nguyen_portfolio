interface IProjectModalProps extends IBaseComponentProps {
  project: IProjectItem | null;
  onClose: () => void;
}

interface IProjectModalState {
  activeTab: "overview" | "architecture" | "highlights";
  rotateX: number;
  rotateY: number;
}

interface IProjectModalComponent<TProps = IProjectModalProps> extends IBaseComponent<TProps> {}
