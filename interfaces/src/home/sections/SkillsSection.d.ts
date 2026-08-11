interface IZodiacHouseData {
  id: string;
  zodiacName: string;
  vietnameseName: string;
  symbol: string;
  mascot: string;
  element: "Fire" | "Earth" | "Air" | "Water";
  skills: { name: string; level: number; desc: string }[];
  description: string;
}

interface ISkillsSectionProps extends IBaseComponentProps {
  className?: string;
}

interface ISkillsSectionState {
  selectedCategory: string;
  searchQuery: string;
  hoveredSkill: string | null;
  activeZodiacId: string;
  selectedZodiacModal: IZodiacHouseData | null;
}

interface ISkillsSectionComponent<TProps = ISkillsSectionProps> extends IBaseComponent<TProps> {}
