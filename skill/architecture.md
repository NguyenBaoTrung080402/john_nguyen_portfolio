# Kiến trúc dự án

## Nguyên tắc
- `app/` chỉ chứa route, layout, page — không chứa logic UI phức tạp.
- `src/` chứa các "view" cấp màn hình (feature UI), được import trực tiếp vào `app/*/page.tsx`.
- `components/` chứa UI component tái sử dụng, chia theo nhóm:
  - `form/`: input, select, checkbox, form field wrapper...
  - `common/`: button, badge, avatar, modal... (không thuộc nhóm cụ thể)
  - `layout/`: header, footer, sidebar, container...
- `interfaces/` chứa ambient `.d.ts` (không `export`/`import`/`type`), mirror theo cấu trúc `components/`, `src/`, `app/`:
  - `base.d.ts`: `IBaseComponentProps`, `IBaseComponent`, `IBasePageProps`, `IBasePageComponent`.
  - `common/`: type dùng chung toàn dự án (`IBaseResponse`, `IPagination`...)
  - `components/<group>/<Name>.d.ts`: `IXProps`/`IXComponent` cho từng component.
  - `src/<feature>/<Name>.d.ts`: `IXProps`/`IXComponent` cho từng view.
  - Chi tiết pattern: `skill/frontend-code-pattern-contract.md`.
- `utils/` chỉ chứa cấu hình và hằng số:
  - `contract/`: khai báo route/API endpoint hệ thống
  - `plugin/`: cấu hình axios, các thư viện third-party khác
  - `style/`: css token dùng chung, được import vào `app/globals.css`
- `skill/` chứa tài liệu convention, pattern, hướng dẫn code cho team.

## Import alias
Dùng alias `@/*` trỏ về thư mục gốc, ví dụ:
```ts
import { Button } from "@/components/common/Button";
import { HomeView } from "@/src/home/HomeView";
import { API_ROUTES } from "@/utils/contract/routes";
```

## Quy trình thêm 1 màn hình mới
1. Tạo view tại `src/<feature>/<Feature>View.tsx`.
2. Tạo ambient interface tại `interfaces/src/<feature>/<Feature>View.d.ts` theo pattern `IXProps`/`IXComponent`.
3. Tạo component tái sử dụng trong `components/*` nếu logic dùng lại nhiều nơi.
4. Import view vào `app/<route>/page.tsx`.
5. Nếu cần gọi API, khai báo route tại `utils/contract/routes.ts` và dùng `utils/plugin/axios.ts` để gọi.
