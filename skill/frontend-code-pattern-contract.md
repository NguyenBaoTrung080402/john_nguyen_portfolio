---
name: frontend-code-pattern-contract
description: Non-negotiable coding contract for CBTD/Tool Manager Task frontend work. Use before any implementation or refactor task so agent follows the repo's interface-first, reuse-first architecture and does not invent new typing styles.
---
# Frontend Code Pattern Contract

This is the hard contract for frontend work in this repository.

If any instruction from a task conflicts with this contract, follow this contract unless the user explicitly overrides it.

## 1) Core philosophy

- The repository is **interface-first**, not type-first.
- Optimize for repository consistency, not generic TypeScript elegance.
- Prefer the simplest shape that matches the codebase.
- Do not modernize or normalize the codebase toward a different architecture if it conflicts with the existing style.
- Do not invent new abstraction layers unless they solve a real reuse problem already present in the source.

## 2) Typing rules

- Use `interface` for component contracts and shared object shapes.
- Do not introduce `type` aliases for component contracts.
- Do not refactor interfaces into `type` unless there is no practical alternative.
- Do not export interfaces by default.
- Export an interface only when another file truly needs it as a shared public contract.
- Prefer ambient or local interfaces when the contract is only used internally.
- Do not invent generic wrapper interfaces outside the repo-approved component patterns described below.
- Keep the type surface minimal.
- In this repo, `.d.ts` files are ambient declaration files by default.
- Do not use `export interface` in `.d.ts` files.
- Do not use `export type` or any `type` alias in `.d.ts` files.
- Do not use `import` or `import type` in `.d.ts` files.
- Do not import contracts from `@interfaces` inside `.ts` or `.tsx`; ambient interfaces are available globally through the `interfaces/` include.
- Do not add or keep an `@interfaces` path alias unless there is an explicit architecture change requiring it.

## 3) File placement rules

- `.tsx` files are for rendering and local behavior.
- Do not declare `type` or `interface` inline inside `.tsx`.
- Put component contracts in `interfaces/` or the repo's matching type location.
- Every `.tsx` component/page file must have a matching `.d.ts` contract file in `interfaces/` using the same feature/folder structure where practical.
- Put shared base contracts in shared base interface files.
- Put reusable values, labels, tokens, and repeated constants in `utils/constants`.
- Put reusable UI primitives in the correct UI/component folder.
- Put layout-only rendering pieces in the layout area.

## 4) Ambient interface file pattern

Use plain ambient interfaces in `.d.ts` files. Keep the names explicit and repo-style.

Correct:

```ts
interface IAdminSidebarProps {
  activePath: string;
  onToggle: () => void;
}

interface IAdminSidebarState {
  isExpanded: boolean;
}

interface IAdminSidebarComponent<TProps = IAdminSidebarProps> extends IBaseComponent<TProps> {}
```

Incorrect:

```ts
import type { IBaseComponentProps } from '@interfaces/components/base';

export type IAdminSidebarProps = IBaseComponentProps;

export interface IAdminSidebarComponent extends React.FC<IAdminSidebarProps> {}
```

Base component contracts should stay ambient too:

```ts
interface IBaseComponentProps {
  children?: React.ReactNode;
}

interface IBaseComponent<TProps = IBaseComponentProps> extends React.FC<TProps> {}
```

Page contracts may use a page base component when needed:

```ts
interface IBasePageProps {
  title?: string;
}

interface IBasePageComponent<TProps = IBasePageProps> extends React.FC<TProps> {}
```

## 5) Normal component pattern

For normal components outside `components/forms`, use the component-interface annotation pattern.

Correct:

```tsx
const Footer: IFooterComponent<IFooterComponentProps> = (props) => {
  const { children } = props;

  return <footer>{children}</footer>;
};
```

Rules:

- Use `(props)`, not destructuring in the function parameter.
- Do not write `(props = {})`; the component contract already defines props.
- Destructure props inside the function body.
- Do not declare props interfaces inside the `.tsx` file.
- Do not import props/component interfaces into the `.tsx` file.

Incorrect:

```tsx
const Footer = ({ children }: IFooterProps) => <footer>{children}</footer>;

const Footer: IFooterComponent<IFooterComponentProps> = (props = {}) => {
  void props;
  return <footer />;
};
```

## 6) Form component pattern

Components under `components/forms` must follow the form pattern when they expose submit behavior or validation.

Correct:

