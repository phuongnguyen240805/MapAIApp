# MapAI — Tài liệu Kiến trúc & Tổng quan Sản phẩm (Product Architecture Document — PAD)

**Dự án:** MapAI — Nền tảng khám phá địa điểm Đà Nẵng tích hợp Bản đồ tương tác & Trợ lý AI
**Tài liệu liên quan:** `BA.md`, `backlog.md`, `../GIT.md`.

---

## 1. Yêu cầu Phi chức năng (Non-Functional Requirements — NFRs)

| Thuộc tính | Yêu cầu cụ thể |
| --- | --- |
| **Hiệu năng (Performance)** | Debounce tìm kiếm `350ms`; chuyển đổi trạng thái/overlay mượt (`150–200ms`); tôn trọng `prefers-reduced-motion`; tránh layout shift khi nút chuyển trạng thái loading. |
| **Khả năng tiếp cận (Accessibility)** | Mục tiêu **WCAG 2.2 AA**: tương phản chữ thường $\ge 4.5:1$, kích thước vùng chạm tối thiểu `44×44 px`, điều hướng đầy đủ bằng bàn phím (Tab/Enter/Escape), quản lý focus trap cho Dialog/Sheet, hỗ trợ zoom `200%` không tràn ngang. |
| **Bảo mật (Security)** | Tuyệt đối không lưu API Key (Gemini, DB, SMTP) ở Frontend; giao tiếp qua HTTPS; kiểm tra quyền sở hữu (Ownership) tại Backend bằng JWT; chặn Open Redirect sau đăng nhập. |
| **Độ tin cậy (Reliability)** | Phân biệt rõ 4 trạng thái: `Loading`, `Empty`, `Partial` (lỗi 1 nguồn), `Error` (lỗi toàn phần); không hiển thị stack trace thô; giữ nguyên dữ liệu form/query khi gặp lỗi để người dùng thử lại. |

---

## 2. Kiến trúc Clean Architecture 3 Lớp

Hệ thống áp dụng nguyên tắc **Dependency Inversion**: lớp `Business` (Domain + Application) hoàn toàn độc lập, không import React, MapLibre, ORM hay Storage SDK.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ 1. PRESENTATION LAYER (React + TypeScript + MapLibre GL JS)             │
│    • Pages & States: SCR-01 (Home), SCR-02..04 (Workspace/Detail/Route),│
│      SCR-05..06 (Auth), SCR-07 (Saved), SCR-08 (System States)          │
│    • Design System Library: DS-01..DS-20 + Semantic Tokens              │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    │ Invokes Use Cases
┌───────────────────────────────────▼─────────────────────────────────────┐
│ 2. BUSINESS LAYER (Domain Entities + Application Use Cases + Ports)     │
│    • Use Cases: SearchPlaces, AskAssistant, GetRoute, SaveFavorite,     │
│      ManageSession, (Ext: SubmitContribution, VerifyOfflinePackage)     │
│    • Domain Models: Place (canonicalId), SearchResult, Route, Favorite  │
│    • Ports (Interfaces): IPlaceSearchPort, IAiPort, IRoutingPort, IAuth │
└───────────────────────────────────▲─────────────────────────────────────┘
                                    │ Implements Ports (via Composition Root)
┌───────────────────────────────────┴─────────────────────────────────────┐
│ 3. INFRASTRUCTURE LAYER (Adapters & Persistence)                        │
│    • Web/Cloud: HTTPS REST Client, OpenFreeMap Style Adapter,           │
│      Geocoder/POI Adapter, Routing Engine, Backend (PostgreSQL/Gemini)  │
│    • Device/Offline (Ext): Geolocation, IndexedDB (PMTiles + A* Worker) │
└─────────────────────────────────────────────────────────────────────────┘
```

### Cấu trúc thư mục Frontend đề xuất
```text
src/
├── presentation/        # Pages, components (DS-01..20), UI hooks
├── application/         # Use cases và Ports (interfaces)
├── domain/              # Entities (Place, Favorite), quy tắc định danh
├── infrastructure/      # HTTP client, GPS, IndexedDB, MapLibre adapters
└── composition/         # Dependency Injection / Composition Root
```

---

## 3. Các Quyết định Kiến trúc Trọng yếu (Architectural Decision Records — ADRs)

| Mã ADR | Quyết định Kiến trúc | Lý do & Đánh đổi (Trade-offs) |
| --- | --- | --- |
| **ADR-01** | **Dùng MapLibre GL JS + OpenFreeMap cho Basemap, tách riêng dịch vụ Geocoder/Routing** | *Lý do:* Tránh chi phí và ràng buộc bản quyền cao của Google Maps, dễ chuyển đổi sang PMTiles Offline sau này. *Đánh đổi:* Phải tự quản lý hợp đồng API và quota của dịch vụ tìm kiếm/định tuyến riêng. |
| **ADR-02** | **Mô hình `canonicalId` phân tách nguồn & Lazy Reference cho OSM** | *Lý do:* Không sao chép hàng loạt dữ liệu OSM vào database nội bộ gây phình dữ liệu; chỉ tạo bản ghi tham chiếu ở backend khi người dùng thực sự *Lưu* hoặc *Đánh giá*. |
| **ADR-03** | **Trạng thái Workspace thống nhất (Unified Context)** | *Lý do:* `Detail` (`SCR-03`) và `Directions` (`SCR-04`) là các trạng thái của `/map` (`SCR-02`), chia sẻ chung `query`, `selectedPlaceId` và `messages` giúp chuyển tab Mobile (Map $\leftrightarrow$ AI) không mất ngữ cảnh. |
| **ADR-04** | **Xác nhận lưu dựa trên Server ACK (hoặc Optimistic có Rollback)** | *Lý do:* Đảm bảo tính trung thực trạng thái; không bao giờ hiện toast *"Đã lưu"* ngay khi vừa gửi request nếu mạng có thể đứt giữa chừng. |

---

## 4. Hợp đồng Dữ liệu Cốt lõi (Core Data Contract)

```typescript
type PlaceSource = 'mapai' | 'openstreetmap';

interface Place {
  canonicalId: string; // VD: "mapai:<uuid>" hoặc "osm:node:<id>"
  name: string;
  source: PlaceSource;
  category: string;
  latitude: number;
  longitude: number;
  address?: string;
  description?: string;
  imageUrl?: string;
  rating?: { value: number; count?: number; source: string };
}

interface SearchResult {
  items: Place[];
  sourceStatus: Record<string, 'ok' | 'failed' | 'unavailable'>;
}
```
