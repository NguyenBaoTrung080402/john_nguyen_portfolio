interface IBaseComponentProps {
  children?: React.ReactNode;
}

interface IBaseComponent<TProps = IBaseComponentProps> extends React.FC<TProps> {}

interface IBasePageProps {
  title?: string;
}

interface IBasePageComponent<TProps = IBasePageProps> extends React.FC<TProps> {}