```tsx
const LoginForm = forwardRef<ILoginFormHandle, ILoginFormProps>((_, ref) => {
  const [state, setState] = useState<ILoginFormState>({
    username: '',
    password: '',
    error: '',
    success: ''
  });

  const usernameValidatorRef = createRef<IValidatorComponentHandle>();
  const passwordValidatorRef = createRef<IValidatorComponentHandle>();

  useImperativeHandle(ref, () => ({
    onSubmit: () => {
      void submit();
    }
  }));

  const submit = async () => {
    usernameValidatorRef.current?.onValidateMessage('');
    passwordValidatorRef.current?.onValidateMessage('');
  };

  return (
    <Validator ref={usernameValidatorRef}>
      <Input
        value={state.username}
        onChange={(value) => {
          setState((prevState) => ({
            ...prevState,
            username: value
          }));
        }}
      />
    </Validator>
  );
});
```

Rules:

- Use `forwardRef<IFormHandle, IFormProps>` for form components that expose imperative submit behavior.
- Define the handle interface in the form `.d.ts` file.
- Define a single state interface in the form `.d.ts` file.
- Use `const [state, setState] = useState<IFormState>({...})`.
- Use validator refs for validated fields.
- Every `<Validator>` inside `components/forms` must receive a `ref`.
- Validator refs must use `createRef<IValidatorComponentHandle>()`.
- Use `setState((prevState) => ({ ...prevState, field: value }))` when updating form state.

Incorrect:

```tsx
const LoginForm = (props: ILoginFormProps = {}) => {
  const [username, setUsername] = useState('');

  return <Validator>...</Validator>;
};
```

## 7) State pattern

State must be represented by a single state interface per component when the component uses React state.

Correct:

```tsx
const [state, setState] = useState<ILoginFormState>({
  username: '',
  password: '',
  error: '',
  success: ''
});
```

Correct for small UI state too:

```tsx
const [state, setState] = useState<IAdminLayoutState>({
  isSidebarExpanded: false
});
```

Incorrect:

```tsx
const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
const [message, setMessage] = useState<string>('');
```

Rules:

- Do not create many primitive `useState` calls for one component.
- Do not use `useState<string>`, `useState<boolean>`, or untyped primitive state when a component state interface should exist.
- Put `IComponentState` in the matching `.d.ts` file.
- Name the state tuple `state` and `setState` unless the repo has a stronger local pattern.
- Preserve previous state when updating one field.

## 8) Page GET API and table composition pattern

For admin/list pages that call GET APIs to fetch data and render a table, keep the page architecture close to the Tool Manager Task admin pattern: one local state object, one GET fetch handler, one local `table` object, and clean JSX.

Correct:

```tsx
const UsersPage: IUsersPageComponent<IUsersPageProps> = (props) => {
  void props;

  const [state, setState] = useState<IUserPageState>({
    errorMessage: '',
    isLoading: false,
    user: []
  });

  const { user } = state;

  const handleFetchUserList = useCallback(async () => {
    setState((previousState) => ({
      ...previousState,
      errorMessage: '',
      isLoading: true,
    }));

    await useApiStore.getState().getListUser((result: IUserAccountAPIRes | IErrorAPIRes | null) => {
      if (result?.status === API_RESPONSE_STATUS.ok) {
        setState((previousState) => ({
          ...previousState,
          user: (result as IUserAccountAPIRes).user ?? [],
        }));
        return;
      }

      setState((previousState) => ({
        ...previousState,
        errorMessage: (result as IErrorAPIRes)?.result?.message ?? API_MESSAGES.requestFailed,
      }));
    });

    setState((previousState) => ({
      ...previousState,
      isLoading: false,
    }));
  }, []);

  useEffect(() => {
    void handleFetchUserList();
  }, [handleFetchUserList]);

  const table = useMemo<{ heads: ITableHeadItem[]; body: ITableBodyItem }>(() => ({
    heads: TABLE_COLUMNS.map((column: ITableColumn) => ({
      align: column.align,
      title: column.label,
      width: column.width,
    })),
    body: {
      columns: TABLE_COLUMNS.map((column: ITableColumn) => ({
        align: column.align,
        field: column.key,
      })),
      rows: (user ?? []).map((item): ITableRow => ({
        id: String(item.id ?? item.username ?? item.email),
        account: item.username ?? item.email ?? '-',
        status: {
          value: item.enabled === false ? 'Disabled' : 'Active',
          tone: item.enabled === false ? 'danger' : 'success'
        },
      })),
    },
  }), [user]);

  return (
    <Table
      body={table.body}
      caption={TABLE_COPY.caption}
      emptyLabel={TABLE_COPY.emptyLabel}
      heads={table.heads}
    />
  );
};
```

Rules:

