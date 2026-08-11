interface ISkillsSectionProps extends IBaseComponentProps {
  className?: string;
}

interface ISkillsSectionState {
  selectedCategory: string;
  searchQuery: string;
  hoveredSkill: string | null;
}

interface ISkillsSectionComponent<TProps = ISkillsSectionProps> extends IBaseComponent<TProps> {}
