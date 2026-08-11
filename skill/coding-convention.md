# Coding Convention

## Naming
- Component: PascalCase (`Button.tsx`, `HomeView.tsx`)
- Hook: camelCase, tiền tố `use` (`useAuth.ts`)
- Type/Interface: PascalCase, tiền tố `I` (`IButtonProps`, `IButtonComponent`) — theo `skill/frontend-code-pattern-contract.md`.
- File config/const: camelCase (`routes.ts`, `axios.ts`)

## Component
- Khai báo theo pattern `const X: IXComponent<IXProps> = (props) => { const { ... } = props; ... }`, không destructure trực tiếp trong tham số hàm, không dùng `(props = {})`.
- Interface/type không khai báo hoặc import trong `.tsx` — đặt tại `interfaces/` (ambient `.d.ts`, không `export`/`import`/`type`), mirror theo cấu trúc folder component/page. Chi tiết: `skill/frontend-code-pattern-contract.md`.
- Component chỉ nhận props cần thiết, tránh truyền cả object lớn không dùng hết.

## Style
- Ưu tiên Tailwind utility classes.
- Token dùng chung (màu, spacing, radius) khai báo tại `utils/style/tokens.css`, dùng qua CSS variable `var(--token-name)`.
- Không viết inline style trừ khi giá trị động runtime.

## Gọi API
- Không gọi `axios` trực tiếp trong component, tạo service function riêng (đề xuất đặt tại `src/<feature>/api.ts` hoặc `utils/plugin`).
- Route khai báo tập trung tại `utils/contract/routes.ts`, không hardcode string URL trong component.

## Import
- Luôn dùng alias `@/*`, không dùng relative path dài (`../../../`).