- Keep page-specific table mapping inside the page component, usually in a local `table` `useMemo` before `return`.
- Do not declare one-off table constants or row mapping helpers outside the component unless they are reused across files.
- Do not inline a large `body={{ columns, rows }}` mapping directly inside JSX; keep JSX readable with `body={table.body}` and `heads={table.heads}`.
- Build table shape as `{ heads, body: { columns, rows } }` for admin/list pages that follow the Tool Manager Task table architecture.
- Keep GET API fetching in a named handler such as `handleFetchUserList`, `handleFetchAccount`, or `handleFetchCollectionList`.
- It is acceptable to call a Zustand action inside the handler with `useApiStore.getState().actionName(...)` when the action is only used by that handler.
- API callbacks should receive the full result union such as `ISuccessAPIRes | IErrorAPIRes | null`, then check `result?.status === API_RESPONSE_STATUS.ok` before reading success data.
- Set loading/error fields in the component state around the API call using `setState((previousState) => ({ ...previousState, ... }))`.
- Keep reusable table labels/columns in `utils/constants`; keep page-specific row shaping in the page.
- This section is specifically for GET/list/table pages. Do not apply it blindly to create, update, delete, login, or other mutation flows unless the local page already follows this pattern.

Incorrect:

```tsx
const TABLE_HEADS = TABLE_COLUMNS.map(...);
const TABLE_BODY_COLUMNS = TABLE_COLUMNS.map(...);
const mapRow = (item: IData): ITableRow => ({ ... });

const Page = () => (
  <Table
    body={{
      columns: TABLE_BODY_COLUMNS,
      rows: data.map(mapRow),
    }}
    heads={TABLE_HEADS}
  />
);
```

Also incorrect:

```tsx
<Table
  body={{
    columns: TABLE_COLUMNS.map(...),
    rows: data.map((item) => ({ ...many fields... })),
  }}
  heads={TABLE_COLUMNS.map(...)}
/>
```

The first example scatters one-off table code outside the component. The second keeps everything inline but makes JSX hard to read. Prefer the local `table` object inside the component.

## 9) Redux API call pattern

For auth and data-fetch flows, keep API architecture simple and Redux-driven.

### Required layering

1. `utils/helpers/api.ts`

   - Pure HTTP calls only.
   - No UI state, no routing, no toast/modal logic.
   - Keep request/response helpers thin and reusable.
2. `redux/actions/api.ts`

   - Thunk action creators only.
   - Handle loader state, success/error branching, and Redux dispatch.
   - Keep callback usage optional and limited to UI integration points.
   - Do not put raw HTTP logic here if it already exists in `utils/helpers/api.ts`.
3. `redux/reducers/*`

   - Reducers only receive state updates from actions.
   - No API calls, no routing, no side effects.
4. `components/*`

   - Components should dispatch thunk actions and render UI.
   - Do not duplicate API calls directly inside components when a Redux thunk exists.

### Redux API rules

- Use thunk-based action creators for login/profile/data fetch flows.
- Prefer `AppDispatch`/store dispatch types over raw `Dispatch` when the repo already defines them.
- Keep action naming consistent with existing `fetchX` / `setX` patterns.
- Keep reducer shape minimal and aligned with the current auth-only/web-minimal scope.
- If a flow only needs loading + result data, avoid introducing extra slices or middleware.

### Example flow

```tsx
// component
dispatch(fetchLogin(payload, callback));

// action
return async (dispatch) => {
  dispatch(setLoader(true));
  const res = await apiHelper.login(payload);
  dispatch(setLoader(false));
  dispatch(setAccount(res.data.results));
};
```

## 10) Validator component pattern

Validator is an imperative ref component and must keep its handle contract.

Correct `.d.ts` shape:

```ts
interface IValidatorProps extends IBaseComponentProps {
  className?: string;
  messageClassName?: string;
  message?: string;
  isShowRedBorder?: boolean;
}

interface IValidatorState {
  message: string;
}

interface IValidatorComponentHandle {
  onValidateMessage: (mess: string) => void;
}

interface IValidatorComponent<TProps = IValidatorProps>
  extends React.ForwardRefExoticComponent<TProps & React.RefAttributes<IValidatorComponentHandle>> {}
```

Correct `.tsx` shape:

```tsx
const Validator: IValidatorComponent<IValidatorProps> = forwardRef<IValidatorComponentHandle, IValidatorProps>(
  (props, ref) => {
    const [state, setState] = useState<IValidatorState>({
      message: ''
    });

    useImperativeHandle(ref, () => ({
      onValidateMessage: (mess: string) => {
        setState((prevState) => ({
          ...prevState,
          message: mess
        }));
      }
    }));
  }
);
```

Rules:

