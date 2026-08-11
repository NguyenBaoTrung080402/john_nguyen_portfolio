interface IContactSectionProps extends IBaseComponentProps {
  className?: string;
}

interface IContactSectionState {
  name: string;
  email: string;
  subject: string;
  message: string;
  isSubmitting: boolean;
  isSuccess: boolean;
  errorMessage: string;
  copiedEmail: boolean;
}

interface IContactSectionComponent<TProps = IContactSectionProps> extends IBaseComponent<TProps> {}
