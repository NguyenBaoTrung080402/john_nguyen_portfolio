interface ICreatorViewProps extends IBasePageProps {}
interface ICreatorViewComponent<TProps = ICreatorViewProps> extends IBasePageComponent<TProps> {}
interface ICreatorViewState {
  activeFilter: string;
}
interface ICreatorProject {
  id: string;
  category: string;
  format: string;
  title: string;
  cover: string;
  detail: string;
  tags: string[];
  brief: string;
  approach: string;
  deliverables: string;
}
interface ICreatorCaseStudyProps {
  project: ICreatorProject;
}
interface ICreatorCaseStudyComponent<TProps = ICreatorCaseStudyProps> extends IBaseComponent<TProps> {}
