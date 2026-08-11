interface IHeaderProps extends IBaseComponentProps {
  className?: string;
}

interface IHeaderState {
  isScrolled: boolean;
  isMobileMenuOpen: boolean;
  activeNav: string;
  hoveredNav: string | null;
}

interface IHeaderComponent<TProps = IHeaderProps> extends IBaseComponent<TProps> {}
