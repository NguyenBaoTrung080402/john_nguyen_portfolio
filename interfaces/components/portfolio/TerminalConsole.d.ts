interface ITerminalHistoryItem {
  id: string;
  command: string;
  output: string;
  type: "system" | "user" | "error" | "success";
}

interface ITerminalConsoleProps extends IBaseComponentProps {
  className?: string;
}

interface ITerminalConsoleState {
  inputCommand: string;
  history: ITerminalHistoryItem[];
  isProcessing: boolean;
}

interface ITerminalConsoleComponent<TProps = ITerminalConsoleProps> extends IBaseComponent<TProps> {}
