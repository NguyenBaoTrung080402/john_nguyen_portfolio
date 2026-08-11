const TextField: ITextFieldComponent<ITextFieldProps> = (props) => {
  const { label, id, ...rest } = props;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
      )}
      <input
        id={id}
        className="rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
        {...rest}
      />
    </div>
  );
};

export { TextField };