- The handle name is `IValidatorComponentHandle`.
- Do not rename it to a shorter generic handle name.
- Use `forwardRef<IValidatorComponentHandle, IValidatorProps>`.
- Keep validator state as `IValidatorState`.

## 11) Reuse rules

- Reuse existing patterns before creating new ones.
- If a value repeats in more than one place, move it to a shared constant.
- If a UI pattern repeats, extract it into a reusable component.
- Do not hardcode repeated strings, tokens, spacing, or labels when a shared source already exists.
- Keep components small and composable.

## 12) UI and design rules

- UI must stay product-specific, not generic.
- Prefer clean, premium, restrained visuals over generic admin templates.
- Align the UI with the product domain.
- Keep the component hierarchy clear and readable.
- Preserve the current visual system when improving it; refine before rewriting.

## 13) Refactor rules

- Keep changes minimal and safe.
- Preserve current behavior unless the task explicitly asks for a behavior change.
- Do not add abstractions before the source proves they are needed.
- Do not broaden an interface just because TypeScript allows it.
- Do not convert an existing interface-first style into a type-first style.

## 14) Agent behavior rules

Before coding:

- Read the relevant skill files.
- Read this contract.
- Confirm the pattern if anything is unclear.
- Do not assume a more generic TypeScript pattern is better.

During coding:

- Keep `.tsx` clean.
- Keep interface declarations out of `.tsx`.
- Use only the minimal typing needed.
- Prefer local interfaces when possible.
- Export only when truly shared.

After coding:

- Check whether any `type` aliases were introduced for component contracts.
- Check whether any interface was exported without a real need.
- Check whether repeated values should move to `utils/constants`.
- Check whether the change still matches the repo's interface-first style.
- Check that `.d.ts` files contain no `export`, `import`, or `type`.
- Check that `.tsx` files contain no inline `interface` or `type` declarations.
- Check that normal components use `const X: IXComponent<IXProps> = (props) => { ... }`.
- Check that form validators inside `components/forms` always receive refs.
- Check that every `useState` uses a single `IComponentState` interface.

## 15) Review checklist

- Does this match the repository's existing style?
- Are interfaces used instead of type aliases for contracts?
- Are interfaces exported only when they are truly shared?
- Are `.tsx` files free of inline type/interface clutter?
- Are reused values centralized in `utils/constants`?
- Did the change avoid unnecessary abstractions?
- Is the code easy to extend without rewriting it later?
- Does the result still feel interface-first and architecture-consistent?
- Does every `.tsx` file have a matching `.d.ts` contract file?
- Are `.d.ts` files ambient-only with `interface` declarations?
- Are normal components annotated with their component interface?
- Are form components using `forwardRef`, a handle interface, a state interface, and validator refs?
- Are all React states stored in one `state` object typed by `I...State`?

## 16) Default rejection list

Reject these by default unless the task explicitly requires them:

- Type-first refactors for component contracts.
- Exporting interfaces just because they exist.
- Generic wrapper interfaces that do not match the repo-approved `I...Component<TProps>` patterns.
- Hardcoded labels or tokens that should be shared.
- One-off abstractions that duplicate an existing pattern.
- UI templates that feel generic and not product-specific.
- `.d.ts` files containing `export`, `import`, or `type`.
- `.tsx` files importing contracts from `@interfaces`.
- Components written as `(props = {})`.
- Normal components written without `IXComponent<IXProps>` annotation.
- Form fields wrapped in `<Validator>` without `ref`.
- Primitive component state such as `useState(false)` or `useState<string>('')`.

## 17) Verification commands

Run these checks after architecture or component work:

```bash
npm run build
npm run lint
rg -n "\bexport\b|^import\s|^type\b|export type|import type" interfaces -g '*.d.ts'
rg -n "^\s*(interface|type)\s+[A-ZI]|export\s+interface|export\s+type|import\s+type|\{\s*type\s+|,\s*type\s+|@interfaces" -g '*.ts' -g '*.tsx' -g '!interfaces/**/*.d.ts' -g '!node_modules' -g '!dist'
rg -n "useState<(?!I[A-Za-z0-9]+State>)|useState\((?!<)" -g '*.tsx' -P
rg -n "<Validator(?!\s+ref=)" components/forms -g '*.tsx' -P
rg -n "props\s*=\s*\{\}" -g '*.{ts,tsx}'
```

Expected result:

- `npm run build` passes.
- `npm run lint` passes.
- The architecture grep commands return no violations.

## 18) Working rule for agents

If a task is ambiguous, prefer:

1. preserving the existing repo pattern,
2. keeping typing minimal,
3. keeping interfaces local unless shared,
4. asking for clarification before inventing a new contract shape.
