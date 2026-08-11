interface ITextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

interface ITextFieldComponent<TProps = ITextFieldProps> extends React.FC<TProps> {}
