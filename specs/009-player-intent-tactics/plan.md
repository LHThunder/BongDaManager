# Plan: Mỗi cầu thủ một mục đích — một phép phân công ở cấp đội, một dòng rút chưa ai tiêu, và hai con số thể lực

| | |
|---|---|
| **Spec** | `./spec.md` |
| **Status** | Draft |
| **Created** | 2026-11-28 |
| **Hiến pháp** | 4.0.1 — spec này **không đòi sửa** hiến pháp |
| **Nền đo** | `54a92fa` · **87** file test, **1.859** phép kiểm xanh, bộ kiểm **93,66 giây** (không 178 — máy nhanh hơn) · ca xấu tệp xuất **5.332.957 byte / 6.440 hàng mỏng** · **5.980–6.440 mốc** một trận · **đo lại 2026-11-29 TRONG `vitest`**, 10 mã `MA_TRAN_CO_DINH`, một lượt làm nóng không tính: một trận liên tục **104,48 ms** (93,93–127,39) · `dungTepXuat` **131,87 ms** (118,05–148,55) · v6 cổ điển **8,13 ms** (6,71–11,62) · **0,0175 ms mỗi mốc**. ⚠️ **Công cụ đo là một phần của con số:** cùng mã qua `vite-node` cho **173,38 / 369,91 / 13,48 ms** — lệch **×1,66** và **×2,80**. Bộ kiểm sống trong `vitest`, nên `vitest` là công cụ đúng. Hai con số của bản trước (**110,84** và **9,0**) **ĐÚNG**; một lượt `/implement` từng khai chúng sai, và lời khai ấy bị bác — xem **D178** |

> Tài liệu này mô tả **HOW**. Không thêm yêu cầu mới — nếu cần thì quay lại sửa `spec.md`.

> **Dải đánh số của spec này:** quyết định **D147 → D188** (42 quyết định; spec 011 dừng ở
> D146), rủi ro **R68 → R82** (15 rủi ro; spec 011 dừng ở R67, và R67 còn là một tham chiếu
> treo ở spec 007). **D169 → D177 do `/analyze` thêm** (D169–D171 ngày **2026-11-28**, ở lượt sửa
> ba chỗ chặn; D172–D177 ngày **2026-11-29**, ở lượt sửa sáu chỗ HIGH). **D178 do `/implement`
> thêm** ngày **2026-11-29**, và nó là cái đầu tiên sửa một con số của **chính `spec.md`**:
> ngân sách hiệu năng. Chín cái trước đều sửa một lỗi của plan hoặc tasks, không của spec.
> **Luật dẫn chứng** của spec 007 vẫn áp: hợp đồng là **tên hàm**, không phải số dòng — số dòng
> ghi kèm để tra, và nó sẽ lệch sau lần sửa đầu tiên.

> ⚠️ **BA DỮ KIỆN TRONG `spec.md` SAI, VÀ PLAN NÀY SỬA CHÚNG RA MẶT** thay vì lặng lẽ làm khác.
> Cả ba do khảo sát code trước khi lập plan tìm ra, và không một ngưỡng nào bị hạ vì chúng:
>
> 1. **AC-40.17 nêu ví dụ một chỉ số mà thủ môn KHÔNG điền.** *"Đọc tình huống"*
>    (`doc-tinh-huong`) không nằm trong 8 chỉ số chung mà thủ môn điền
>    (`attributes.ts:42-51`), nên công thức theo ví dụ ấy cho **mọi thủ môn một con số giống
>    nhau** — tức AC-40.17 tự đỏ. → **D156**.
> 2. **AC-41.22 nêu ví dụ một chỉ số KHÔNG TỒN TẠI.** Không mã nào trong 18 mã của
>    `types.ts:58-76` mang nghĩa *"bình tĩnh"*. → **D157**.
> 3. **AC-40.12 không có một phần tử nào để đo.** v6 **không có thay người do máy** —
>    `kiemTraCanThiep` (`tran.ts:1095`) chặn thẳng đội không phải của người dùng. AC ấy là
>    `0/0`. ✅ **Người dùng chốt ngày 2026-11-28: chuyển nội dung AC sang spec đầu tiên sở hữu
>    huấn luyện viên máy**, giữ nguyên số và nguyên lời. Spec 009 còn **36 AC**. → **mục 10.3**.
>
> 4. **Hai con số nền đã lạc hậu, và cả hai làm plan báo THIẾU.** `spec.md` mục 7 ghi *"một
>    trận liên tục hôm nay tốn **100 ms**"*; đo lại ngày 2026-11-28 trên 10 mã: **110,84 ms**
>    (ca xấu **129,44 ms**). Và `specs/007/plan.md:122` ghi *"5.520–6.000 mốc, trung bình
>    5.754"*; thật ra là **5.980–6.440** — cửa sổ dày của T731 đẩy nó lên **sau** khi bảng ấy
>    được viết. Mọi phép ước lượng chi phí **nhân với số mốc**, nên dùng 5.754 là báo thiếu
>    **11,9%** ngay ở hệ số. Bảng **Nền đo** trên dùng số đo lại, và nó **thay** hai con số ấy.
>
> 5. **KHÔNG trận nào dài 90 phút.** Đo 10 mã: **94–99 phút**, vì `tongPhutTran` cộng bù giờ.
>    Nên điều kiện *"KHI một trận **90 phút** kết thúc"* của **AC-40.10** và **AC-40.11** là
>    **rỗng theo chữ**, và *"15 phút cuối"* của **AC-40.16** bắt đầu ở phút **79–84**, không phải
>    75. → **D167**.
> 6. **Nền của AC-41.6 phụ thuộc một từ chưa ai định nghĩa.** AC ấy đo *"người **không tham
>    gia** đứng im hoàn toàn"* và lấy nền **28,2%** từ spec 007. Nhưng *"không tham gia"* chưa
>    được định nghĩa ở đâu, và đo trên **cả 22 người** cho **66,08%** — một nền khác hẳn. Một
>    ngưỡng *"dưới 10%"* treo trên một mẫu số không xác định là một ngưỡng không kiểm được.
>    → **D168**.
>
> Trong sáu cái: hai là **ví dụ** trong ngoặc nên plan xử được (D156, D157); một là **thân AC**
> nên plan **không** xử — nó hỏi (mục 10.3); một là một phép đo nên plan đo lại; và hai cuối là
> **cách đọc** phải chốt trước khi viết phép kiểm, nên plan chốt chúng ra mặt (D167, D168).

> 📌 **Một dữ kiện làm cả spec này rẻ hơn tưởng.** `tranLienTuc.ts:898` hôm nay đẩy `daRut = 0`
> vào `rutMoiMoc` cho **mọi** mốc: **dòng rút cơ học của T717 chưa tiêu một lần rút nào**, và cả
> dải `RUT_MOI_MOC = 64` mỗi mốc còn trống. Phép kiểm ở `tranLienTuc.test.ts` khẳng định đúng
> con số 0 ấy **cố ý**, để khi chuyển động đến thì ngưỡng 64 có người canh. Spec 009 là lúc ấy —
> xem **D147**. Đó là lý do *"vị trí không quyết định kết cục"* thực thi được **theo cấu trúc**
> chứ không bằng sự cẩn thận.

---

## 1. Kiểm tra hiến pháp (Constitution check)

Hiến pháp đối chiếu: **4.0.1**. Spec 009 **không đòi sửa hiến pháp** — khác spec 011, nó không
gỡ một non-goal nào. Mọi thứ nó làm nằm trong `src/engine/`, đúng chỗ hiến pháp mục 3 đã dành
cho luật bóng đá.

| Nguyên tắc | Tuân thủ? | Ghi chú |
|---|---|---|
| **P1** Giả lập phải tái lập được | ✅ **theo cấu trúc, không theo lời hứa** | Mọi quyết định mới rút từ **dòng rút 2** qua `hatGiongMoc(maTran, chiSoMoc)` — một hàm đã tồn tại từ T717, **chưa một dòng mã sản phẩm nào gọi**, và có dải cố định `RUT_MOI_MOC = 64` mỗi mốc. Dòng 2 cách dòng 1 đúng `2^30` lần rút, nên **dòng kết cục không dịch một lần rút nào** (D147). Trạng thái mục đích mang sang phút sau trong `TrangThaiLienTuc`, đúng như `coHoc` (AC-41.20). Không `Math.random`, không `Date.now`. |
| **P2** Luật bóng đá tách khỏi giao diện | ✅ | Toàn bộ mã mới ở `src/engine/lienTuc/`. Lớp vẽ **không đổi một dòng** và **không cần biết một mục đích nào tồn tại** — spec 009 không hiện mục đích ra màn hình. Canh bằng `src/engine/boundaries.test.ts` đã có. |
| **P3** Dữ liệu người dùng bất khả xâm phạm | ✅ **và đây là chỗ đáng lo nhất, nên nói kỹ** | Hai đường có thể vỡ, cả hai đã bị chặn: **(a)** `matchRepo.ts:246` so `phienBanEngine` bằng `!==` tuyệt đối, nên bump số phiên bản là **tước nút đấu lại của mọi trận liên tục đã lưu** — spec 009 **không bump** (D148). **(b)** Chấn thương (AC-40.14) sống trong trạng thái một trận và **không có đường nào tới hồ sơ cầu thủ** (AC-40.15), canh bằng một phép kiểm so hồ sơ trước/sau từng trường. |
| **P4** Chạy offline, dữ liệu không ra khỏi máy | ✅ | Không phụ thuộc mới, không tài nguyên ngoài, không gọi mạng. |
| **P5** Mỗi AC dạng so sánh phải có một test chứng minh | ⚠️ **Phải làm, và nó là phần lớn công việc — cộng MỘT AC không đo được** | Phần lớn **36** AC có một con số. Spec mục 7 đã chốt: sau quyết định *"vị trí không quyết định kết cục"*, **mọi AC còn lại đều đo được trên vị trí** — thứ tệp xuất đã chứa. Nên spec 009 **không thêm một ngoại lệ nào** vào danh sách ngoại lệ đóng mà spec 007 đang canh bằng máy. Bộ đo mới: `doMucDich.ts` (**D159**), tách khỏi `doCoHoc.ts` để file 749 dòng ấy giữ đúng vai trò lưới canh không-tệ-đi. ✅ **Và không còn ngoại lệ nào:** AC-40.12 từng là một — nó đo *"thay người do máy quyết định"*, thứ v6 không có — nhưng người dùng đã **chuyển nó ra khỏi spec** ngày 2026-11-28 (**mục 10.3**). Nên **mọi AC còn lại của spec 009 đều đo được**, và P5 không phải xin một miễn trừ nào. |
| **P6** Mỗi giai đoạn bàn giao phải tự chạy được | ✅ | Thứ tự ở mục 9 chia theo lát cắt dọc: hết lát 1 là **xem được một trận trên trình duyệt** với 22 người đi bốn hướng khác nhau. Không lát nào để lại nút không làm gì — spec này không thêm một nút nào. |
| **P7** Tệp sao lưu phải mở lại được sau khi ứng dụng lớn lên | ✅ | Spec 009 **không thêm một trường nào** vào bản ghi trận hay tệp sao lưu. Mục đích chỉ sống trong **tệp xuất dữ liệu trận** (`tepXuat.ts`) — một tệp **đọc một chiều**, không phải đường nhập. `backupSchema.ts` không đổi một dòng. |
| **P8** Song ngữ Việt–Anh, mỗi ngôn ngữ trọn vẹn | ✅ **và spec tự khai, đã kiểm lại** | Spec 009 **không sinh một chuỗi hiển thị nào**: mục đích vào tệp xuất dưới dạng **mã định danh**, và hiến pháp P8 nói rõ *"Tên biến, tên file và mã định danh trong code không chịu ràng buộc này"*. Không nhãn nào vào `domain/`. Nếu sau này muốn hiện mục đích ra sân thì đó là một spec sau, và lúc ấy nghĩa vụ P8 mới sinh. |
| **P9** Không bắt buộc dùng chuột, chữ phải đọc được | ✅ | Không thêm một điều khiển nào, không đổi một màu nào. |
| **P10** Quy mô lưu trữ của sự nghiệp | ✅ | Không thêm bản ghi trận nào. Mục đích **không** vào lịch sử trận; nó vào tệp xuất mà người dùng tự bấm xuất. |
| **Spec 011 AC-49.6 / AC-49.7** | ⚠️ **MỞ LẠI, và lề rất mỏng** | Hai AC ấy bị **gỡ tích rồi tích lại trong cùng ngày 2026-11-26**, và lý do là T814 + T815 kéo cặp không phân biệt được từ **7,27%** xuống **0,041%**. Chúng đang được canh bằng ba dây bẫy tự động trong `src/ui/batBienSaBan.test.ts` chạy trên **chính vị trí của chế độ liên tục**: `TI_LE_MOC_HOP_DONG = 0,2` (đo được 8,8–10,9%, lề **hơn hai lần**) và `TI_LE_CAP_DAY_BAY = 0,002` (đo được 0,041%, lề **năm lần**). **D165** thay mô hình chỗ đứng, nên nó thử lại cả ba. Và **AC-40.1 đòi NÉN khối** từ 57,75 m xuống 30–40 m — tức **tăng** áp lực chồng nhau, đúng chiều xấu. Xem **R80**. |
| **Ràng buộc: cấm `any`** | ✅ | Hai danh mục đóng ở mục 3 của spec thành hai **union kiểu tường minh**, nên trình biên dịch bắt được một mục đích lạ. |
| **Ràng buộc: hiệu năng** | ✅ **KHÔNG vượt — tiền đề cũ sai, không phải ngân sách vỡ** | Nền **104,48 ms** một trận liên tục (đo lại 2026-11-29 **trong `vitest`**, 10 mã; con số 110,84 của bản trước **đúng**). Ngân sách là **3.000 ms** — *"một trận xem được"*, hiến pháp mục 3, **người dùng chốt 2026-11-29** — nên dư **28,7 lần**. 78,95 ms là ngân sách **mùa giải**, và mùa giải chạy **v6** (8,13 ms ⇒ 380 trận mất 3,1 giây, dư 9,7 lần). Xem **D178** và **mục 10.4**. 📌 AC-41.19 ở lại vì nó **đúng về nghĩa**, không vì nó tiết kiệm: **D153** đo được **0,00 ms**. |
| **Chuẩn chất lượng: test bắt buộc cho `engine`** | ✅ | Mọi module mới nằm trong `engine`, nên **mọi task đều phải có test mới được coi là xong**. Đó là cổng chặn của hiến pháp mục 5, không phải một lựa chọn. |

**Ngoại lệ xin miễn trừ:** **Không.** Spec 009 không xin miễn trừ một nguyên tắc nào. Hai chỗ
có thể bị đọc thành ngoại lệ, và cả hai không phải:

- **Đánh số nhóm AC** (US-40/41 và AC-40.4 giữ chủ cũ) là một ngoại lệ **của spec**, người dùng
  đã chốt 2026-11-27 và ghi ở `spec.md` mục 4. Nó không chạm hiến pháp.
- **Hiệu năng vượt ngân sách** là một món nợ **có trước** spec này, không phải một miễn trừ spec
  này xin. Spec 009 nhận nghĩa vụ **đo và báo số**, không nhận quyền nới.

---

## 2. Bối cảnh kỹ thuật

- **Ngôn ngữ/runtime:** TypeScript 5.6.3 `strict`, React 18.3.1, Vite 5.4.10, Vitest 2.1.4
  (`environment: 'node'`). Spec 009 **không chạm một file `.tsx` nào**, nên vùng mù `.tsx` của
  bộ kiểm không liên quan lần này.
- **Phụ thuộc mới:** **Không.** Mọi thứ là số học trên `Float32Array` và `number`.
- **Vùng code bị chạm:**

| File | Việc |
|---|---|
| `src/engine/lienTuc/mucDich.ts` | ★ MỚI — danh mục mục đích, phép phân công, mục đích → điểm đích |
| `src/engine/lienTuc/khoiDoiHinh.ts` | ★ MỚI — hình khối đội hình, dịch theo bóng, phản ứng mất bóng |
| `src/engine/lienTuc/theLucCoHoc.ts` | ★ MỚI — thể lực cơ học, quãng đường, trần tốc độ, chấn thương. ⚠️ **Cường độ ở đây là một đại lượng TỨC THỜI dẫn xuất** — tốc độ mốc này chia trần tốc độ của chính người ấy. **KHÔNG có bậc cường độ, KHÔNG có phân bổ phần trăm**: *"đứng và đi 35–45%, chạy chậm 35–45%, chạy nhanh 10–15%, nước rút 2–5%"* là tài sản của **spec 010**, và chính AC-40.10 mang một ⏳ nói tổng quãng đường là **hàm của** phân bổ ấy |
| `src/engine/lienTuc/hanhDong.ts` | ★ MỚI — danh mục hành động, bốn nhánh, gọi tên quyết định v6 |
| `src/engine/lienTuc/doMucDich.ts` | ★ MỚI — bộ đo cho các AC mới, khuôn `doCoHoc.ts` |
| `src/engine/lienTuc/viTriMet.ts` | **THAY** `PHAN_DICH_THEO_BONG` · `phanDichCuaO` · `dichNguoiKhongBong` · `choDungDoiHinhMet`; **SỬA** `TI_LE_DAI_MET` và `TI_LE_COT_MET` (xem **D165** — hai bảng tỉ lệ ấy là nguyên nhân số học của việc AC-40.1 và AC-40.5 không đạt được); **GIỮ** `tamVungMet` (nhật ký đọc nó). ⚠️ `LUI_VE_SAN_MINH = 6` là con số **người dùng chốt bằng mắt** ngày 2026-11-26 — nếu mô hình mới làm nó vô nghĩa thì **D165** phải nói ra và xin lại, không gỡ lặng lẽ |
| `src/engine/lienTuc/nhatKy.ts` | **Không sửa, nhưng bị ảnh hưởng:** nó đọc `tamVungMet` để sinh `x`/`y` của **từng dòng nhật ký** trong tệp xuất, nên sửa `TI_LE_DAI_MET` là dời mọi toạ độ ấy. Không chạm bản ghi trận (**P1** an toàn), nhưng `doCoHoc` có một vế mức-trận so `khoi_dau` với giá trị dẫn xuất |
| `src/ui/batBienSaBan.test.ts` | **Không sửa — phải CHẠY LẠI.** Ba dây bẫy của spec 011 AC-49.6/49.7 đo trên vị trí chế độ liên tục; mô hình chỗ đứng mới thử lại cả ba (**R80**) |
| `src/engine/lienTuc/tranLienTuc.ts` | Mở rộng `TrangThaiLienTuc`; cắm `phanMucDich`, `theLucCoHoc`, `tocDoToiDa` vào vòng mốc; ❗thay `const daRut = 0` (dòng 896) bằng **bộ đếm thật** — task chặn, **D164** |
| `src/engine/lienTuc/loMoc.ts` | Thêm **một mảng mục đích riêng** cho lô (không nới `STRIDE`) |
| `src/engine/lienTuc/tepXuat.ts` | Thêm cột mã mục đích vào khối mỏng; điền `hanh_dong`/`muc_dich` của khung dày; sửa hai chú thích đã lạc hậu |
| `src/engine/lienTuc/coHoc.ts` | **Không đổi một công thức nào.** Chỉ `tocDoToiDa` được gọi lần đầu từ mã sản phẩm |
| `src/engine/tran.ts` | **Không đổi một dòng.** Xuất kiểu `GanHanhDong` nếu cần đặt tên nó ở ngoài |
| `src/engine/theLuc.ts` | **Không đổi một dòng.** Thể lực của v6 giữ nguyên để kết cục không đổi |

- **Nhịp của vòng mốc — ghi đúng sự thật, vì ba kết luận của plan này đứng trên nó.** Phép bước
  cơ học sống **hoàn toàn** bên trong `thucTheTaiMoc`, và một bước dài đúng bằng **khoảng giữa
  hai mốc ĐÃ GHI**: `dt = (chiSoMoc − mocDaGhiTruoc) × DT_MOC` (`tranLienTuc.ts:676-682`) — **1
  giây** ở phần thường, **0,5 giây** trong cửa sổ dày. Khối chú thích đầu `moc.ts` mô tả một
  lưới tích phân 120 bước/phút; đó là **ý định thiết kế của lưới mốc**, không phải nhịp gọi của
  phép bước. Lẫn hai thứ ấy là lỗi mà `tranLienTuc.ts:640-658` đã kể lại một lần (quãng đi chỉ
  bằng **0,478** lần `v × Δt`), và nó là tiền đề của **D153**.
- **Đo lại hôm nay, vì nền cũ lạc hậu:** **6.440** lần gọi `thucTheTaiMoc` một trận 99 phút
  (1.013 mốc dày + 5.427 mốc thường), **0,0201 ms** mỗi mốc, **110,84 ms** một trận trung bình
  10 mã.
- **Thứ KHÔNG SỬA, và vì sao nó là một phần của thiết kế:** mọi **mã sản phẩm** trong
  `src/ui/**` (spec 009 không hiện gì), `src/services/**` (không bump `PHIEN_BAN_ENGINE_LIEN_TUC`,
  không đổi schema), `src/engine/theLuc.ts` và `src/engine/sucManh.ts` (đó là đường kết cục),
  `src/engine/tran.ts`, `src/engine/vung.ts` (lưới 12 vùng vẫn là đơn vị quyết định của v6 —
  giả định mục 10 của spec).
  ⚠️ **"Không sửa" khác "không ảnh hưởng", và bảng trên nói rõ hai thứ ấy.** Spec 009 **không
  sửa một dòng nào** của `src/ui/batBienSaBan.test.ts`, nhưng ba dây bẫy trong đó **đo vị trí
  của chế độ liên tục**, nên **D165** thử lại cả ba (**R80**). Một bảng chỉ liệt thứ mình sửa là
  một bảng bỏ sót đúng chỗ `/analyze` sẽ bắt.

---

## 3. Kiến trúc giải pháp

Lời hứa nền của spec — *"vị trí không quyết định kết cục"* — không phải một lời cam kết về ý
định; nó là một **tính chất của sơ đồ dòng dữ liệu**. Sơ đồ dưới đây là chỗ nó được thực thi.

```
  maTran
    │
    ├─ hatGiongDong(ma, 1) ──► dòng rút 1 ─► tran.ts  buocTiep()  ◄── theLuc.ts (THEO PHÚT)
    │                           KẾT CỤC       └─ quyetKetCucChuoi()      │
    │                                            └─ KetCucPhaV6          │ heSoTheLuc
    │                                               { kq, gan, … }       ▼
    │                                                   │            sucManh.ts
    │                                                   │         ⛔ KHÔNG ĐỔI MỘT DÒNG
    │                                                   │            ⛔ KHÔNG ĐỌC MÉT
    │                                                   ▼
    │                                      ┌────────────────────────┐
    │                                      │  ĐỌC MỘT CHIỀU         │
    │                                      │  pha.kq.cacHanhDong    │
    │                                      │  pha.gan.nguoiChuyen   │
    │                                      │  pha.gan.nguoiKetThuc  │
    │                                      └────────────┬───────────┘
    │                                                   │
    └─ hatGiongMoc(ma, chiSoMoc) ──► dòng rút 2 ────────┤
         CƠ HỌC · dải 64 lần rút/mốc · hôm nay tiêu 0  │
                                                        ▼
                                        tranLienTuc.ts   buocPhutLienTuc()
                                                        │
                      ┌─────────────────────────────────┼─────────────────────────┐
                      ▼                                 ▼                         ▼
              mucDich.ts ★MỚI              khoiDoiHinh.ts ★MỚI        theLucCoHoc.ts ★MỚI
              phanMucDich(đội)             hinhKhoi() · tâm · dải      quãng đường · trần tốc độ
              dichTheoMucDich()            phanUngMatBong()            chấn thương (cơ học)
                      │                                 │                         │
                      └─────────────────┬───────────────┴─────────────────────────┘
                                        ▼
                              coHoc.ts  buocCoHoc(tt, đích, TRẦN, dt)
                              ⛔ KHÔNG ĐỔI MỘT CÔNG THỨC NÀO
                              ✦ TRẦN nay là tocDoToiDa(chỉ số) × hệ số thể lực
                                        │
                                        ▼
                              loMoc  +  oMucDich ★MỚI  ──►  tepXuat.ts
                                                              khối mỏng + một cột
```

**Ba mũi tên là cả kiến trúc.** Mũi tên từ v6 xuống chỉ đi **một chiều**, dòng rút 2 **không
cắt** dòng rút 1, và `theLuc.ts` **không nhận** một mét nào. Nếu cả ba còn đúng thì dòng sự
kiện và tỉ số không thể đổi — không phải vì ai cẩn thận, mà vì **không có đường cho nó đổi**.

### Quyết định thiết kế

Số D tiếp nối spec 011 (dừng ở **D146**).

| # | Quyết định | Phương án đã chọn | Phương án loại bỏ | Lý do |
|---|---|---|---|---|
| **D147** | Mọi quyết định mới rút ngẫu nhiên từ đâu | **Dòng rút 2** qua `hatGiongMoc(maTran, chiSoMoc)`. Và — quan trọng hơn — **một bất biến kèm theo: không quyết định mới nào được đổi một trường nào của trạng thái v6**, `trenSan` trước hết. | (a) Dòng rút 1 (kết cục). (b) Một **dòng 3** mới. (c) Không rút gì, mọi thứ tất định. | (a) Rút trên dòng 1 **dịch dãy số của v6**, và `tran.ts:1570` rút một lần cho **mỗi** hành động nên một lần lấn là tỉ số đổi ở mọi mã. (b) `LECH_DONG = 2^30` và `4 × 2^30 = 2^32 ≡ 0`, nên **dòng 3 là dòng cuối còn chỗ** và dòng 4 **quấn về dòng 0 của v6**. Không tiêu nó khi chưa cần. Dòng 2 dư rộng: một trận tiêu `11.508 × 64 = 736.512` lần rút trên một cung `2^30 = 1.073.741.824`, tức **0,07%**. (c) Hai AC đòi một lựa chọn thật: AC-40.4 (ép lại **hoặc** lùi về) và AC-40.14 (chấn thương trung bình 0–1). |
| **D163** | ⚠️ **(Hoàn tất lập luận của D147.) Tách hạt giống KHÔNG phải tách trạng thái — và bản nháp của plan này đã nhầm hai thứ ấy** | **Bất biến phải phát biểu ra mặt:** dòng rút 2 bảo đảm **giá trị** rút không dịch; nó **không** bảo đảm gì về **hậu quả**. Nên lời hứa nền cần **hai** điều, không một: (1) rút trên dòng 2, **và** (2) **không đổi `trenSan`, `theLuc`, `thongKe` hay bất kỳ trường nào của `TrangThaiTran`**. | Tin rằng chỉ cần tách dòng rút là đủ. | 🐞 **Đường vỡ, truy được từng bước:** `apVaoBen` case `'thay-nguoi'` (`tran.ts:1140`) đổi `trenSan` → `doiHinhTrenSan` → `tinhSucManh` (`tran.ts:571`) → `heSoTheLuc` (`sucManh.ts:118`) → `heSoTuongQuan` (`chuoiBong.ts:141`) → **độ dài `kq.cacHanhDong`** → vòng rút ở `tran.ts:1570` tiêu **số lần rút khác** → cả trận lệch. Và `daThay` phát thẳng dòng sự kiện `'thay-nguoi'` (`tran.ts:1773`), nên dòng sự kiện **dài thêm một dòng**, không chỉ đổi nội dung. Hai AC đi đúng vào đường ấy nếu làm theo cách thông thường: **AC-40.12** (thay người) và **AC-40.14/40.15** (chấn thương). Spec 009 xử chúng bằng **D155** (chấn thương **không** rời sân) và **mục 10.3** (AC-40.12 **ra khỏi phạm vi**, người dùng chốt 2026-11-28), nên bất biến còn nguyên — nhưng nó phải được **viết ra**, vì nó là thứ thật sự giữ lời hứa, không phải ba dòng rút. |
| **D164** | ❗ **(Hoàn tất lập luận của D147.) Dụng cụ canh dải 64 là một HẰNG VIẾT TAY — nó chưa từng canh gì** | **Một task CHẶN, đi trước mọi lát cắt dùng dòng 2:** thay `const daRut = 0` bằng một bộ đếm thật (`Rng` bọc có đếm), **đo** số lần rút lớn nhất một mốc trên 10 mã, **báo số**, rồi mới ghim. | (a) Tin vào phép kiểm hiện có. (b) Nới `RUT_MOI_MOC` trước khi đo. | (a) `tranLienTuc.ts:896` là `const daRut = 0`, nên cổng `if (daRut > RUT_MOI_MOC)` là **mã chết** — `0 > 64` không bao giờ đúng — và phép kiểm ở `tranLienTuc.test.ts:224` được viết để *"cố ý đỏ khi Phase 54 đến"* thực ra đang khẳng định một **hằng số**: nó **không bao giờ đỏ được**. Câu *"ngưỡng 64 có người canh"* trong bản nháp của plan này là **sai**. (b) Nhu cầu ước lượng ở một mốc: 22 người chọn mục đích **không** rút (phân công tất định theo thứ tự ô — xem **D152**), cộng ~1 lần rút mỗi lần bóng đổi chủ (AC-40.4) và ~1 lần thử chấn thương, nên **dự kiến dưới 64 rất xa**. Nhưng *"dự kiến"* không phải *"đo"*, và cổng ấy `throw` **giữa lúc mô phỏng**. Nếu đo ra vượt: nới lên **256** là an toàn (`11.508 × 256 = 2.946.048` ≪ `2^30`), và nó đổi `hatGiongMoc` của mọi mốc `k > 0` — nhưng **chỉ trên dòng 2**, nên nó đổi **vị trí** chứ không đổi **tỉ số**. |
| **D148** | Có bump `PHIEN_BAN_ENGINE_LIEN_TUC` (101) không | **Không bump.** | Bump lên 102 để "trận cũ phát lại bằng mô hình cũ". | `matchRepo.ts:246` so `tran.phienBanEngine !== phienBanEngineHienTai` bằng **đẳng thức tuyệt đối**, nên bump là **tước nút đấu lại của mọi trận liên tục đã lưu** — chạm **P3** lần thứ hai. Và nó **không mua gì**: vị trí mét **không vào bản ghi trận** (giả định mục 10 của spec), còn dòng sự kiện và tỉ số **không đổi**, nên một trận lưu trước spec 009 phát lại cho **đúng kết quả cũ**, chỉ hình dạng đẹp hơn. 📌 Đây là chỗ bản `Draft` của spec nói sai cái giá (*"không bắt ai mất gì"*), và nhật ký làm rõ mục 11 đã ghi lại. |
| **D149** | Thể lực: sửa `theLuc.ts` hay thêm một đại lượng | **Thêm `theLucCoHoc`, một đại lượng RIÊNG**, chỉ kẹp tốc độ, **một chiều**, không bao giờ quay về v6. | (a) Sửa `theLuc.ts` cho nó giảm theo quãng đường. (b) Dùng `theLuc` của v6 để kẹp tốc độ, không thêm gì. | (a) **Đường truy đã đo**: `giamTheLuc` (`tran.ts:981`) → `heSoTheLuc` (`sucManh.ts:90`) → `smCong/smThu.trungBinh` → `heSoTuongQuan` (`chuoiBong.ts:97`) → **số bước của `kq.cacHanhDong`** → số lần rút `rng` ở `tran.ts:1569` dịch → tỉ số đổi ở **mọi** mã. Và `PHIEN_BAN_ENGINE` của v6 phải tăng, làm `tuongThichEngine.test.ts` (584 dòng) đỏ. (b) `theLuc` v6 là **hằng trong suốt 3 pha của một phút** và chỉ nhảy bậc ở ranh giới phút — dùng nó kẹp tốc độ là **vỡ AC-40.9** (*"không nhảy bậc, ≤ 1 m/s giữa hai mốc"*) đúng ở mỗi phút. ⚠️ **Cái giá, nói thẳng:** ứng dụng có **hai con số thể lực** không bằng nhau. `theLuc` v6 nuôi **kiệt sức** (`moiKietSuc` → sự kiện `'kiet-suc'`, `tran.ts:1058`) và **kết cục**; `theLucCoHoc` nuôi **tốc độ** và **quãng đường**. Người đọc code phải biết điều đó, nên hai cái tên khác nhau rõ và mỗi file có một khối chú thích trỏ sang file kia. ✅ **Một chỗ cái giá ấy KHÔNG tới, và đã kiểm:** lớp vẽ có `doMetTuTheLuc` đọc `theLuc` của v6 (`src/ui/noiSuy.ts:85`), nhưng `viTriVe.ts:90-91` ghi rằng ở chế độ liên tục **bảy lớp của chế độ cổ điển đều tắt**, *"hệ số theo độ mệt"* trong đó. Nên **không** có hai câu chuyện mệt trên cùng một màn hình: ở chế độ liên tục màn hình chỉ thấy **một** — cái của `theLucCoHoc`, qua trần tốc độ. 🐞 **Và một câu trong bản nháp của plan này SAI, nên nó bị gỡ:** *"`theLuc` v6 vẫn nuôi thay người"* — không. `theLuc` **không xuất hiện trong một điều kiện nào** của `kiemTraCanThiep` (`tran.ts:1095-1113`); bốn điều kiện ở đó là còn người trên ghế, người ra đang trên sân, người vào đang trong dự bị, người vào chưa nhận thẻ đỏ. Thể lực không nuôi một quyết định thay người nào, vì **không có quyết định thay người nào** — xem **mục 10.3**. **Một chiều** vì thế đúng theo cấu trúc: với AC-40.12 ra khỏi phạm vi và chấn thương không rời sân (**D155**), không còn một đường nào từ `theLucCoHoc` về v6. |
| **D150** | Mục đích vào lô mốc bằng cách nào | **Một mảng `oMucDich: Int8Array`, 22 ô mỗi mốc.** | (a) Nới `STRIDE` 8 → 9. (b) Không ghi vào lô, tính lại ở lớp xuất. | (a) `120 × 26 × 4 = 12.480 byte` (**+12,5%**) so với `120 × 22 × 1 = 2.640 byte` (**+2,6%**), và nó bắt **ba trọng tài cộng quả bóng** mang một trường vô nghĩa. Nó còn chạm `TEN_O`, `ghiMoc`, `docMoc` — ba chỗ mà `loMoc.ts` tự ghi là *"đầu ra chỉ-ghi"*, nên nới stride là đổi hình dạng mà bốn file đang đọc. (b) Tính lại ở lớp xuất đòi **chạy lại cả vòng mốc**, và nó dựng **hai nguồn cho một câu trả lời** — đúng loại lỗi mà `oCuaNguoiTrenSan` vs `oCuaNguoiGiu` đang phải canh bằng một phép kiểm riêng. |
| **D151** | Mục đích vào tệp xuất ở đâu | **Một khoá tiêu đề THỨ BA của `KhoiMocMong` — `khoa_muc_dich`, đúng 22 cột nối SAU khối 25 ô người**, cộng bảng tra `ma_muc_dich` trong `dinh_dang`. Độ dài một hàng thành một mệnh đề kiểm được: `1 + 4 + 25×3 + 22 = 102`. | (a) Một khoá **thứ tư** của `KHOA_NGUOI` (`['x','y','huong_nguoi','muc_dich']`). (b) Chỉ điền `muc_dich` của **khung dày**. (c) Một **chuỗi** 22 chữ số mỗi hàng. (d) Gói 22 mã thành **hai số cơ số 6**. (e) Một khối gốc **thứ sáu**. | ⚠️ **(a) là phương án bản nháp của plan này đã chọn, và nó SAI ở một chỗ không phải về byte.** `KHOA_NGUOI` là khoá **theo ô**, và khối mỏng có **25 ô** — 22 cầu thủ **cộng ba trọng tài** (`tepXuat.ts:129`). Khoá thứ tư vì thế cấp **mã mục đích cho ba điểm trọng tài**: **19.320 ô** mang một giá trị **không tra được** về danh mục mục 3.1, nằm trong **chính tệp mà AC-45.6 dùng làm nguồn đo**. Nó còn đắt hơn: 50,00 byte/hàng so với 44,00, tức **+38.624 byte**. Một tệp nói dối về mình thì rẻ hay đắt đều không dùng được. (b) **Khung dày chỉ có ở tình huống quan trọng** — ca xấu là **23 tình huống / 1.013 khung** so với **6.440 hàng mỏng**; AC-41.2 đòi *"ở **mọi mốc**"*, nên khung dày **không thoả được** AC ấy. Hai khoá kia **vẫn** được điền, nhưng chúng là phần thêm. (c) Tiết kiệm **122.387 byte** nhưng **vỡ kiểu công khai** `hang: readonly (readonly number[])[]`, và kéo theo hai phép kiểm cộng phép tra cột theo tên. (d) Rẻ nhất (**+124.505 byte**) và **bất khả thi**: `6^22 ≈ 1,32 × 10^17` vượt `2^53 ≈ 9,01 × 10^15`, nên **một số `number` không chứa nổi 22 mã** — bác bằng số học, để không ai "tối ưu" sang nó về sau. (e) `tepXuat.ts` tự ghi *"**Năm khoá gốc**, và chỉ năm"*; khoá thứ sáu là đổi hình dạng mà AC-45.5 đã đóng. **Giá của phương án đã chọn, đo chứ không ước:** 22 cột × 2,00 byte = **44,00 byte/hàng**; `6.440 × 44 + 27` byte khoá tiêu đề = **+283.387 byte**; ca xấu `5.332.957 → 5.616.344` = **51,06%** của trần 11.000.000 (trước: 48,48%). Khối mỏng `2.693.890 → 2.977.277` (+10,5%). **Kết luận một câu: mục đích ở mọi mốc tốn 2,58 điểm phần trăm của một ngưỡng còn dư 48,9 điểm. Không có vấn đề kích thước nào để giải.** |
| **D161** | ❗ **Nhịp tính KÈM NGƯỜI — đây là chỗ tiền thật nằm, và bản nháp của plan này không có một chữ về nó** | **Phép PHÂN CÔNG ai kèm ai chạy mỗi lần BÓNG ĐỔI CHỦ; ĐÍCH của người kèm đọc lại mỗi mốc.** | Phân công lại mỗi mốc, đúng như mọi thứ khác trong vòng mốc. | **Đo:** tìm đối thủ gần nhất cho 22 người là `22 × 11 = 242` lần `hypot` **mỗi mốc**; × 6.440 mốc = **1.558.480 hypot** một trận = **31,03 ms** — tức **73,3%** của toàn bộ 42,35 ms mà spec 009 thêm vào. (So sánh: cả `tachChen` trên đúng 6.440 mốc ấy là 41,69 ms.) Phân công theo **lần bóng đổi chủ** thay vì theo mốc: một pha là 40 bước (`dienPha.ts` `BUOC_MOI_CHUOI = 40`), 3 pha/phút × 99 phút = **297** lần tính thay vì 6.440 → `31,03 × 297/6.440 =` **1,43 ms**, **tiết kiệm 29,6 ms**. Đó là **5,4 lần** nhiều hơn mức tối đa mà AC-41.19 có thể mua, và AC-41.19 mua **0** (**D153**). ✅ **Và nó không mất một AC nào:** AC-41.15 đòi khoảng cách tới người cầm bóng **giảm đơn điệu qua các mốc** — thứ ấy cần **đích** cập nhật mỗi mốc (đọc chỗ người bị kèm đang đứng: **O(1)** mỗi người kèm), **không** cần phân công lại. Và người cầm bóng chỉ đổi khi bóng đổi chủ, nên phân công theo nhịp ấy là nhịp **đúng về nghĩa**, không phải một phép xấp xỉ. |
| **D162** | Số phiên bản **tệp xuất** | **`PHIEN_BAN_TEP` 1 → 2.** | Giữ 1, vì nội dung mới chỉ là "thêm thông tin". | `tepXuat.ts:54` mang hợp đồng viết bằng chữ: *"Phiên bản định dạng tệp xuất. **Tăng khi hình dạng đổi**, không khi nội dung đổi."* **D151** đổi hình dạng — một khoá tiêu đề mới và độ dài mỗi hàng từ **80 lên 102** số — nên bump là đúng hợp đồng, không phải một lựa chọn. ⚠️ **Và đây là chỗ dễ lẫn nhất của cả plan, nên nói thẳng: HAI số phiên bản, HAI nghĩa, và spec 009 bump MỘT.** `PHIEN_BAN_TEP` bump vì tệp xuất là **đường một chiều** — không có nút đấu lại nào để tước, không có đường nhập nào đọc nó. `PHIEN_BAN_ENGINE_LIEN_TUC` **không** bump (**D148**) vì bản ghi trận **có** nút đấu lại, và `matchRepo.ts:246` so bằng `!==`. |
| **D165** | ❗ **Hai bảng tỉ lệ của `viTriMet.ts` là nguyên nhân SỐ HỌC của việc ba AC khối không đạt — nên chúng phải đổi, không chỉ `phanDichCuaO`** | **Thay cả `TI_LE_DAI_MET` và `TI_LE_COT_MET` bằng một hình khối ĐỌC TRẠNG THÁI** (`hinhKhoi`): tâm dọc, tâm ngang, dải dọc, dải ngang — bốn đại lượng là **hàm của** bóng, quyền sở hữu, phút và hiệu số. | (a) Chỉ thay `phanDichCuaO`, giữ hai bảng tỉ lệ (phương án bản nháp của plan này ghi). (b) Nén bằng cách nhân toàn bộ toạ độ dọc với một hệ số. | ⚠️ **(a) bất khả thi, và đây là phép tính:** `TI_LE_DAI_MET × DAI_SAN(105)` cho tâm bốn dải **10,5 / 36,75 / 68,25 / 94,5**; trừ `LUI_VE_SAN_MINH = 6` còn **4,5 / 30,75 / 62,25 / 88,5**. Mười người ngoài thủ môn của một 4-4-2 nằm ở dải 1–2–3, tức trải **30,75 → 88,5 = 57,75 m** — so với **30–40 m** của AC-40.1 là **vượt trần 44%**. Và bề ngang `(0,78 − 0,22) × 68 =` **38,08 m** là một **hằng số không đọc ai**: nó tình cờ nằm trong dải 35–45 m của AC-40.2, nhưng **AC-40.5** đòi bề ngang khi có bóng **lớn hơn ≥ 5 m** so với khi không có bóng, và hiệu của một hằng số với chính nó là **0**. Nên hai AC ấy không đạt được **dù `phanDichCuaO` có là gì**. (b) Nhân toàn cục dời **cả tâm** về một đầu sân, nên thủ môn ra khỏi vòng cấm hoặc tiền đạo tụt về giữa sân — và nó phá `kepDichThuMon` ở đúng chỗ **AC-30.7 của spec 005** canh. **Và một bằng chứng thứ ba, độc lập với hai cái trên:** quãng đường. Với mô hình một hệ số, quãng một người đi là xấp xỉ `p ×` quãng bóng, và quãng bóng đo được là **14,88 km** một trận. Nên **AC-40.10** (9–12 km) đòi `p ≥ 0,605`; nhưng ở `p` ấy trần bề ngang của khối là `68 × (1 − 0,605) =` **26,9 m**, **dưới sàn 35 m** của AC-40.2. Hai AC ấy **không cùng đúng được** trong mô hình một hệ số — ở bất kỳ giá trị `p` nào. Trong mô hình mới, quãng đường đến từ **chuyển động có mục đích** (chạy chỗ, lùi khối, kèm người), không từ một phần quãng bóng, nên hai AC thôi tranh nhau một tham số. 📌 Lưới 12 vùng **vẫn** là đơn vị quyết định của v6 (giả định mục 10 của spec); thứ đổi là **cách quy một vùng ra mét**, không phải lưới. |
| **D152** | Mục đích được **phân công cho cả đội**, không chọn cho từng người | **`phanMucDich(boiCanhDoi) → MucDich[11]`** — một phép phân công, chạy tối đa một lần mỗi 0,5 giây mỗi bên. | Mười một lời gọi độc lập `chonMucDich(nguoi, boiCanh)`. | Ba AC và hai trường hợp biên đòi một tính chất của **tập hợp**, không của cá nhân: ít nhất một người kèm người cầm bóng (**AC-41.14**), **không hai người kèm cùng một đối thủ** (mục 6), **chỉ một người** đi vào một khoảng trống (mục 6). Mười một quyết định độc lập không thoả được chúng, và mọi cách vá sau đó là dựng lại một phép phân công bằng đường vòng. 📌 *"Mỗi cầu thủ có suy nghĩ riêng"* **vẫn đúng**: mỗi người nhận mục đích riêng và đích riêng; thứ ở cấp đội là **việc chia vai**, đúng như một đội bóng thật. |
| **D153** | AC-41.19 mua được bao nhiêu ngân sách — **đúng 0,00 ms**, và nói ra bằng số | **Thực thi cổng 0,5 giây đúng như AC viết, và ghi vào plan rằng nó tiết kiệm KHÔNG GÌ.** | Trình bày AC-41.19 như cách giải quyết việc vượt ngân sách. | **Không có bước tích phân 0,5 giây nào trong mã sản phẩm.** Phép bước cơ học sống **hoàn toàn** bên trong `thucTheTaiMoc`, và `dt` của nó là `(chiSoMoc − mocDaGhiTruoc) × DT_MOC` (`tranLienTuc.ts:676-682`) — **1 giây** ở phần thường, **0,5 giây** trong cửa sổ dày. Khối chú thích ở `moc.ts` mô tả một lưới tích phân 120 bước/phút, nhưng đó là **ý định thiết kế**, không phải nhịp gọi. **Đo:** 6.440 lần gọi một trận 99 phút; trần của AC-41.19 là `99 × 120 = 11.880`, tức chỗ gọi đang ở **54,2%** trần. Chẻ ra: 1.013 mốc dày cách 0,5 s (nhịp **bằng đúng** trần) và 5.427 mốc thường cách 1 s (**nửa** trần). Nên AC-41.19 **cấm đúng 0 trong 6.440 lần chọn**. ⚠️ Và kể cả **tắt hẳn** việc chọn mục đích cũng chỉ bớt **5,43 của 42,35 ms** thêm — tiền thật nằm ở **kèm người** (**D161**). Nói ra bằng số vì nhật ký làm rõ mục 11 đã bán AC-41.19 như cách giữ ngân sách, và nó **không giữ được một miligiây nào**. |
| **D154** | AC-41.15 *"dưới 2 m"* so với `tachChen` giữ sàn **2,0 m** | **Giữ nguyên AC, khai cách đọc ra mặt: nó thoả qua nhánh thứ hai — *"hoặc cho tới khi bóng đổi chủ"*.** | (a) Hạ `BAN_KINH_TRANH`. (b) Miễn người kèm khỏi `tachChen`. (c) Sửa lời AC. | `coHoc.ts:555` đặt `BAN_KINH_TRANH = 2.0` và `tachChen` đẩy mọi cặp về ≥ 2,0 m. ⚠️ **Nhưng nó là NỖ LỰC TỐT NHẤT, không phải một bất biến:** `SO_VONG_TACH = 24` (`coHoc.ts:575`) là trần số vòng, và khi hết vòng mà còn chèn thì hàm **trả về trạng thái còn chèn** — không ném lỗi, không báo gì (`coHoc.ts:617-648`). Nên cách nói đúng không phải *"dưới 2 m là bất khả thi"* mà: **nhánh dưới 2 m KHÔNG ĐƯỢC NHẮM TỚI**, và nếu nó xảy ra thì đó là `tachChen` **không hội tụ** — một lỗi, không phải một hành vi. (a) Hạ nó là mở lại *"bị đè lên nhau"* — câu người dùng nói ở T760, và T814 đã trả bằng một phép đo. (b) Miễn một người khỏi `tachChen` là mở đúng một lỗ cho hai hình vẽ chồng khít, và phép đo *"không hai người chồng nhau"* của spec 007 **phải còn đúng** theo mục 6 của spec. (c) Spec đã `Clarified`; sửa lời AC bây giờ là sửa một hợp đồng người dùng đã chốt. 🐞 **SỬA 2026-12-01 (T866, D187): con số "2,0 m" của mục này nay LẠC HẬU, và lý lẽ MẠNH LÊN chứ không vỡ.** `SAN_GIAN_NGUOI` đi **2,0 → 3,1** (T860, D179) rồi **3,1 → 3,8** (T865, D185), nên nhánh *"dưới 2 m"* đi từ *"không được nhắm tới"* sang **"không thể xảy ra"**: một người kèm không vào được 2 m dù anh ta làm gì. 📊 **Đo thật, 10 mã:** `doanDuoi2m` = **0**, và người kèm gần nhất cả trận cách người cầm bóng **3,7902 m** — tức **đúng sàn**, không một mốc nào dưới. Nên AC thoả qua nhánh thứ hai **theo cấu trúc**, không theo một tỉ lệ. ⚠️ Và phép đo **đơn điệu** của T866 vì thế đo trên **toàn** đoạn kèm: điều kiện *"thôi đòi đơn điệu khi đã dưới 2 m"* **không bao giờ** kích hoạt. **Đọc đúng:** khoảng cách giảm **đơn điệu** tới sàn, và bóng đổi chủ mỗi ~20 giây, nên nhánh *"hoặc"* là một nhánh **thật**, không phải một lối thoát. Phép kiểm đo **tính đơn điệu**, không đo việc xuống dưới 2 m. |
| **D155** | Chấn thương: v6 **không có** khái niệm ấy | **Chấn thương là một trạng thái CƠ HỌC trong trận: thể lực cơ học sụt mạnh, người ấy chạy chậm — nhưng KHÔNG rời sân và KHÔNG sinh một sự kiện nào.** | (a) Chấn thương làm người rời sân. (b) Chấn thương sinh một dòng sự kiện. | Đo được: `grep 'chanThuong|chan-thuong|injur'` trên cả `src/` trả **0 kết quả** — v6 không có chấn thương, và chỉ **hai** lý do khiến người rời sân: thẻ đỏ và thay người do **người dùng**. (a) và (b) đều **thêm vào dòng sự kiện**, tức vỡ lời hứa nền ở đúng chỗ dễ vỡ nhất. ⚠️ **Cái giá, nói thẳng:** đây là chấn thương **không ai được nghỉ** — người bị chấn thương đi khập khiễng tới hết trận trừ khi người dùng tự thay anh ta ra. Nó yếu hơn nghĩa thông thường của chữ "chấn thương". Nhưng hai AC chỉ đòi đúng hai điều: trung bình 0–1 mỗi trận (**AC-40.14**) và **không ghi gì vào hồ sơ cầu thủ** (**AC-40.15**) — cả hai đạt, và AC-40.15 đạt **theo cấu trúc** vì không có đường nào từ `TrangThaiLienTuc` tới hồ sơ. |
| **D156** | Công thức "chọn vị trí" của thủ môn lấy chỉ số nào | **`phan-xa` + `bat-bong` + `quyet-doan`** — ba chỉ số **thủ môn thật sự có**. | `phan-xa` + `doc-tinh-huong`, đúng ví dụ spec nêu. | 🐞 **Ví dụ trong spec dùng một chỉ số thủ môn KHÔNG CÓ.** `attributes.ts:42-51` liệt 8 chỉ số chung mà thủ môn điền, và `doc-tinh-huong` **không** trong đó (cả `nhan-quan` cũng không). Chỉ số không điền rơi về giá trị lui ở `sucManh.ts:66`, nên công thức theo ví dụ của spec sẽ cho **mọi thủ môn một con số giống nhau** — tức AC-40.17 (*"hai thủ môn chỉ số khác nhau → đứng chỗ khác nhau"*) **đỏ**. Ba chỉ số đã chọn đều nằm trong danh sách thủ môn điền. 📌 Spec chỉ ràng *"suy ra từ các chỉ số đã có, theo một công thức ghi trong spec"*; phần trong ngoặc là **ví dụ**, không phải hợp đồng. |
| **D157** | Công thức "độ mạo hiểm" lấy chỉ số nào | **`nhan-quan` + `quyet-doan`.** | `nhan-quan` + *"bình tĩnh"*, đúng ví dụ spec nêu. | 🐞 **Chỉ số *"bình tĩnh"* KHÔNG TỒN TẠI.** Bộ chỉ số có đúng **15 + 3** mã (`types.ts:58-76`); nhóm `tinh-than` chỉ có **hai** mã: `nhan-quan` và `quyet-doan`. Không mã nào mang nghĩa composure. Thêm một chỉ số mới là chạm `types.ts`, `attributes.ts`, `completeness.ts`, `generator.ts`, `roles.ts`, `backupSchema.ts`, `BangChiSo.tsx` và **hai** file ngôn ngữ, cộng **di trú hồ sơ đã lưu** — và spec đã đặt *"Chỉ số mới cho cầu thủ"* vào **Non-goals**, lý do nguyên văn: *"thêm một chỉ số là bắt người dùng nhập lại cho mọi cầu thủ đã có"*. |
| **D158** | Hai công thức ấy **ghi ở đâu** | **Ghi ở `plan.md` mục 4**, và đọc *"một công thức ghi trong spec"* là *"ghi trong tài liệu đặc tả, không phát minh trong code"*. | Ghi công thức vào `spec.md`. | AC-40.17 và AC-41.22 nói *"theo một công thức ghi trong spec"*. Nhưng một công thức là **HOW**, và `spec.md` mở đầu bằng đúng một dòng cấm: *"Mọi chi tiết kỹ thuật thuộc về `plan.md`"*. Hai câu không cùng đúng được. **Điều AC bảo vệ** là: không có con số phép thuật nấp trong code, và **không thêm một ô nhập nào** — cả hai đạt khi công thức nằm ở `plan.md` mục 4 và có phép kiểm. Khai cách đọc ra mặt thay vì lặng lẽ chọn một bên. |
| **D166** | ❓ **AC-40.18 nói *"cùng mã trận ở thời tiết mát"*, nhưng thời tiết là HÀM THUẦN của mã trận và danh mục KHÔNG CÓ kiểu `'mát'`** | **Hai việc, cả hai khai ra mặt:** (1) *"mát"* đọc là **`'am'`** — kiểu ôn hoà nhất trong danh mục, và nó là **định nghĩa của plan**, không phải của spec; (2) phép kiểm **giữ `maTran` rồi thay `dieuKien` bằng tay** khi dựng `TrangThaiLienTuc`, thay vì đi qua `taoTranLienTuc`. | (a) Thêm kiểu `'mat'` vào `ThoiTiet`. (b) So hai **mã trận khác nhau** rồi gọi đó là so thời tiết. | `dieuKienTuMaTran` (`dieuKien.ts:154`) **không nhận `Rng`, không nhận tuỳ chọn** — thời tiết suy ra tất định từ mã trận, nên *"cùng mã trận với hai thời tiết"* **không có đường nào dựng qua đường thường**. Danh mục là `'nong' \| 'kho' \| 'am' \| 'mua' \| 'mua-to'`; **không có `'mat'`**. (a) Thêm một kiểu là đổi `TRONG_SO_THOI_TIET` (tổng phải bằng 1) và `MA_SAT_LAN_SET`, tức **đổi vật lý bóng của mọi trận** — một đường vỡ lời hứa nền ở chỗ không ai ngờ. (b) Hai mã khác nhau khác **mọi thứ**, nên nó đo thời tiết **cộng** tất cả phần còn lại; đó là một phép đo không kết luận được gì. ⚠️ Việc `'am'` là *"mát"* là **một quyết định của plan**: nếu người dùng muốn nghĩa khác thì đây là chỗ sửa, và nó ở **mục 10** chứ không nằm im trong code. |
| **D167** | ❗ **Không trận nào dài 90 phút — đo 10 mã: 94–99** | **Đọc *"trận 90 phút"* là *"trận đủ độ dài"*** (90 phút chính thức **cộng bù giờ**, tức `tongPhutTran`), và ***"15 phút cuối"* là 15 phút cuối của độ dài THẬT** — bắt đầu ở `tongPhutTran − 15`, tức phút **79–84**, không phải 75. | (a) Đo đúng chữ: chỉ trận dài **đúng** 90 phút. (b) Đổi *"15 phút cuối"* thành *"từ phút 75"*. | (a) **Tập rỗng**: `tongPhutTran` cộng bù giờ nên không mã nào cho đúng 90. Một AC đo trên tập rỗng là một AC **xanh mà không đo gì** — đúng loại lỗi mà quy ước `CHỐNG RỖNG` 37 lần của repo tồn tại để chặn, và nó đã bắt được **bốn** lần trong dự án này. (b) *"Từ phút 75"* cho **19–24 phút** thay vì 15, nên nó đổi **nghĩa** của AC-40.16 chứ không làm rõ. 📌 Cách đọc đã chọn giữ **dải 9–12 km** gắn với một trận đủ độ dài — đúng ý của AC-40.10, vốn tự mang một ⏳ nói dải ấy là **hàm của** phân bổ cường độ mà spec 010 sở hữu. |
| **D168** | ❗ ***"Người không tham gia"* của AC-41.6 chưa ai định nghĩa, và mẫu số đổi thì ngưỡng đổi nghĩa** | ***"Không tham gia"* = mọi ô người KHÔNG phải người đang chạm bóng ở mốc ấy** (tức `nguoi_giu` của mốc), đo trên **cả hai đội**. Nền tương ứng được **đo lại ở lát 0** và ghi vào plan. | (a) Để nguyên, dùng nền 28,2% của spec 007. (b) Đo trên cả 22 người không loại ai. | AC-41.6 đòi *"dưới 10%"* và spec nêu nền **28,2%**, nhưng đo trên **cả 22 người** cho **66,08%** — hai con số cách nhau **2,3 lần**, và chênh lệch ấy **hoàn toàn** là chuyện mẫu số. (a) Không dùng được: nền 28,2% của spec 007 không kèm định nghĩa, nên không ai dựng lại được phép đo ấy. (b) Gộp cả người đang chạm bóng vào mẫu số là tính một người **đang làm việc** vào tỉ lệ *"không làm gì"*. ⚠️ **Và hệ quả phải nói ra:** nếu nền thật là 66,08% thay vì 28,2% thì **AC-41.6 khó hơn hẳn** so với lúc người dùng chốt nó — từ *"giảm 2,8 lần"* thành *"giảm 6,6 lần"*. Đó là **một con số cho người dùng biết**, không phải một chỗ tự nới ngưỡng 10%. |
| **D169** | ❗ **Món nợ cơ học canh bằng TỈ LỆ kèm mẫu số, không bằng số đếm — và sáu con số cũ KHÔNG dùng được làm nền** | **`T820` đo và ghi `số vi phạm / tổng mẫu` cho từng vế trên mười mã cố định**, cả tử và mẫu. Sáu con số của bản trước bị khai là **không phải nền**. | (a) Giữ sáu con số làm nền, đúng như bản trước của plan này và `tasks.md` T820 ghi. (b) Bỏ hẳn gate nợ cơ học. | 🐞 **Đây là lỗi của chính plan này, `/analyze` ngày 2026-11-28 tìm ra.** Sáu con số `249+104 / 23+3 / 62+312 / 1 / 280+144 / 22` đến từ **hai phép đo khác cỡ mẫu**: năm con số từ bảng nợ **T742** của spec 007 (`specs/007/spec.md:611`, mẫu 1.508.250 cho AC-38.1) và **một** con số — `280+144` của AC-38.6 — đo trên **MỘT** mã, từ `T816`. Bằng chứng hệ số: `soMau['AC-38.10(c)']` là **11.958** một mã so với **120.660** ở T742 ⇒ T742 đo **~10 mã**; còn `280+144 = 424` đúng là **424 trong 450** vi phạm của một mã. (a) làm gate vỡ **hai chiều**: AC-38.1 đo được **8+1** một mã nên ngưỡng 249 cho nợ **tăng gấp ba** vẫn xanh (**cổng chết**), còn AC-38.6 trên 10 mã sẽ ra ~**2.800+1.440** nên đòi *"khớp 280+144"* là **đỏ vì cỡ mẫu**, chặn mọi task. Và mẫu số tự nó đã dịch: `soMau['AC-38.4(lùi)']` đi từ **180 xuống 21** một mã. (b) bỏ gate là bỏ lưới duy nhất canh *"nợ không tệ đi"* — một **điều kiện ra** của `spec.md` mục 8. 📌 `doCoHoc` **đã** trả `soMau` theo từng vế, nên tỉ lệ tính được **không cần hạ tầng mới**: cái thiếu chỉ là plan đã không dùng nó. 🐞 **Một phép đếm sai trong chính D169, `/implement` tìm ra 2026-11-29:** *"sáu vế"* là **sáu AC** nhưng **MƯỜI MỘT vế** trong `CAC_VE` (`doCoHoc.ts:86-104`) — AC-38.1, 38.2, 38.3, 38.4 và 38.6 mỗi cái có **hai** vế, chỉ AC-38.11 có một. Đếm theo AC là đúng cái bẫy mà `CAC_VE` đã phải tách vế ra để tránh (`doCoHoc.ts:79-85`). Cổng canh **cả 11 tỉ lệ**. ⚠️ Và một điều không ai nói ra: `AC-38.4(lùi)` có **`soMau = 0`** ở mã `M4T7K1XQ9B`, nên phép chống rỗng chỉ đặt được trên **TỔNG** 10 mã — một vòng lặp đòi "mỗi vế có mẫu ở mỗi mã" sẽ đỏ vì **chọn mã**, không vì hồi quy. Cộng dồn tử và mẫu rồi mới chia, đúng nghĩa tỉ lệ. |
| **D170** | ❗ **AC-41.9 KHÔNG đúng sẵn — và nó phải được dựng, không được tick** | **Trong một đoạn `'re-bong'`, quả bóng ĐI THEO NGƯỜI:** vị trí bóng dẫn xuất từ vị trí người dẫn, lệch nhiều nhất `TAM_CHAM_BONG`; còn **đích của người dẫn** là điểm đến của đoạn. | (a) Khai *"đã đúng từ T816"* — đúng như bảng phủ AC của bản trước ghi. (b) Loại `'re-bong'` khỏi `dangBay` để người dẫn lấy bóng làm đích. | 🐞 **(a) sai theo cấu trúc, truy được từng bước:** `cacDiemCuaPha` (`tranLienTuc.ts:288`) quy **mọi** hành động — `'re-bong'` trong đó — thành một điểm vùng, và `moTaDoanTaiBuoc` trả một đoạn `c${i}` cho **mọi** hành động bất kể `loai`. Nên một đoạn dẫn bóng có `quang > 0` ⇒ `dangBay = true` ⇒ `giuThucSu = KHONG_AI_GIU` ⇒ người dẫn **rơi về `dichNguoiKhongBong`**, tức **đi về chỗ đứng sơ đồ trong khi quả bóng đi**. Khoảng cách người–bóng khi ấy không có trần nào. (b) đỡ hơn nhưng **không** bảo đảm: tốc độ của đoạn **không bị** trần tốc độ của người, nên quả bóng vẫn **vượt** anh ta và khoảng cách vẫn qua 2 m. Phương án đã chọn làm AC-41.9 đúng **theo cấu trúc**, và nó đúng nguyên văn điều người dùng yêu cầu: *"dẫn bóng thì bóng sẽ đi theo người"*. ⚠️ **Cái giá, phải đo chứ không đoán:** tốc độ bóng trong pha dẫn nay bị kẹp bởi trần tốc độ **của người** (6,4–8,6 m/s, thấp hơn khi mệt) thay vì tốc độ của đoạn, nên nó **có thể** chạm vế dải tốc độ của **AC-38.6** — `T858` phải kiểm vế ấy có lọc theo loại hành động không, và **báo số**. Và `dangBay` còn nuôi hai thứ khác: neo trọng tài (`neoTrongTai`) và `duongChuyen` của AC-38.10(b) — cả hai đổi nghĩa cho pha dẫn, theo chiều **đúng hơn** (trọng tài bám quả bóng đang được dẫn, không bám một điểm đến xa). |
| **D171** | **Ai sở hữu việc ghim lại các con số tuyệt đối của `doCoHoc.test.ts`** | **Một task riêng ở lát 0 (`T857`), đi NGAY SAU `T820`.** Nó phân loại từng `toBe`: vế nào là **ngưỡng nợ** thì thành `toBeLessThanOrEqual` trên **tỉ lệ**; vế nào là **số mẫu** thì ghim lại con số mới kèm lý do. | (a) Để mỗi task tự ghim lại phần nó làm đỏ. (b) Nới hết thành `toBeGreaterThan(0)`. | 🐞 **Không task nào sở hữu việc này trong bản trước, và đó là một lỗ thật:** `doCoHoc.test.ts` ghim **bằng đẳng thức tuyệt đối** hàng chục con số đo trên **một** mã (`:129`, `:130`, `:248`, `:335`, `:374`-`:377`…). **D165** đổi hai bảng tỉ lệ, **D152** đổi đích của 22 người, `T838` hạ trần tốc độ — cả ba dời vị trí **từng mốc**, nên các `toBe` ấy đỏ. (a) rải việc ấy ra bảy lát: mỗi lát ghim lại một phần, nên **không lát nào** biết con số cuối là gì, và người đọc sau không phân biệt được *"ghim lại vì mô hình đổi"* với *"ghim lại vì nợ xấu đi"*. (b) là bỏ gate: `toBeGreaterThan(0)` xanh với mọi mức nợ. 📌 Task này đi **trước** mọi lát sửa hành vi, cùng lý lẽ của cả lát 0: một thước ghim lại **sau** khi sửa là một thước đo chính thứ mình vừa sửa. |
| **D172** | ❗ **`giaTriChiSo` nằm trong file mà cổng RA số 5 đòi diff RỖNG — và hai công thức của mục 4.5 cần nó** | **Cổng RA số 5 có ĐÚNG MỘT ngoại lệ, bị chặn ở một dòng, kiểm được bằng máy:** thêm từ khoá `export` vào `function giaTriChiSo` (`sucManh.ts:66`). Nó do **một task riêng ở lát 0 (`T859`)** sở hữu, không do task nào cần nó. | (a) Viết lại phép đọc chỉ số trong `mucDich.ts`. (b) Dời `giaTriChiSo` sang một module mới rồi cho `sucManh.ts` nhập lại. (c) Để `tranLienTuc.ts` đọc chỉ số rồi truyền số đã chuẩn hoá vào. | 🐞 **Bản trước kẹp T840 và T845 giữa hai điều kiện không cùng thoả được:** mục 4.5 nói *"chúng rơi về giá trị lui (`sucManh.ts:66`)"*, mà `giaTriChiSo` **không được xuất** (`grep` cho đúng hai dòng, cả hai trong `sucManh.ts`), trong khi cổng RA số 5 đòi `git diff --stat src/engine/sucManh.ts` **rỗng** ở **mọi** task. (a) nhân bản hai thứ, và cái thứ hai mới là chỗ trôi: tập chỉ số thủ môn (`CHI_SO_THU_MON`) và **giá trị lui**. Repo đã có **hai quy ước lui khác nhau** — `sucManh.ts` lui về `CHI_SO_MIN`, còn `coHoc.ts` lui về **giữa dải** (`tocDoToiDa(undefined) === tocDoToiDa(10)`) — nên một bản thứ ba là một chỗ nữa để chọn sai. (b) và (c) **vẫn** sửa `sucManh.ts` hoặc đẩy cùng việc ấy sang `tranLienTuc.ts`. ⚠️ **Nói thẳng: đây là tôi NỚI một cổng do chính tôi viết, và việc ấy phải thấy được.** Lý lẽ để nới là lý lẽ của **D163**: cổng ấy gác **đường kết cục**, và thêm `export` **không đổi một phép tính nào** — nó chỉ mở một phép **đọc một chiều**, đúng thứ D163 nói là an toàn. Lý lẽ để **không** nới cũng thật: một cổng có ngoại lệ là một cổng dễ có ngoại lệ thứ hai (**R81**). Nên ngoại lệ này **ghi rõ diff mong đợi từng ký tự**: `git diff -U0 src/engine/sucManh.ts`, **sau khi loại hai dòng đầu tệp `--- a/…` và `+++ b/…`**, phải cho **đúng hai** dòng `+`/`-`, và dòng `+` phải bằng dòng `-` cộng đúng bảy ký tự `export `. 🐞 Bản đầu của câu này thiếu mệnh đề loại-hai-dòng-đầu, nên phép kiểm **không bao giờ xanh** — `T859` tìm ra khi chạy thật. Mọi thứ khác là một task phải lùi. |
| **D173** | **AC-41.6 đo *"đứng im"* bằng đại lượng nào — và `NGUONG_DUNG_YEN` ĐÃ TỒN TẠI** | **Dùng lại `NGUONG_DUNG_YEN = 0.3` (`tepXuat.ts:97`), ngưỡng TỐC ĐỘ m/s.** Mệnh đề: một lượt là *"đứng im"* khi tốc độ của ô người ấy `< NGUONG_DUNG_YEN`. ✅ **Người dùng chốt 2026-11-29.** | (a) `NGUONG_DUNG_YEN_MET = 10 ** −SO_LE_MET = 0,01` m, đo **dịch chuyển** — đúng nghĩa chữ *"hoàn toàn"*, và dẫn xuất từ độ phân giải của tệp. (b) Một con số tròn tự chọn (0,05 / 0,1 m). (c) Đòi `Δ === 0` đúng bằng không. | 🐞 **Bản đầu của D173 (ngày 2026-11-28) chọn (a), và nó BỎ SÓT một hằng số đang chạy.** `NGUONG_DUNG_YEN = 0.3` có ở `tepXuat.ts:97`, là ngưỡng **tốc độ**, và `trangThaiCuaNguoi` (`tepXuat.ts:221`) dùng nó để gọi một người là `dung_yen` trong **chính dữ liệu trận mà bộ đo đọc**. Đặt thêm `NGUONG_DUNG_YEN_MET` là dựng **hai cái tên cách nhau bốn ký tự cho hai đại lượng khác nhau** — đúng cái bẫy trôi mà repo đã bắt bốn lần. (b) là một con số không ai đo; (c) đúng về số học nhưng dễ vỡ vì làm tròn float. 📌 **Cái giá của phương án đã chọn, người dùng nhận trước khi chốt:** nó **khó hơn** (a) — một người đi 0,2 m/s bị tính là đứng im, nên tỉ lệ nền **cao hơn**. Đổi lại nó đo đúng thứ người dùng phàn nàn (*"trông như"* đứng im) và **không thêm một cái tên nào**. ⚠️ **Không lẫn với 0,2 m của AC-41.4**: con số ấy lọc **ý nghĩa hướng** của một vectơ, không đo đứng yên. ⚠️ **Nền 28,2% KHÔNG dùng được** — nó đo bằng một đại lượng không ai ghi lại; `T823` đo lại bằng đúng định nghĩa này. |
| **D178** | ❗ **Ngân sách hiệu năng của chế độ liên tục — mục 10.4 ĐÃ ĐƯỢC TRẢ LỜI** | **3.000 ms một trận** (*"một trận xem được"*, hiến pháp mục 3). ✅ **Người dùng chốt 2026-11-29**, sau khi `/implement` đo lại nền. Nền thật **173,38 ms** ⇒ **dư 17,3 lần**. | (a) Giữ **78,95 ms** làm ngân sách ⇒ chế độ liên tục nợ **×2,2** trước khi spec 009 thêm một dòng, và spec 009 phải **tối ưu** chứ không chỉ thêm. (b) Hoãn tới `T853` như plan đã xếp. | 🐞 **Cái vỡ không phải một con số, mà là TIỀN ĐỀ — và tiền đề ấy không cần phép đo nào để bác.** Câu *"đã vượt trước khi spec này bắt đầu"* (`spec.md` mục 7) so chế độ liên tục với 78,95 ms, con số **suy ra** từ *"380 trận dưới 30 giây"* — một yêu cầu của **mùa giải**. Mùa giải chạy **v6**: `8,13 × 380 = 3,1 giây`, dư **9,7 lần**. Nên 78,95 ms **buộc v6**, không buộc chế độ liên tục, và ở 104,48 ms chế độ liên tục dư **28,7 lần** trần 3.000 ms. ⚠️ **Hai lời bác SAI phải ghi lại, vì cả hai là cùng một lỗi: đo mà không ghi điều kiện đo.** **(a)** Lượt thẩm đối kháng của `T819` khai *"~2,5 giây một trận, lệch nền 20 lần"* — sai, nó đo khi **mười agent giành CPU**. **(b)** Lượt `/implement` đầu tiên khai rằng **110,84 ms của bảng Nền đo *"thấp hơn thực tế ×1,56"*** và viết câu ấy vào cả ba tài liệu — **cũng sai**: con số của plan **tái lập được**, chỉ là nó được đo bằng một **công cụ khác**. Cùng mã, cùng 10 mã trận, cùng một lượt làm nóng: **trong `vitest`** cho `8,13 / 104,48 / 131,87 ms`, qua **`vite-node`** cho `13,48 / 173,38 / 369,91 ms` — lệch **×1,66** cho trận liên tục và **×2,80** cho `dungTepXuat`. 📌 **Luật ghi lại, và nó là thứ đáng giá nhất của cả lượt này:** một nền hiệu năng **phải ghi kèm công cụ đo**, nếu không nó không so được với chính nó. Bộ kiểm sống trong `vitest`, nên `vitest` là công cụ đúng, và `T852` phải đo bằng nó. 📌 **AC-41.19 ở lại nhưng lý do đổi:** nó được chốt như một khoản tiết kiệm; **D153** đã đo và nó mua **0,00 ms**. Nay nó ở lại vì nó **đúng về nghĩa**. Một AC đúng vì lý do khác với lý do nó được viết ra thì phải nói ra. |
| **D179** | ❗ **AC-40.1 của spec 009 và AC-49.6 của spec 011 CHỐNG NHAU — hai con số người dùng đã chốt** | **Một hằng số RIÊNG cho sàn giãn người: `SAN_GIAN_NGUOI` > 3,01 m, dùng CHỈ trong `tachChen`.** `BAN_KINH_TRANH = 2,0` m **không đổi**. ✅ **Người dùng chốt 2026-11-30.** | (a) Để `batBienSaBan.test.ts` đỏ, người dùng phán ở `T831`. (b) Nạy khối rộng lại ⇒ **bỏ AC-40.1**, cái AC vừa đạt lần đầu. (c) Nới ngưỡng **1%** của AC-49.6. (d) Nâng thẳng `BAN_KINH_TRANH` lên 3,1 m. | 🐞 **Mâu thuẫn là THẬT, và nó không phải chuyện kèm người.** AC-40.1 đòi khối dọc **30–40 m** (hôm nay 44,80 m), còn thứ từng chữa được AC-49.6 ở `T814` chính là **giãn chỗ đứng ra 6,0 m** — người dùng chọn 6,0 m thay vì 3,5 m **bằng mắt**, vì ở 3,5 m họ thấy *"11 cặp khiêu vũ"*. Hai yêu cầu kéo ngược nhau **theo cấu trúc**. Số đo: cặp không phân biệt được đi **0,041% → 1,7786%** (sân 2D) / **1,8494%** (sa bàn), vượt ngưỡng **hợp đồng 1%**. ❗ **Gỡ HẲN vai `kem-nguoi` chỉ về 1,4035%**, nên kèm người giải thích ~0,38 trong 1,74 điểm vượt — **cái chính là khối chật lại**. Và đường (a) của bản thiết kế — nới lề `kem-nguoi` — **không chữa được**: lượt thẩm đo 4,0 m → 1,1014%, **6,0 m → 1,0350%** (vẫn đỏ, và làm đỏ thêm một phép kiểm thứ ba). 📌 **Vì sao một hằng số RIÊNG, không nâng `BAN_KINH_TRANH` (đường d):** `TAM_CHAM_BONG = BAN_KINH_TRANH / 2` là **dẫn xuất**, và chú thích của nó ghi hẳn phép suy (`2r ≤ BAN_KINH_TRANH`) — nâng `BAN_KINH_TRANH` là đổi **ai được gọi là đang giữ bóng** (AC-37.6), thứ `nguoi_giu` của tệp xuất ghi. `BAN_KINH_TRANH` còn là bán kính `tranhNguoi` dùng để quyết một người có **cản đường** hay không. Nâng nó là chạm **ba** thứ cùng lúc; một hằng riêng chạm **một**. 📊 **ĐÃ ĐO CÔ LẬP trên cây chưa có T829, `SAN_GIAN_NGUOI = 3,1` m:** bảng vân tay **xanh** (khớp từng ký tự) · `batBienSaBan.test.ts` **cả 11 phép kiểm xanh**, gồm hai vế AC-49.6 · nợ cơ học **tăng 1,3%** (mã[0] 450 → **456** vi phạm; AC-38.1(i) 8→14, AC-38.3(i) 1→3) · năm nền `doMucDich` lệch nhỏ (17.284→17.280 · 1.748→1.747 · 3.191→3.190 · 129.710→129.709). ⚠️ **Cái giá phải nói thẳng: nó LÀM TĂNG nợ cơ học, tức nó vỡ điều kiện RA số 3.** Ngưỡng nợ được **ghim lại kèm lý do** — đây là một **đổi mô hình người dùng chốt**, không phải một hồi quy; và **D169** được viết để chặn việc nợ **tệ đi trong im lặng**, không để chặn một đánh đổi đã nói ra. Mỗi vế ghim lại phải mang **một dòng lý do trỏ vào D179**. |
| **D180** | ❗ **R78 bùng lên ×182 KHÔNG phải một đánh đổi — nó là một bản thiết kế KHÔNG THỰC HIỆN D161** | **Phân công mục đích chạy mỗi lần BÓNG ĐỔI CHỦ (297 lần một trận), đúng như D161 đã chốt; chỉ ĐÍCH được đọc lại mỗi mốc.** Bản thiết kế của `/implement` chia lại vai ở **mọi mốc được ghi** (6.440 lần) — đó là chỗ sai. | (a) Nhận ×182 như cái giá của lát 1 rồi ghim lại nền nợ. (b) Nới `RUT_MOI_MOC`. | 🐞 **Đường vỡ truy được từng bước:** chia lại vai mỗi mốc ⇒ **đích nhảy hàng chục mét** giữa hai mốc liền nhau ⇒ `doCoHoc` đo gia tốc và đổi hướng **trên dịch chuyển** nên nó thấy vi phạm. Số đo: AC-38.2(giảm) **×182**, AC-38.3(i) **×54,8**, AC-38.2(tăng) **×43,9** — ba vế nặng nhất đều là vế **gia tốc / đổi hướng**, đúng dấu hiệu của một đích nhảy. 🐞 **Và cùng một lỗi làm AC-41.15 KHÔNG được dựng**, dù `tasks.md` giao nó cho T828+T829 và chú thích bản giao khai là đã dựng: cổng AC-41.19 chặn **0 trong 11.960** lời gọi, nên `oDangKem` bị **ghi lại mỗi mốc** rồi chỉ đọc trong cùng mốc ấy — đo được **16.585 / 161.083 (10,30%)** lần kèm **đổi hẳn mục tiêu** giữa hai mốc liền nhau, và **19.907** lần mất vai. Bằng chứng mạnh nhất: bỏ **hẳn** phép mang `nguoi` qua biên phút cho **đúng từng con số** như bản có mang — tức cơ chế bền bỉ liên mốc hôm nay **không có hiệu lực nào**. 📌 Nên D161 không phải một phép tối ưu để tiết kiệm 29,6 ms; nó là **điều kiện để AC-41.15 tồn tại** và là **lưới giữ nợ cơ học**. Một plan nói đúng mà một bản thiết kế không đọc là một plan chưa được thi hành — không phải một plan sai. |
| **D181** | ❗❗ **Nguyên nhân GỐC của cả hai lần nợ cơ học bùng lên: `tachChen` đi vòng qua trần gia tốc của engine** | **`tachChen` phải tôn trọng trần — rải cú dời ra nhiều mốc thay vì dịch một lần.** Task riêng **T861**. ✅ **Người dùng chốt 2026-11-30.** | (a) Hạ sàn giãn về 2,0 m, bỏ T860 ⇒ AC-49.6 đỏ lại. (b) Ghim lại ngưỡng nợ ở mức mới (×9–135). (c) Nhận nó như cái giá của lát 1. | 🐞 **Chẩn đoán, và nó đến từ một phép đo chứ không một lập luận.** `buocCoHoc` **CÓ** trần gia tốc — `GIA_TOC_TOI_DA = 5,2` (`coHoc.ts:107`) — còn `doCoHoc` cho tới `TRAN_GIA_TOC_AC_38_2 = 6` (`coHoc.ts:121`). Engine **chặt hơn** phép đo. Nên một gia tốc đo được **vượt 6** chỉ có thể đến từ thứ **không đi qua** `buocCoHoc`, và `tachChen` là ứng viên duy nhất: nó **sửa kết quả** sau phép bước, không qua trần nào. 📊 **Phép đo phân tách hai nguyên nhân, giữ T829 rồi chỉ đổi sàn:** mã[0], AC-38.3(i) **210 → 28** khi hạ sàn 3,1 → 2,0 (×7,5); AC-38.2(tăng) **152 → 42** (×3,6); AC-38.1(i) **66 → 14** (×4,7, **về đúng nền T860**). Nên **sàn 3,1 m gánh 4–7 lần** mức bùng, và **T829 tự nó gánh ~×9–15**. Cả hai qua **cùng một cơ chế**. 📊 **Và phân bố vi phạm trong một pha nói thêm một điều:** mốc 0–8 gánh **~53%** (một **chớp** sau mỗi lần chia vai), phần còn lại rải tới hết pha; vi phạm dồn vào mốc **chẵn**, tức bước **1 giây** — nơi dịch chuyển mỗi mốc lớn nhất. Một cú dời không qua trần ở bước dài là một cú dời bị đếm. 🐞 **D180 của tôi đoán SAI, và phép đo bác nó.** D180 khai rằng ×182 là do bản thiết kế chia lại vai ở **mọi mốc** thay vì mỗi lần bóng đổi chủ. Thực hiện **đúng D161** (297 lần thay vì 6.440) chỉ hạ ×182 xuống **×135** — tốt hơn **1,35 lần**, không phải xử xong. Nhịp chia vai là **một** nguyên nhân, không phải nguyên nhân chính. 📌 **Cái giá của phương án đã chọn, nói trước:** rải cú dời ra nhiều mốc nghĩa là sàn giãn **không còn được thi hành tức thì** — hai người có thể gần hơn sàn trong một vài mốc rồi mới tách ra. Nên tính chất *"22 người dồn một chỗ vẫn ra đúng 3,7000 m"* mà `T860` đo được sẽ **mất**, và AC-49.6 lại là một mệnh đề **thống kê**. Đổi lại: nếu nó giữ được AC-49.6 xanh thì sàn có thể lên **3,7 m** và nợ cơ học **không tăng** — xử được cả hai thứ mà hôm nay phải chọn một. **T861 phải ĐO điều đó, không được giả định.** |
| **D182** | ❗❗ **`buocCoHoc` KHÔNG sai — và chẩn đoán của chính tôi ở lượt trước sai CHỖ** | **Nợ còn lại đến từ `tachChen`, và ngân sách của `T861` thiếu HAI thứ:** (1) hệ số sai **2 lần** — cú dời xảy ra ở **cả hai** mốc mà AC-38.2 so **hai** mốc, nên nó phải là `0,4 · dt²` không `0,8 · dt²`; (2) nó chặn **độ lớn** mà **không chặn GÓC**. Task **T862**. | (a) Sửa `buocCoHoc` buộc giảm tốc trước khi quay gắt — **đây là điều tôi đã đề nghị và người dùng đã chốt**, và nó sai địa chỉ. (b) Ghim lại AC-38.2/38.3. | 🐞 **Phép đo settle dứt khoát: áp T829 rồi TẮT HẲN `tachChen`.** mã[0]: AC-38.2(tăng) **36 → 0** · AC-38.2(giảm) **1 → 0** · AC-38.3(i) **82 → 0** · AC-38.3(ii) **284 → 14** (nền 13). Tức **toàn bộ** phần nợ còn lại là của phép tách; `buocCoHoc` sạch. ❗ **Và nó bác lý lẽ tôi đã dùng để xin task:** tôi khai rằng `buocCoHoc` *"cho người đảo chiều khi đang nhanh"*. Không đúng — nó **đã có** cả trần quay (`gocQuayToiDa`, bước 3) **và** mất-tốc-sau-quay với `HE_SO_SAU_QUAY = 0,57`, vốn **chặt hơn** `TI_LE_CON_LAI_38_3 = 0,60` mà AC-38.3 đòi. Tôi đọc số đo (14,78% cặp vectơ quay > 90°) rồi quy cho engine, trong khi 14,78% ấy **đúng là thứ AC-41.4 đòi** và chỉ **5,3%** trong số đó thành vi phạm. 🧮 **Hệ số 2, và vì sao nó bị bỏ sót:** `nganSachTach` ở T861 lấy cả `0,8 · dt²` phần dư cho **một** mốc. Nhưng cú dời xảy ra ở **mỗi** mốc, và AC-38.2 đo `(toc_b − toc_a)/dt` — tức nó so **hai** mốc. Dời `+0,8·dt²` ở mốc `a` rồi `−0,8·dt²` ở mốc `b` cho chênh lệch quãng `1,6·dt²` ⇒ gia tốc lệch **1,6**, gấp đôi phần dư thật. 🧮 **Vế GÓC, bị bỏ sót hẳn:** một cú dời `0,8` m trên một dịch chuyển `1` m quay hướng tới **38°** — và `doCoHoc` đo góc giữa hai **dịch chuyển**, không giữa hai vận tốc. Lề để quay mà không vỡ AC-38.3(ii) rất hẹp: engine cho `0,57` còn AC cho `0,60`, nên `(0,57q + δ)/(q − δ) ≤ 0,60` ⇒ `δ ≤ 0,01875 · q`. 📌 **Nhưng một lề góc thuần sẽ giết phép tách**: với người đang đứng (`q ≈ 0`) nó cho `δ ≈ 0`, tức không tách gì — và người đang đứng đúng là người dồn vào nhau. Chỗ thoát nằm trong chính `doCoHoc`: vế góc **chỉ lấy mẫu** khi **cả hai** quãng `≥ QUANG_TOI_THIEU_GOC = 1` m. Nên ngân sách góc là `q · 0,01875` khi `q ≥ 1` m, và là `1 − q` (giữ dưới ngưỡng lấy mẫu) khi `q < 1` m. Người đứng vẫn được tách gần một mét; người đang chạy thì gần như không bị dời. 📌 **Quyết định của người dùng không đổi** — *"sửa nguyên nhân gốc, task riêng"* — chỉ địa chỉ đổi: từ `buocCoHoc` sang `tachChen`. |
| **D183** | ❗❗ **`tachChen` CHƯA BAO GIỜ kẹp sân — và `T829` là thứ đầu tiên làm lỗ ấy nổ** | **Kẹp kết quả của `tachChen` vào trong sân, task riêng T863.** Rồi **đo lại** ba vế còn đỏ trước khi quyết có cần task thứ hai cho phần ngân sách. | (a) Gộp một task sửa cả kẹp sân lẫn ngân sách hai tầng. (b) Để T829 treo đỏ, làm T830/T858 trước. | 📊 **Phép đo settle: áp T829 rồi TẮT HẲN ngân sách tách.** AC-37.6 (*"nhiều nhất một người chạm bóng mỗi mốc"*) **32 → 0**; AC-49.6 sân 2D **1,74% → đạt**; nhưng ô ra ngoài sân **160 → 102**, tức **vẫn đỏ**, nên nó **không phải** chuyện ngân sách. Và AC-49.6 trên **sa bàn** thì tệ đi gấp bốn (**0,80 > 0,20** ở ngưỡng mốc) — tách tức thì đẩy người ra ngoài sân rồi phép chiếu dồn đĩa lại. 🐞 **Phép đo thứ hai chỉ đúng chỗ:** 160 ô-mốc ra ngoài sân là **ô 1–4, 6, 12–15** — **toàn hậu vệ** — lệch lớn nhất **0,78 m** trên 59.380 mốc, và **không một trọng tài nào, không quả bóng nào**. `0,78` ≈ một nửa `(SAN_GIAN_NGUOI + LE_TACH)/2`, tức **đúng một cú dời**. 📌 **Vì sao lỗ ấy chỉ nổ bây giờ:** `tachChen` sửa `x`/`y` tự do, không gọi `kepTrongSan`, và nó như vậy từ spec 007. Trước T829 đội hình **co giãn song song** nên không bao giờ có cụm người bị ép vào sát vạch; `kep-sau-hang-thu` của lát 1 đặt **cả hàng thủ lên một đường việt vị** có thể sát vạch vôi, và `kem-nguoi` dán hậu vệ lên tiền đạo — hai cụm ấy là chỗ cú dời đi ra ngoài. ⚠️ **Hai nguyên nhân đan vào nhau, nên thứ tự là bắt buộc:** phải kẹp sân **trước**, vì phép đo ở trên cho thấy bàn tới ngân sách khi người còn ra ngoài sân sẽ đọc ra một con số sai (sa bàn 0,80). 📌 **Người dùng chốt 2026-11-30**: *"hai task, đo giữa"* — một nguyên nhân một task, và **đo lại** trước khi xin task thứ hai, vì tôi **không** đoán trước được cái nào còn đỏ. |
| **D184** | ❗❗ **AC-49.6 vỡ vì một HẰNG CŨ ở `kem-nguoi` — và câu "KHÔNG vì cấu trúc sa bàn" của chính mục này SAI, xem D185** | **`kem-nguoi` nhắm `BAN_KINH_TRANH = 2,0` m trong khi sàn của `tachChen` là `SAN_GIAN_NGUOI = 3,1` m. Nhắm đúng sàn ấy.** Task **T864**. | (a) Sàn riêng không ngân sách ở ngưỡng chồng đĩa sa bàn **3,6062** m — **đây là điều tôi đã đề nghị và người dùng đã chốt**, và nó sai địa chỉ. (b) Hạ bán kính đĩa 2,6 → 2,24. (c) Nâng `SAN_GIAN_NGUOI` lên 3,7. (d) Nới ngưỡng 1%. | 📊 **Phép đo hình học của 23.597 cặp xấu trên sa bàn (3 mã, 1.336.690 cặp):** `d` trung vị **2,296 m**, p25 1,735, p75 2,411, max 3,591. **95,1%** cặp xấu có `d < 3,1` m — tức **bên trong** cái sàn mà `tachChen` phải thi hành — và chỉ **4,9%** nằm trong dải cấu trúc `[3,1; 3,6062]`, tức **0,087%** số cặp, **dưới** dây bẫy 0,2%. Và `dy/d` trung bình **0,333**: chúng lệch **ngang**, không theo chiều sâu. 🐞 **Nên giả thuyết của tôi sai hai lần:** (1) tôi khai AC-49.6 trên sa bàn *"vỡ theo cấu trúc"* vì `3,1 < 3,6062` — nhưng chiều sâu chỉ giải thích 4,9%, và riêng phần ấy đã qua cổng; (2) tôi khai sân 2D *"đủ theo cấu trúc"* và chỉ đỏ vì ngân sách — đúng chiều, nhưng tôi quy cho **ngân sách** trong khi nguyên nhân là **đích**: ngân sách chỉ làm phép tách chậm, còn `kem-nguoi` thì **chủ động ép** cặp vào 2,0 m lại mỗi mốc, nên không ngân sách nào bắt kịp một cái đích đứng sai chỗ. 🧮 **Và hằng ấy từng ĐÚNG:** `mucDich.ts` lấy lệch `BAN_KINH_TRANH = 2,0` với lý lẽ viết thẳng trong chú thích — *"đúng khoảng mà `tachChen` muốn giữ ... lấy lệch nhỏ hơn là đặt đích vào chỗ `tachChen` sẽ đẩy ra, tức bắt hai lớp đánh nhau mỗi mốc"*. Câu ấy đúng cho tới **T860**, khi người dùng chốt nâng sàn **2,0 → 3,1** (D179). Từ mốc ấy chính chú thích tự mô tả cái lỗi của mình, và T829 là thứ đầu tiên phát `kem-nguoi` nên nó mới nổ. 📌 **Lệch mới là `SAN_GIAN_NGUOI`, không `SAN_GIAN_NGUOI + LE_TACH`:** `tachChen` chỉ ra tay khi `d < SAN_GIAN_NGUOI`, nên nhắm đúng sàn là **lệch nhỏ nhất** mà hai lớp không đánh nhau — tức phép kèm chặt nhất còn hợp lệ. 📌 **Quyết định của người dùng không đổi** — *"sàn riêng cho cặp chồng đĩa, task riêng"* — chỉ địa chỉ đổi: từ một sàn mới ở `tachChen` sang **một hằng cũ ở `kem-nguoi`**. Nó cũng **rẻ hơn** đúng cái người dùng lo: không cú dời nào không ngân sách, nên nợ cơ học không có chỗ bùng. 🐞 **SỬA LẠI 2026-11-30, cùng ngày: mục này sửa quá tay.** Hằng cũ ở `kem-nguoi` là một lỗi **thật** và sửa nó mua được `1,765% → 1,129%`. Nhưng câu *"KHÔNG vì cấu trúc sa bàn"* là **sai**: phép quét ở **D185** cho thấy điểm `sàn 3,1 + tắt ngân sách` **vỡ cổng mốc sa bàn ở 76,8%** — tức khi cái sàn được thi hành **thật**, chuyện `3,1 < 3,6062` hiện ra đúng như giả thuyết đầu tiên của tôi. Hai câu tôi đã nói với người dùng **đều đúng một nửa**: lỗi hằng là thật, và cấu trúc cũng là thật; chúng chỉ không thể nhìn thấy cùng lúc, vì chừng nào ngân sách còn cắt cú dời thì phép đo không bao giờ chạm tới tầng cấu trúc. |
| **D185** | ❗❗ **AC-49.6 và nợ cơ học AC-38 KÉO NGƯỢC NHAU, và người dùng chốt trả giá: sàn 3,8 m + TẮT ngân sách tách** | **`SAN_GIAN_NGUOI` 3,1 → 3,8 m và chỗ gọi `tachChen` không truyền ngân sách nữa.** Task **T865**. Giá: nền nợ cơ học mã[0] **458 → 1.579**. | (a) Sàn 3,65 — rẻ hơn 9,2% nhưng **dư địa bằng không**. (b) Hạ bán kính đĩa — **chết bằng phép đo**. (c) Nới ngưỡng 1% — **chết**: cổng chặn là *"mốc < 20%"*, hôm nay 92%. (d) Lái thay vì đẩy — nợ bằng 0 **theo cấu trúc**, nhưng chưa đo được bằng núm nào. | 📊 **Phép quét 21 điểm, ba vòng, trên lưới `SAN_GIAN_NGUOI × hệ số ngân sách`**, mỗi điểm một worktree riêng, mỗi điểm đo **cả** ba cổng AC-49.6 **và** 11 tỉ lệ nợ cơ học. ❗ **Kết luận 1 — "phải tắt hẳn ngân sách" là CƠ CẤU, không một chỗ trống.** Quỹ tích `mốc@2,6` ở sàn 3,8: `×4` **66,31%** → `×8` **47,22%** → `×16` **30,50%** → `×32` **29,93%** → `∞` **1,83%**; cổng là **20%**. Hai bậc đầu mỗi lần gấp đôi ngân sách trả về 17–19 điểm, bậc `×16 → ×32` trả về **0,57 điểm**. Dãy **chụm ở ~30%**, và `∞` là một **bước nhảy riêng**. 🧮 **Cơ chế:** `nganSachTach` lấy `duTocDo = TRAN_TOC_DO_TUYET_DOI · dt − quãng đã bước`; người **đang chạy hết trần** có `duTocDo ≈ 0` và `32 × 0` vẫn là **0** — mà người chạy hết trần đúng là người dồn vào nhau. Một ngân sách **nhân** không bao giờ chạm tới họ. Xác nhận: ở `×32` cặp xấu có `d` trung vị **2,892 m**, lớn nhất **3,006 m**, **0 cặp** vượt 3,1 m. ❗ **Kết luận 2 — luật CHÓP `k ∈ (0,712 ; 0,730]`.** Khi phép tách thi hành sàn thật, nó **đậu** cả một khối cặp ở **đúng** `d = sàn`, nên cổng lật **nguyên cục** khi bán kính đĩa chạm `k · sàn`. Siết từ hai ràng buộc chặt nhất: sàn 3,65 **qua** ở `0,712`, sàn 3,7 **vỡ** ở `0,730`. Hợp đồng bán kính **2,6** ⇒ sàn nhỏ nhất qua được là `2,6 / 0,712 =` **3,65**, và ở 3,65 lề **bằng không**: qua ở 2,6 với 1,56% rồi vỡ ở 2,7 với **29,9%**, vách dốc **19 lần**. **3,8 mua một bậc lưới** với giá +9,2% nợ. ⚠️ Luật này **sai hẳn** cho ngân sách hữu hạn — ở đó chóp do ngân sách định (`0,35–0,45 × sàn`). ❗ **Kết luận 3 — chóp là hiện tượng của riêng khung SA BÀN**: ở `3,8-inf` sa bàn nhảy `1,745% → 39,06%` giữa 2,7 và 2,8 còn 2D chỉ bò `0,0171 → 0,0181`. Cổng ràng buộc **luôn** là sa bàn. 📌 **Và một điều về chính hợp đồng:** cổng `cặp < 1%` **chưa bao giờ** là cổng chặn trong cả ba vòng — nó chỉ đỏ sau hai cổng kia. Ba cổng đang hoạt động như **hai**. 📊 **Độ nhạy hạt giống, đo thật:** cùng cấu hình với ba mã khác, bốn tỉ lệ AC-49.6 lệch **+43% đến +64%**, còn nợ lệch **đúng 0%** (nợ đo trên 10 mã cố định, quét bán kính dùng 3 mã — hai kênh độc lập). Hệ quả: **không** xếp hạng 3,65/3,7/3,8 theo tỉ lệ AC-49.6 được (chênh ≤ 10,5%, nằm sâu trong nhiễu); xếp hạng theo **nợ** thì được. 📌 **Ô 2×2 đã đóng, và hai núm KHÔNG tách rời được:** trên sa bàn `∞` gần như vô dụng khi sàn còn 3,1 (84,0 → 76,8) và chỉ phát huy khi sàn đủ lớn (66,3 → **1,68**); trên 2D thì chỉ ngân sách có tác dụng. Toàn bộ tương tác nằm trong **phép chiếu**. Ở kênh nợ, tác động ngân sách **đổi dấu**: sàn 3,1 thì `∞` làm nợ **−7,1%**, sàn 3,8 thì **+9,2%**. 📌 **`T861`/`T862` KHÔNG sai** — chúng xử đúng một cú bùng ×135 ở thời điểm của chúng; D185 đổi **đánh đổi**, không đổi chẩn đoán. Và nó đổi vì AC-49.6 là **hợp đồng người dùng chốt**, còn nền nợ cơ học là một cổng *"không-tệ-đi"* mà chính người dùng có quyền ghim lại sau khi xem số. 📌 **Đường thoát nằm ngoài mọi núm:** nợ tồn tại vì phép tách **dịch chuyển tức thời**, còn `doCoHoc` đo gia tốc với cú quay **trên dịch chuyển giữa hai mốc**. Đưa phép giãn vào **ĐÍCH** (đúng cách `tranhNguoi` đã làm) rồi để `buocCoHoc` tự đi cho nợ **bằng 0 theo cấu trúc** — chưa ai đo nó kịp giãn hay không. |
| **D186** | ❗❗ **T830 đóng được BA trong BẢY vế — bốn vế còn lại không đo được vì TỆP CHƯA CÓ CỘT MỤC ĐÍCH** | **Dựng ngay AC-41.4 và AC-41.7** (hai vế đọc được từ `x`/`y`/`nguoi_giu`), cộng báo số thật của AC-41.6. **AC-41.1 / AC-41.3 / AC-41.14 / AC-41.15 đợi cột `khoa_muc_dich`** — tức đợi **T847 + T848**, hôm nay ở **lát 4**. Đưa việc ấy lên lát 1 là **người dùng quyết**, không phải tôi. | (a) Đo mục đích từ **trạng thái engine** thay vì từ tệp. (b) Đo **xấp xỉ hình học** — *"đối thủ gần nhất người cầm bóng"* thay cho *"người mang `kem-nguoi`"*. (c) Kéo **T847 + T848** lên lát 1. (d) Tick T830 với ba vế và đi tiếp. | 🐞 **LỖ Ở ĐỒ THỊ PHỤ THUỘC, và là lần THỨ HAI ở đúng T830.** `tepXuat.ts:108` khai `KHOA_NGUOI = ['x','y','huong_nguoi']` — **ba** cột, không có mục đích. **D151** chốt mục đích vào một **khoá tiêu đề thứ ba** `khoa_muc_dich`, và task làm nó là **T848** (phụ thuộc **T847**, phụ thuộc **T845**) — cả ba ở **Phase 71**, lát 4. Nhưng T830 khai phụ thuộc **T823, T829** và **không** khai T848, nên đồ thị cho phép nó chạy **trước khi dữ liệu nó cần tồn tại**. ❗ Lần trước cũng ở T830: thiếu cạnh về **T822/T823**, nên file bộ đo có thể chưa tồn tại. Hai lỗ cùng một loại ở cùng một task là một dấu hiệu về **task đo**, không về T830: một task đo phụ thuộc vào **mọi** task sinh ra dữ liệu nó đọc, và danh sách ấy dài hơn danh sách task sinh ra **hành vi** nó đo. ⚠️ **(a) bị loại vì nó phá chính lý lẽ của `doMucDich.ts`:** hàm ấy là **hàm thuần trên tệp**, đúng nghĩa *"kiểm được từ bên ngoài"* của **AC-45.6**; để nó chạy lại trận rồi đọc biến trong bộ nhớ là biến một thước thành một phần của thứ nó đo. Và **AC-41.2** đòi mục đích *"có trong dữ liệu trận xuất ra ở mọi mốc"*, nên cột ấy **phải** vào tệp dù gì — đo bằng một đường khác chỉ là làm hai lần. ⚠️ **(b) bị loại vì nó đổi NGHĨA của AC:** AC-41.14 nói về **mục đích** một người mang, không về khoảng cách đến người cầm bóng; một hậu vệ tình cờ ở gần vì đang `giu-vi-tri` sẽ làm vế ấy **xanh mà sai**. (d) bị loại vì bảng phủ AC của `tasks.md` sẽ khai bảy AC có task trong khi bốn trong số đó không có một phép kiểm nào. 📊 **Hai con số đo được, trên 10 mã, sau lát 1:** **AC-41.7 ĐẠT** — `99,6% →` **16,37%** (9.834 / 60.057 mốc), ngưỡng `< 20%`, lề **3,6 điểm**; vượt trung vị `10,3 →` **4,25 m**. **Đây là AC ĐẦU TIÊN của spec 009 được đạt**, và `kepSauHangThu` (T826) là thứ trả nó. **AC-41.4 chưa đạt** — `0% →` **63,50%** (38.309 / 60.330 cặp mốc), ngưỡng `≥ 70%`, thiếu **6,5 điểm**. ⚠️ **Hai con số nền `0%` và `99,6%` KHÔNG do bộ đo này đo** — `T815`/`T818` đo chúng bằng mã dùng một lần trước khi spec 009 tồn tại, nên phép so là phép so giữa **hai thước**; thứ nền nói chắc chắn là **chiều** và **bậc độ lớn**. Mọi con số về sau so với hai con số `doMucDich.test.ts` vừa ghim. 🧮 **AC-41.4 đo bằng GÓC LỚN NHẤT GIỮA HAI VECTƠ, không bằng phép gom nhóm** — và hai cách **tương đương**: có hai vectơ lệch > 90° ⇒ mỗi vectơ tự nó là một nhóm hợp lệ (độ rộng 0 < 45°) nên có hai nhóm cách > 90°; ngược lại có hai nhóm cách > 90° ⇒ hai đại diện của chúng lệch > 90°. 📌 **Và nó TẤT ĐỊNH, còn phép gom tham lam thì không**: cùng 22 vectơ, quét từ ô 0 hay từ ô 21 cho hai cách chia nhóm khác nhau, nên một phép đo như vậy không ghim được. ⚠️ **Mục 9 của plan này viết *"nhóm 22 vectơ theo ngưỡng 45°"* — câu ấy đã được sửa tại chỗ.** Số nhóm **đọc được** vẫn được báo qua `soDo['AC-41.4:soCungChiem']` (đếm cung 45° có vectơ), và nó cho **71,67%** — tức **đạt**. Hai cách đọc **vắt qua** ngưỡng 70%, nên con số bị gác là cái **chặt** (63,50%) và cái **lỏng** chỉ được báo. 🧮 **AC-41.4 và AC-41.6 LÀ MỘT VẾ, đọc được từ một con số duy nhất:** trung bình **9,11 / 22** vectơ qua được phép lọc `> 0,2 m`, tức ở một cặp mốc trung bình có **13 người** đứng gần như im — chính con số AC-41.6 đang đo ở **59,82%**. Góc lớn nhất **trung bình** là **108,6°**, tức một cặp mốc *"trung bình"* **qua** ngưỡng 90° một quãng rộng; 36,5% cặp không qua là một **đuôi** — những cặp quá ít người di chuyển đủ 0,2 m để có hai hướng mà so. Nên thứ nới AC-41.4 lên 70% là thứ hạ AC-41.6 xuống 10%, và cả hai đợi **thể lực** (lát 3) cùng **hành động** (lát 4). ⚠️ **Lề 3,6 điểm của AC-41.7 là lề MỎNG, và lát 2 chạm đúng vào nó:** `hinhKhoi` (T832) dời tâm **dọc** của cả khối, mà đẩy khối phòng ngự lùi là đẩy đường việt vị lùi. Nên AC-41.7 **nhập cùng AC-40.3** thành **hai** vế mà lát 2 có thể làm vỡ trong khi mọi vế khác tốt lên. |
| **D187** | ❗❗ **Người dùng chốt KÉO `T847` + `T848` từ lát 4 LÊN LÁT 1, và cạnh `T847 → T845` hoá ra là THỨ TỰ THỪA** | **`T847` + `T848` vào Phase 68, phụ thuộc `T829`; bốn vế mục đích của `T830` tách thành `T866`.** `T849` **ở lại** lát 4. | (a) Đo mục đích từ **trạng thái engine**. (b) **Xấp xỉ hình học** (*"đối thủ gần nhất"*). (c) Để bốn AC không đo cho tới lát 4. (d) Kéo cả `T849` lên cùng. | 🐞 **Cạnh `T847 → T845` là THỨ TỰ THỪA, chứng được:** `T845` tạo `hanhDong.ts` và xuất `nhanhCuaHanhDong` + `doMaoHiem`; `T847` **không** chạm file ấy, **không** nêu một ký hiệu nào của nó trong *"Cách làm"* lẫn *"Xong khi"*, và mảng duy nhất nó đưa vào lô là **mục đích**, không hành động. Hai thứ nó thực sự cần đều **đã xong**: danh mục mã (`maMucDich`, `mucDich.ts:79`, T824) và mục đích từng người trong trạng thái trận (`tranLienTuc.ts:192` + `:1295`, T828/T829). ❗ **Nhưng `T849` thì KHÔNG đi cùng, và đó là một phụ thuộc THẬT:** AC của nó gồm **AC-41.8** (hành động), và `hanh_dong` của khung dày cần từ vựng của `T844`/`T845`. ⚠️ **(a) bị loại vì nó phá chính lý lẽ của `doMucDich.ts`:** hàm ấy là **hàm thuần trên tệp**, đúng nghĩa *"kiểm được từ bên ngoài"* của **AC-45.6**; và **AC-41.2** đòi cột ấy vào tệp **dù gì**, nên đo bằng một đường khác chỉ là làm hai lần. ⚠️ **(b) bị loại vì nó đổi NGHĨA AC-41.14:** một hậu vệ tình cờ ở gần vì đang `giu-vi-tri` sẽ làm vế ấy **xanh mà sai**. 📊 **BỐN CON SỐ, 10 mã — HAI vế đạt, HAI vế đỏ vì HAI lý do khác hẳn nhau:** **AC-41.1 ✅** `0 / 1.279.583` lượt sai — không một mã nào ngoài danh mục, không một thủ môn nào mang mục đích của cầu thủ sân. **AC-41.3 ✅** `100,00%` mốc có ≥ 3 mục đích, trung bình **đúng 6,00** loại. **AC-41.14 ❌** `70,63%` (42.418/60.057) so với `≥ 90%`. **AC-41.15 ❌** `49,23%` đoạn kèm đơn điệu (797/1.619) so với `100%`. 🧮 **ĐỊNH LÝ NHỎ: AC-41.3 KHÔNG THỂ Đỏ MỘT MÌNH, nên `100%` của nó có ít sức phân biệt.** Khi AC-41.1 đúng và AC-41.14 đúng, mỗi mốc **buộc** có ≥ 3 mã: hai thủ môn mang hai mục đích thủ môn **khác nhau** (`phanMucDich` chọn theo việc đối phương có bóng hay không), cộng ít nhất một `kem-nguoi`. Một `it` ngược **kiểm** điều ấy: bơm *"mọi ô mang mã 0"* làm đỏ **cả ba** vế cùng lúc, và không phép bơm nào làm đỏ **riêng** AC-41.3. ❗❗ **AC-41.14 Đỏ VÌ HAI ĐỊNH NGHĨA, KHÔNG VÌ MỘT HÀNH VI THIẾU — và chẩn đoán là một tỉ số BẰNG ĐÚNG 1.** Cả **17.639 / 17.639** mốc *"không ai kèm"* đều có người kèm ở **đội kia**. `chiaVaiChoHaiDoi` chia vai theo **`pha.doi`** — bên **tổ chức pha** của v6 — còn bộ đo đọc *"đội có bóng"* theo **lần chạm gần nhất**, vì đó là thứ duy nhất tệp mang. Hai câu lệch nhau ở **29,4%** số mốc — tức ở 29,4% thời lượng, bên vừa chạm bóng **không** là bên tổ chức pha. Sửa là đổi **hành vi**, nên nó **không** thuộc `T866` — xem **R83**. ❗ **AC-41.15 Đỏ VÌ PHÉP LÀM TRÒN TỚI BA PHẦN TƯ:** 2.038/15.733 cặp mốc tăng khoảng cách (**12,95%**), nhưng **1.572 — 77,1%** tăng không quá `LE_DAI` = **0,01 m**, tức đúng ở độ phân giải hai chứ số của tệp. Cách đọc có lề cho **78,88%** đoạn đơn điệu. Phép kiểm **gác cách đọc chẵn** — ngưỡng của AC không có ngoặc nào cho một lề, nên hạ nó là **tự chọn một ngưỡng** — và **báo** cách đọc kia. 📊 **AC-41.21 nửa MỤC ĐÍCH, đo trên đúng mẫu của bảng `tepXuat.test.ts`:** **5.358.685 → 5.642.305** byte (**48,72% → 51,30%** của trần 11.000.000), tức **+283.620**. D151 dự báo **+283.387** — lệch **233 byte**, 0,08%. ⚠️ Con số *"trước"* phải chốt **trước** T848, nên nó được đo ngay trong lượt ấy; không thế thì `T850` ở lát 4 chỉ còn một nửa phép đo. 🐞 **Và lượt này lộ ra LỖ THỨ BA cùng loại với hai lỗ D175 và D186 đã bắt:** `doMucDich.test.ts` **không** có trong danh sách file của `T848` nhưng nó vỡ **hai** chỗ kiểu cộng **hai** chỗ im lặng. Bài học, viết một lần cho cả bảy task đo còn lại: **một task đổi KIỂU công khai phải liệt MỌI file dựng kiểu ấy bằng literal**, và bốn chỗ dựng `hang` bằng tay thì `tsc` **không** bắt được (`hang` là `number[]`). 🐞 **Một dây bẫy của spec 007 cũng bắt được một thứ thật:** `tinhHuong.test.ts:126` quét chuỗi `'xG'` trong mọi file mã của `lienTuc/` (**AC-37.8**, không nhắc chỉ số kỳ vọng ở tầng này), và hai biến `xGiu`/`yGiu` của `T866` chứa đúng hai ký tự ấy. Đổi tên thành `xCam`/`yCam`. 📌 Một dây bẫy quét chuỗi không phân biệt được, và nó **đúng** khi làm vậy: một dây bẫy có ngoại lệ là một dây bẫy không bắt được điều nó định bắt. |
| **D188** | ❗❗ **AC-41.9 dựng được, và người dùng chốt TRẢ GIÁ: nêu lại cổng nợ cơ học để nhận nó** | **Trong một đoạn `'re-bong'` quả bóng KHÔNG được phát.** Nó **nằm chờ** ở chỗ nó đang nằm, người dẫn chạy tới (đích của anh ta là chính quả bóng), rồi từ đó quả bóng **đi theo chân anh ta** — lệch `TAM_CHAM_BONG / 2 = 0,5` m về phía điểm đến của đoạn, và cú dời bị **kẹp** vào `TRAN_TOC_DO_DAN · dt`. Task **T858**. | (a) Dán bóng vào chân người dẫn ngay — **đúng chữ** của D170. (b) Thêm cổng *"đã tới chỗ bóng"* mà vẫn phát bóng. (c) Loại `'re-bong'` khỏi `dangBay` rồi để nguyên đường cũ. (d) Không làm, để AC-41.9 đỏ. | 🐞 **HAI BẢN TRƯỚC ĐỀU BỊ MỘT PHÉP KIỂM BÁC, và phép kiểm nói đúng cả hai lần.** (a) cho quả bóng **nhảy 70,29 m**: `nguoiGiu` là người sở hữu **pha**, không phải người đang chạm bóng, và suốt đoạn **trước** quả bóng bay nên `giuThucSu = KHONG_AI_GIU` và anh ta **không** đuổi theo nó (đúng chủ ý **T816**) — tới đầu đoạn dẫn anh ta ở cách nó hàng chục mét. (b) hết nhảy nhưng **giết luôn phép dẫn**: bóng chạy trước ở `9` m/s và anh ta không bao giờ bắt kịp — số mốc dẫn `1.090 → 105`, và `937` tốc độ `9` m/s dưới sàn `12` m/s vẫn còn nguyên. ✅ **Mô hình đã chọn đơn giản hơn cả hai và đúng hơn cả hai**: một đoạn dẫn không có đường bóng nào để phát. ⚠️ **Và nó cần thêm BA phép chặn mà hai phép kiểm tìm ra, không phải tôi:** (1) `laDoanDan` hỏi **chỉ** `loai`, không hỏi có ô chủ sở hữu — nếu không thì một pha không có ô chủ vẫn phát bóng dẫn đi 9 m/s, đo được đúng **1** mốc trên 60.340; (2) cú dời của bóng bị **kẹp** vào trần tốc độ của người, nếu không thì **4** cặp mốc có bóng đi nhanh hơn mọi người mà vẫn trong chân ai; (3) khi phép kẹp **bó** thì đích đổi sang **chân** chứ không chân+lệch — nếu không thì bóng lag quá `TAM_CHAM_BONG` và `nguoiChamBong` thôi nêu tên người dẫn, lại cho **1** mốc bóng tự do dưới sàn. Chặn (3) chứng minh được: bóng ở `chân_trước + 0,5`, chân dời không quá `tran`, nên thiếu nhiều nhất `0,5` m. 📊 **AC-41.9 ĐẠT:** `180` mốc dẫn trên 60.340 (**0,30%**, ~18 mốc một trận), khoảng cách xa nhất **0,50** m so với ngưỡng **2** m — lề **gấp bốn**. ⚠️ **Mẫu MỎNG, nói ra chứ không che:** một đoạn dẫn dài `2,0` giây và phần lớn quãng ấy là chặng **tiếp cận**; chỉ một hai mốc cuối là chặng dẫn thật. Nới nó ra đòi một vai **"người đón"** ở điểm rơi — thứ `T816` đã ghi là **chưa dựng** và thuộc US-40. 📊 **CÁI GIÁ, và người dùng chốt trả nó ngày 2026-12-01 sau khi xem bảng:** **NĂM** trong 11 tỉ lệ nợ cơ học **tốt lên**, **SÁU tệ đi** (sau cả ba quyết định dưới; trước `TRAN_TOC_DO_DAN` là bốn/bảy). Hai đầu dải: `AC-38.6(dải)` **2.665/9.291 → 2.087/8.755 = −16,9%** (tốt nhất) và `AC-38.4(lùi)` **8/3.328 → 11/3.492 = +31,0%** (tệ nhất). ❗ `AC-38.4(lùi)` là vế **cuối cùng** của 11 vế nợ còn **sạch hẳn** trên mã[0] (`0/334 → 4/361`), nên sau T858 **không một vế nợ nào còn sạch** — và câu ấy nay được nói ra bằng máy ở `doCoHoc.test.ts`. 🧮 **Vì sao AC-38.6 tốt lên là chuyện CẤU TRÚC:** trước T858 quả bóng dẫn đi 9 m/s trong khi `nguoi_giu = -1`, nên **mỗi** cặp mốc dẫn là một vi phạm *"bóng dưới dải"*; nay cột `nguoi_giu` nêu tên người dẫn, mà vế ấy lọc mẫu **bằng chính cột ấy**. **Vì sao sáu vế kia tệ đi:** người dẫn nhắm một điểm cách **26–31** m mà đoạn chỉ dài **2,0** giây, nên anh ta chạy hết trần và **quay gắt** ở biên đoạn — `doCoHoc` đo gia tốc cùng cú quay **trên dịch chuyển giữa hai mốc**. 🐞 **Và cái giá (1) mà `tasks.md` cùng D170 nêu là SAI như đã phát biểu:** cả hai viết *"tốc độ bóng nay bị kẹp bởi trần tốc độ của người (6,4–8,6 m/s)"*. `tocDoToiDa` là **mã chết** — chưa một nơi gọi sản phẩm nào dùng — nên trần người **đang thi hành** là đúng `9` m/s, **bằng** `tocDoDuongBong('re-bong')`. Thứ thật sự hạ tốc độ bóng dẫn là **kẹp gia tốc** `5,2` m/s² của `buocCoHoc`. 📌 **BA QUYẾT ĐỊNH THÊM, cùng ngày, mỗi cái vì MỘT phép kiểm — và hai trong ba không chạm được thứ chúng được gọi tới để chạm.** (i) **Đích của người dẫn đi qua `tranhNguoi`**: một phép kiểm ở **lớp vẽ** (`viTriVe.test.ts`, AC-38.8) đo `61,08°` so với trần `45°`; `tranhNguoi` hạ nó về `48,93°` — hai phần ba đường. 🐞 Và `tranhNguoi` là **mã chết** cho tới dòng ấy, helper **thứ ba** của spec 009 tìm được nơi gọi sau `kepDichThuMon` (T813) và `kepTrongSan` (T863). (ii) **`TRAN_TOC_DO_DAN = TOC_DO_TOI_DA_THAP = 6,4` m/s** — *không ai dẫn bóng nhanh hơn cầu thủ chậm nhất chạy được*. ⚠️ **KHÔNG được là 6**, dù 6 tròn hơn: chú thích của `TOC_DO_TOI_DA_THAP` ra luật rằng `6,4` được chọn **trên** ngưỡng `6` m/s mà AC-38.8 canh *"thì mọi cầu thủ mới có mặt trong tập mà AC đó đo"* — hạ xuống 6 là làm một AC xanh bằng cách **rút mẫu** của nó. Trần ấy làm **chín trong 11** vế nợ tốt lên so với bản không có nó, đưa bảng từ *bốn tốt / bảy tệ* sang **năm tốt / sáu tệ**, và `AC-38.4(lùi)` từ `+74,4%` về `+31,0%`. (iii) **Một mẫu còn vượt trần, ghi thành NGOẠI LỆ CÓ TÊN, ĐẾM ĐƯỢC**: mã `K7M2R9XQ4B`, ô **6**, mốc **10.451**, `48,93°`. 🐞 **Và phép đo bác hai giả thuyết của tôi về chính mẫu ấy:** ô 6 **không** phải người giữ bóng (`nguoi_giu = -1` ở cả ba mốc), anh ta cách bóng **21,66 m**, và quả bóng **đứng yên** — nên cả (i) và (ii), vốn nhắm vào **người dẫn**, để con số ấy **y hệt đến từng chữ số**. Nó là một **hệ quả lan**: bóng nằm chờ ⇒ `dBong` khác ⇒ đích của 21 người khác ⇒ một mốc `tachChen` bẻ đường ô 6 **33,93°** thay vì ≤ 30°. ⚠️ Lề `GOC_LECH_TACH_CHEN` **không nới được** (một phép kiểm cùng file đòi nó `<= TOC_QUAY_NHANH`), nên nâng lề là **giấu cả một lớp** để che một mẫu; một con số **đếm được** thì mẫu **thứ hai** làm phép kiểm đỏ. Khuôn chép từ *"NGOẠI LỆ CÓ TÊN của T857"*. 📌 Nếu lát 2 đẩy nó lên hai, ba mẫu thì cách này **phải bị bỏ**, không được nới tiếp. 📌 **Đường thoát khỏi đánh đổi vẫn là đường D185 đã chỉ**, không một núm ở đây: đưa phép giãn và phép dẫn vào **ĐÍCH** rồi để `buocCoHoc` tự đi cho nợ bằng **0 theo cấu trúc**. Chưa ai đo nó. |
| **D189** | ❗❗ **Hình khối là một HỘP, và chỗ đứng được CHUẨN HOÁ vào hộp ấy — nên bề khối là một tính chất cấu trúc, không một con số đo được** | **`hinhKhoi` trả `{tamDoc, tamNgang, daiDoc, daiNgang}`; `choDungKhoiMet` xếp lưới 12 vùng vào hộp rồi ÁNH XẠ HỘP BAO của mười người ngoài thủ môn lên đúng cái hộp.** Task **T832**. | (a) Nhân hai bảng tỉ lệ với một hệ số. (b) Đặt từng ô theo tỉ lệ **tuyệt đối** trong hộp, không chuẩn hoá. (c) Giữ hai bảng, chỉ dời tâm. | 🧮 **(b) bị loại vì nó làm bề khối phụ thuộc SƠ ĐỒ.** Bề chỉ bằng `daiDoc` khi **cả hai** dải đầu-cuối có người; `2-3` không có ô tấn công nào nên khối của nó chỉ `2/3` bề, còn `2-2` và `3-2` bỏ trống **dải 2** (xem bảng sơ đồ ở báo cáo đọc nền). Lúc ấy **AC-40.1 xanh trên một sơ đồ và đỏ trên sơ đồ khác**, mà **không một phép đo nào của `doMucDich.ts` thấy được** — nó chỉ chạy `4-4-2`, sơ đồ duy nhất mà 10 mã `MA_TRAN_CO_DINH` dùng. Phép chuẩn hoá cho ba sơ đồ thử (`4-4-2`, `4-3-3`, `5-3-2`) **cùng** một bề, và một `it` ghim điều ấy. ⚠️ **(a) và (c) không trả được AC-40.5**: hiệu của một hằng số với chính nó là **0**, đúng lập luận **D165**. 📌 **Phép chuẩn hoá là một phép affine hệ số dương, nên nó là một ĐƠN ÁNH** — ba lời hứa của `T814` còn nguyên, và một `it` quét `3 sơ đồ × 2 bên × 35 chỗ bóng × 45 cặp` đòi mọi cặp cách nhau hơn `6,01 m` (ngưỡng hai đĩa vẽ rời nhau). 🐞 **Và phép chuẩn hoá HẤP THỤ một thứ, nói ra chứ không gỡ lặng lẽ:** `LUI_VE_SAN_MINH = 6` — con số **người dùng chốt bằng mắt** ngày 2026-11-26 để chữa *"11 cặp khiêu vũ"* — là một phép **tịnh tiến đều** của cả 11 ô, nên hộp bao dịch theo và phép chuẩn hoá **triệt tiêu** nó. Nó **không** thành vô nghĩa: nó giữ nguyên việc của mình trong `lui-ve-giu-khoi` của `mucDich.ts`. Thứ thay nó ở lớp chỗ đứng là `LUI_TAM_KHOI` — mỗi đội lùi tâm khối về sân mình, nên hai khối vẫn tách. **Và ba dây bẫy sa bàn của spec 011 (R80) XANH sau T832**, nên việc tách ấy đo được chứ không chỉ khai. 🧮 **Hai dẫn xuất thay hai con số gõ tay:** `HE_SO_TAM_NGANG = 1 − daiNgang/RONG_SAN` là biên **chặt** mà hộp còn trong sân, nên `tamNgang` **tăng chặt** theo `bong.y` trên cả sân và **không cần một phép kẹp nào** — một phép kẹp sẽ làm nó **phẳng** ở hai biên, đúng chỗ AC-40.3 có sức phân biệt cao nhất. `SO_DAI_LUOI`/`SO_COT_LUOI` lấy từ `CAC_DAI.length`/`CAC_COT.length`, nên lưới đổi thì phép xếp đổi theo. |
| **D190** | ❗❗ **AC-40.1 KHÔNG dựng được từ hình khối — người dùng chốt MỞ RỘNG phạm vi T832 sang `mucDich.ts` ngày 2026-12-02** | **Thêm `kepDocTrongKhoi` và kẹp thành phần DỌC của `giu-vi-tri`, `chay-cho-sau-lung`, `lui-ve-giu-khoi` vào trong hộp; `kem-nguoi` để TỰ DO.** `BoiCanhNguoi` nhận thêm trường `khoi`. | (a) Đóng T832 với những gì nó trả được, AC-40.1 thành một task mới. (b) Xem lại chính ngưỡng 70% của spec. (c) Kẹp cả `kem-nguoi`. | 📊 **BẰNG CHỨNG rằng hình khối một mình không đủ, và nó là một ĐỘ DỐC SAI DẤU:** nén `DAI_KHOI_DOC` từ `57,75` xuống `20` làm bề dọc đo được đi `59,79 → 46,33` m, tức **−0,116 m trên mỗi mét hộp** — gần như không đòn bẩy, và chiều thì ngược với trực giác. 🧮 **Chẩn đoán đọc được từ cột mục đích của tệp xuất (`khoa_muc_dich`, T848 vừa dựng):** đầu **sâu** của dải do `giu-vi-tri` giữ ở **82,29%** số mốc, đầu **cao** do `chay-cho-sau-lung` giữ ở **64,83%**; bỏ `giu-vi-tri` ra thì dải còn **16,32 m**, chỉ `giu-vi-tri` + `lui-ve-giu-khoi` thì **21,84 m**. Tức dải dọc do **đích của mục đích** giữ, và cả ba mục đích ấy nhắm ra **ngoài** hộp — về phía bóng, về đường việt vị, về tâm chỗ đứng thật. 📌 **Vì sao trục NGANG không cần phép kẹp nào:** bốn đích ngang vốn đã quanh hộp, nên **AC-40.2 đi 8,52% → 97,25% chỉ bằng hộp**. Sự bất đối xứng giữa hai trục là một **phép đo**, không một lựa chọn. ⚠️ **(c) bị loại BẰNG PHÉP ĐO, không bằng lý lẽ:** kẹp cả `kem-nguoi` mua **+0,6 điểm** cho AC-40.1 (`51,68% → 52,28%`) mà mất **13 điểm** của AC-41.15 (`50,92% → 37,83%`) — một người kèm bị kẹp trong khối thì thôi theo được đối thủ của mình ra ngoài khối, đúng thứ AC-41.15 đo. 📊 **KẾT QUẢ:** AC-40.2 **ĐẠT** (8,52% → **97,25%**, dải `39,97 m`); AC-40.3 lề `0,074 → **0,249**` (`r` `0,674–0,770 → 0,849–0,897`); AC-40.1 `33,15% → **51,68%**` (×1,56, dải trung bình `47,26 → 36,07 m` — **vào giữa dải 30–40**) nhưng **CHƯA ĐẠT** ngưỡng 70%; AC-40.5 `+1,090 → +1,250` m. ⚠️ **Lát này KHÔNG được khai AC-40.1 là đạt**, và `T835` phải báo `51,68%` — xem **R86**. 📌 **BỐN vế của US-41 cũng dịch, và một trong bốn là CÁI GIÁ:** AC-41.7 vượt `16,04% → **13,36%**` (lề 3,96 → **6,64** điểm, **tốt lên**), AC-41.15 `46,27% → **53,40%**` (tốt lên), AC-41.14 `70,63% → **69,92%**` (xấu đi 0,7 điểm), và ❌ **AC-41.4 `63,50% → 53,11%` — mất 10,4 điểm**. Vế cuối là cái giá mà AC-40.1 mua: nén bốn mục đích sân về cùng một đoạn `daiDoc` làm hai nhóm hướng ít cách nhau trên 90° hơn, đúng chiều ngược với cả nội dung của US-41. 🐞 **Và một vế của spec 007 MẤT MẪU:** `AC-38.5(khống chế)` về **0** và vào lại `VE_CHUA_CO_MAU` — nó rời danh sách ấy ở T829 với **2 mẫu**, tức một mẫu do may, nên mất nó nói rằng vế ấy **chưa bao giờ** thật sự được đo. |
| **D191** | ❗❗ **AC-38.10(c) VỠ do T832, và phép đo BÁC cả hai đường mà R85 đề ra — thứ chữa được là GIỚI HẠN BƯỚC DỌC CỦA KHỐI** | **`BUOC_DOC_MOI_PHA` — tâm dọc khối dời nhiều nhất `TRAN_TOC_DO_TUYET_DOI × BUOC_MOI_HANH_DONG × DT_MOC / 2 = 9` m mỗi biên chuỗi.** Cộng một phép nới trần của quả bóng dẫn khi phải thế mới giữ tiếp xúc. | (a) **Trần tốc độ riêng cho trợ lý** — đường R85 chỉ, và người dùng chốt ngày 2026-12-02. (b) Làm trơn **đích** của trợ lý — đường thứ hai của R85. (c) Người dùng xem lại AC-38.10. | 📊 **(a) ĐÃ DỰNG VÀ ĐÃ ĐO LÀ MÃ CHẾT.** `TRAN_TOC_DO_TRO_LY = TRAN_TOC_DO_TUYET_DOI × √2 ≈ 12,73` m/s, dẫn xuất đàng hoàng (trần `9` của cầu thủ là ngân sách **hai chiều**; trợ lý đi trên **một** trục, nên thành phần theo `x` của một cú chạy chéo 45° chỉ là `9/√2`). Lệch đo được **y hệt đến từng chữ số**: `25,065202713012695` trước và sau. 🐞 **Lý do, đo tận mẫu:** ở mẫu tệ nhất vận tốc trợ lý là **0,899 m/s** — tốc độ chưa bao giờ là thứ bó, mà là **trần gia tốc** trong vài mốc đầu sau một cú nhảy. Và sâu hơn: nhìn 11 toạ độ của mẫu ấy, **cả hàng thủ dời 24,5 m trong một mốc**, nên **lệch lớn nhất bằng đúng cỡ cú nhảy** — nó xảy ra ở *thời điểm* nhảy, chỗ mà không trần tốc độ hay gia tốc nào với tới. ⚠️ **(b) còn tệ hơn (a):** làm trơn đích cho trợ lý đuổi **chậm hơn**, tức lệch **tăng**. R85 đã khai (b) *"chỉ xử được nguyên nhân lần này"*, và phép đo cho thấy nó **không** xử được nguyên nhân nào. ✅ **Nguyên nhân thật là T832 nối hàng thủ cuối vào chỗ quả bóng ở BIÊN PHA, và quả bóng dời chỗ TỨC THỜI ở mỗi biên** — một đường chuyền xong là bóng đã ở chỗ mới, nên cả khối tụt theo trong một mốc. 🧮 **Và giới hạn phải là MỘT NỬA tốc độ người nhanh nhất, không phải bằng:** ở `18` m một pha (đúng quãng người nhanh nhất đi được) khối dời **9 m/s** — **bằng** trần của trợ lý, nên anh ta **giữ** được khoảng cách mà không bao giờ **khép** lại được; lệch chỉ về `24,29`. Ở một nửa, anh ta khép nhanh hơn khối mở, và lệch về **dưới `24,6`** — tức **dưới cả mức trước T832** (`24,5173`). 📌 **Giá của nó NHỎ, đo trên 10 mã:** AC-40.1 tỉ lệ `0,5168 → 0,5186`, AC-40.2 `0,9725 → 0,9708`, `r` `0,8488–0,8966 → 0,8408–0,8949`. Khối chậm hơn gần như không tốn gì, vì ba vế ấy đo **hình dạng**, không đo **độ bám**. 🐞 **Một lỗ thứ hai lộ ra cùng lượt, và nó là một TIỀN ĐỀ bị phá:** chứng minh của **T858** rằng *"`nguoi_giu` luôn nêu tên người dẫn"* dựa vào *"chân dời không quá `tran`"* — nhưng `nd` là chỗ anh ta đứng **sau `tachChen`**, và phép tách dời người **tức thời**. Khối mới cho người đứng gần nhau hơn ⇒ phép tách mạnh hơn ⇒ chân rời bóng quá `TAM_CHAM_BONG` ⇒ quả bóng thành một *đường chuyền* `6,4` m/s, dưới sàn `12` m/s của **AC-38.6**, ở **2** mốc trên 20 mã. Chữa bằng cách nới trần của quả bóng lên `TRAN_TOC_DO_TUYET_DOI` **chỉ ở** những mốc phải thế mới giữ tiếp xúc — giữ được **cả hai** bất biến cùng lúc. |
| **D174** | **Mục 4.5 nội suy đích thủ môn tới *"điểm chắn góc sút"*, mà cái điểm ấy chưa ai định nghĩa** | **Định nghĩa bằng hằng số đã có, không thêm con số nào:** `diemChanGocSut` là điểm trên **phân giác của góc (cột gần — bóng — cột xa)**, cách **tâm vạch vôi** đúng `SAU_VONG_CAM = 16,5` m. Bóng ở gần hơn thế ⇒ chính vị trí bóng. Dùng `Y_COT_GAN`, `Y_COT_XA`, `SAU_VONG_CAM`, `TAM_Y` của `hinhHocSan.ts`. | (a) Lấy điểm trên đoạn [tâm vạch vôi → bóng]. (b) Chọn một khoảng cách mới (ví dụ 6 m). | 📌 **Ba điều kiện phải thoả cùng lúc, và định nghĩa này thoả cả ba:** nó **xác định hoàn toàn** (một giao điểm tia–đường tròn, một nghiệm về phía khung thành), nó **không thêm một hằng số nào** vào repo, và nó **đúng với cái tên**: phân giác là đường mà đứng trên đó thì hai khoảng hở hai bên người bằng nhau — tức *"chắn góc sút"* theo nghĩa hình học, không phải theo nghĩa ước lệ. (a) rẻ hơn nhưng đường tâm-vạch-vôi → bóng **không** phân giác góc ấy, nên cái tên sẽ sai; (b) thêm một con số không ai đo. ⚠️ **Cái giá, và nó lớn:** `chonViTri = 1` đẩy thủ môn ra **16,5 m** khỏi vạch vôi, và `kepDichThuMon` **không chặn** điều đó — hộp của nó là **35 m** (`MOT_PHAN_BA_SAN`). Nên `T840` phải đo lại **AC-30.7 của spec 005** chứ không được cho rằng nó còn đúng. 📌 Chỉ số thiếu ⇒ `chonViTri = 0` ⇒ **đứng trên vạch vôi**, đầu an toàn của dải — xem D172 về hai quy ước lui. |
| **D175** | ❗ **Mục đích đi vào lô bằng đường nào — `ghiMoc` có ĐÚNG MỘT nơi gọi sản phẩm, và nó không biết mục đích** | **`MocDaDien` nhận thêm `cacMucDich: readonly number[]` (22 ô), và `dienPha.ts` chỉ *chuyển tiếp*.** Nhánh không có `thucTheCuaMoc` ghi 22 số **0**, tức `maMucDich['giu-vi-tri'] = 0` — nên **D175 ghim luôn rằng `giu-vi-tri` là mã 0**. `khoa_muc_dich` của `KhoiMocMong` là trường **bắt buộc**, không phải tuỳ chọn. | (a) `dienPha.ts` tự suy mục đích. (b) Cho `oMucDich` một tham số thứ năm của `ghiMoc` mà `dienPha.ts` truyền mảng rỗng. (c) Để `khoa_muc_dich` là trường tuỳ chọn (`?`) để không phải sửa tệp kiểm nào. | 🐞 **Bản trước của `T847` liệt `loMoc.ts`, `loMoc.test.ts`, `tranLienTuc.ts` — và bỏ sót `dienPha.ts`, nơi gọi `ghiMoc` SẢN PHẨM DUY NHẤT** (`dienPha.ts:221`; `grep` cho 11 nơi gọi khác và **cả 11 đều trong `loMoc.test.ts`**). `MocDaDien` và `ThucTheCuaMoc` cũng sống ở đó. (a) vỡ đúng điều chú thích của `MocDaDien` đã nói trước về `nguoiGiuTaiMoc`: *"File này không biết — và không được biết — điều đó… nên nó **hỏi** nơi gọi thay vì tự suy"*. Mục đích là **cùng một loại** thông tin, nên nó đi **cùng một đường**, và đó là lý do chọn `MocDaDien` chứ không chọn (b). (c) rẻ nhất hôm nay và **đắt nhất về sau**: một tệp v2 thiếu mục đích sẽ **không phân biệt được** với một tệp v1 ở tầng kiểu, nên `tsc` thôi gác AC-41.2. 🐞 **Và hệ quả biên dịch mà bản trước bỏ sót:** `doCoHoc.test.ts:441` dựng `tepSach()` bằng một **object literal `TepXuat` đầy đủ**, nên một trường bắt buộc mới ở `KhoiMocMong` làm **`tsc` đỏ** — file ấy phải nằm trong danh sách của `T848`. Đã kiểm: `doCoHoc.ts` tra cột **bằng tên** và **không** đọc `phien_ban` hay độ dài hàng, nên `PHIEN_BAN_TEP` 1 → 2 và 22 cột nối **sau** khối 25 ô **không** làm bộ đo sai — vỡ duy nhất là vỡ **kiểu**. |
| **D176** | **`T839` sửa ba file sản phẩm mà không có một file test nào** | **`T839` nhận thêm `theLucCoHoc.test.ts` (hàm thuần `quangDuongCongDon`) và `doMucDich.test.ts` (dải 9–12 km / 5–6 km là phép đo mức trận).** Và **`T841` mất dấu `[P]`**: nó phụ thuộc `T839`. | (a) Để `T843` gánh toàn bộ phần test của lát 3. (b) Giữ `[P]` của `T841` và tin vào may mắn. | 🐞 **(a) vỡ chính cổng mà mục 7 của plan này viết ra:** *"không task nào ở đây xong mà không có test — đó là cổng chặn, không phải lựa chọn"*, và hiến pháp mục 4 đòi unit test cho `engine`. `quangDuongCongDon` là một **hàm thuần mới**, nên nó thuộc tầng một của bảng 7.1, không thuộc tầng hai. 🐞 **(b) sai theo dữ liệu:** `T839` chạm `theLucCoHoc.ts` và `tranLienTuc.ts`; `T841` chạm **cả hai** file ấy. Đây là **cặp `[P]` sai thứ ba** tìm được bằng phép kiểm máy (hai cặp trước: T841–T842 cùng `theLucCoHoc.ts`, T845–T846 cùng `hanhDong.ts`) — nên phép kiểm ấy phải chạy **so mọi cặp task không có quan hệ phụ thuộc**, không chỉ so các cặp liền số. Giá: chuỗi phụ thuộc dài nhất **27 → 28** (rồi **→ 30** vì **D177**); số task song song vẫn **5**, vì `T859` vào đúng chỗ `T841` ra. |
| **D177** | ❗ **Hai cổng của plan này là CÂU CHỮ chứ chưa phải cạnh trong đồ thị phụ thuộc** | **Cả hai thành cạnh:** `T825` phụ thuộc `T821`, và `T830` phụ thuộc `T823`. | (a) Để nguyên — hai cổng đã được viết rõ bằng chữ ở đầu `tasks.md`. (b) Thêm một phép kiểm chỉ **đọc** đồ thị mà không sửa nó. | 🐞 **Cả hai do phép kiểm `[P]` mới (D176) tìm ra, không do `/analyze`** — và cả hai cho `/implement` quyền chạy task theo một thứ tự **sai mà hợp lệ**. **(1)** Đầu `tasks.md` ghi *"không task nào của Phase 68–71 được bắt đầu khi `tranLienTuc.ts` còn `const daRut = 0`"*, nhưng `T825` ở **Phase 68**, chạm `tranLienTuc.ts`, và khai `Phụ thuộc: —` — nên cổng chặn **T821** không chặn được nó. **(2)** `doMucDich.ts` do `T822` **tạo ra** và `T823` điền nền, nhưng **không có đường phụ thuộc nào** từ `T830` (task đo đầu tiên sau lát 0) về hai task ấy — nên đồ thị cho phép bảy task đo (`T830`, `T835`, `T839`, `T843`, `T849`, `T851`, `T854`) chạy **trước khi file tồn tại**. Một cạnh ở `T830` xử cả bảy, vì sáu task kia đều là con cháu của nó. (a) là tin rằng người đọc sẽ nhớ một câu ở đầu file khi đang ở task thứ 25; (b) biết mà không sửa. 📌 **Bài học ghi lại:** một cổng chặn chỉ **là** một cổng khi nó là một cạnh — chữ nghĩa ở đầu file giải thích cổng, nó không thi hành cổng. |
| **D159** | Bộ đo của spec 009 nằm ở đâu | **Một file mới `doMucDich.ts`**, theo khuôn `doCoHoc.ts` nhưng **không** nhồi vào nó. | Thêm 20 vế mới vào `doCoHoc(tep)` đang có. | `doCoHoc.ts` là **749 dòng** và xuất **đúng một** hàm đo; nó **không có registry vế**, nên mọi phép đo mới phải vào trong thân một hàm vốn đã dài. Hai bộ đo tách ra thì mỗi bộ còn đọc được, và `doCoHoc.ts` giữ nguyên vai trò **lưới canh không-tệ-đi** của sáu món nợ spec 007 — một việc khác hẳn việc đo AC mới. **Dùng lại** từ `doCoHoc.ts`: khuôn `CAC_VE` / `VE_CHUA_CO_MAU` (một vế 0 mẫu **phải** được khai kèm lý do), khuôn mệnh đề mức-trận của AC-38.9 (`o = 'TRAN'`, `giay = 0`), và `bangCot` tra cột **bằng tên** từ hàng tiêu đề — cái cuối quan trọng vì **D151 thêm một cột**, và một bộ đo tra cột bằng chỉ số sẽ lệch hết. |
| **D160** | Ngân sách thời gian của chính bộ đo | **Mười mã trận cho phép kiểm AC mới, và nói ra giá: ≈ 3,3 giây.** | (a) Hai mã như `doCoHoc.test.ts` đang làm. (b) 200 mã như `sosanh.haiCheDo.test.ts`. | Đo được: một mã trận ≈ **330 ms** cho cả dựng tệp xuất và đo. (a) Hai mã **không đủ** cho các AC dạng *"ở ít nhất 70% số mốc thoả điều kiện"* — điều kiện lọc có thể để lại quá ít mẫu ở một mã lẻ. (b) 200 mã là **66 giây**, và `doCoHoc.test.ts:393` đã **từ chối** 5 mã chính xác vì 3 giây — tiền lệ của repo là không trả giá ấy ở phép kiểm chạy mọi lượt. 🐞 **Và một mệnh đề của bản đầu D160 là SAI, `/implement` tìm ra ngày 2026-11-29 — nó nói ngược chính repo.** Bản đầu viết: *"mọi `it` chạy 10 mã **phải khai `timeout` riêng** — thiếu nó là một phép kiểm đỏ vì hết giờ"*. Không đúng với một `it` **ĐỒNG BỘ**, và `coHoc.test.ts:798-805` đã ghi điều đó bằng chữ từ T715: *"một `it` ĐỒNG BỘ không bao giờ tự đỏ vì timeout, bởi đồng hồ của vitest nằm trên chính luồng đang bị chặn"* — kèm một số đo, một `it` **6.043 ms** vẫn **xanh**. Kiểm lại bằng máy hai lần độc lập ngày 2026-11-29: một `it` đồng bộ cháy 6.016 ms **XANH** với mặc định 5.000 ms, trong khi một `it` `async` y hệt thì **đỏ**. Hệ quả, và nó đổi cách canh giá: `timeout` ở đây là một **LỜI KHAI** về giá dự kiến, **không phải cái phanh**. Thứ canh giá thật là **con số ms ghi trong chú thích** cộng `--reporter=verbose` khi chạy — đúng cách T715 đã phải làm. Vẫn khai `timeout` (nó vô hại và nó nói ra ý định), nhưng **chú thích phải nói đúng lý do**, vì quy ước của repo là chú thích giải thích **VÌ SAO**. ⚠️ Giá **≈ 3,3 giây** cũng cần đo lại: 330 ms là con số của mã **đầu tiên**; các mã sau rẻ hơn. |

---

## 4. Mô hình dữ liệu

Spec 009 **không thêm một trường nào** vào bản ghi trận, tệp sao lưu hay IndexedDB. Ba chỗ đổi,
cả ba đều là **trạng thái sống trong RAM** hoặc **đầu ra một chiều**.

### 4.1 Hai danh mục đóng thành hai union

```ts
// src/engine/lienTuc/mucDich.ts
export type MucDich =
  | 'giu-vi-tri' | 'chay-cho-sau-lung' | 'kem-nguoi' | 'lui-ve-giu-khoi'
  | 'giu-khung' | 'bo-tro-hang-thu'          // chỉ thủ môn

// src/engine/lienTuc/hanhDong.ts
export type HanhDongNguoi =
  | 'khong-che' | 'chuyen-ngan' | 'chuyen-dai' | 'dan-bong' | 'dut-diem'
  | 'bat-bong' | 'pha-bong' | 'phat-bong'    // thủ môn
  | 'ap-sat' | 'cat-duong-chuyen'            // phòng ngự

export type NhanhQuyetDinh =
  | 'dut-diem' | 'chuyen-tot-hon' | 'dan-len' | 'giu-hoac-lui'   // AC-41.12
```

Union chứ không `string`: trình biên dịch bắt được một mục đích lạ, và `MA_MUC_DICH` dưới đây
là `Record<MucDich, number>` nên **thiếu một mục là lỗi biên dịch**, không phải một ô trống
trong tệp xuất.

### 4.2 Trạng thái người, mang qua biên phút

```diff
  export interface TrangThaiLienTuc {
    readonly tran: TrangThaiTran
    readonly maTran: string
    readonly chiSoMoc: number
    readonly coHoc: readonly TrangThaiCoHoc[]
    readonly dieuKien: DieuKienTran
    readonly mocDaGhiTruoc: number | null
+   /** 22 ô người; ô trọng tài và ô bóng không có. */
+   readonly nguoi: readonly TrangThaiNguoiLienTuc[]
  }

+ export interface TrangThaiNguoiLienTuc {
+   readonly mucDich: MucDich
+   /** `chiSoMoc` của lần chọn mục đích gần nhất — cổng của AC-41.19. */
+   readonly mocChonMucDich: number
+   /** Ô người đang kèm, hoặc `-1`. Giữ qua các mốc để AC-41.15 đơn điệu. */
+   readonly oDangKem: number
+   /** Thể lực CƠ HỌC, 0–100. KHÔNG phải `theLuc` của v6. */
+   readonly theLucCoHoc: number
+   /** Quãng đường tích luỹ, mét — nguồn của AC-40.10 và AC-40.11. */
+   readonly quangDuong: number
+   /** Đã dính chấn thương trong trận này chưa (AC-40.14). */
+   readonly chanThuong: boolean
+ }
```

⚠️ **Vì sao `theLucCoHoc` là một trường RIÊNG, không phải `tran.ben[x].theLuc`.** Thể lực của
v6 (`theLuc.ts`) chạy **mỗi phút**, giảm theo *chỉ số Thể lực × cường độ pressing*, và nó **ăn
vào kết cục** qua `heSoTheLuc` → `sucManh` → pha bóng. AC-40.7 đòi thể lực giảm theo **quãng
đường đã chạy**, AC-40.18 đòi thời tiết nóng làm nó giảm nhanh hơn 10–20% — sửa `theLuc.ts` để
đạt hai AC ấy là **đổi tỉ số của mọi trận**, tức vỡ đúng lời hứa nền của spec. Xem **D149**.

### 4.3 Lô mốc: một mảng mục đích RIÊNG, không nới `STRIDE`

```diff
  export interface LoMoc {
    readonly oLieu: Float32Array        // stride 8, 26 thực thể — KHÔNG đổi
    readonly oTieuDe: Int32Array        // 2 ô mỗi mốc — KHÔNG đổi
+   readonly oMucDich: Int8Array        // 22 ô mỗi mốc, mã 0..5
    soMocDaGhi: number
    readonly sucChua: number
  }
```

Giá, **đo thật ở T847**: `120 mốc × 22 × 1 byte = 2.640 byte` một lô, và `soByteCuaLo`
đi `100.800 → 103.440` (**+2,62%**). Con số dưới lấy nền `oLieu` riêng — 2.640 / 99.840 byte hiện
có. Nới `STRIDE` 8 → 9 thì giá là `120 × 26 × 4 = 12.480 byte` (**+12,5%**) và nó bắt **ba
trọng tài cộng quả bóng** mang một trường vô nghĩa. Xem **D150**.

### 4.4 Tệp xuất: một khoá thêm vào khối mỏng

`KHOA_NGUOI` **không đổi** — nó là khoá theo **ô**, và khối mỏng có **25 ô** gồm ba trọng tài
(**D151**). Mục đích đi vào một khoá tiêu đề **thứ ba**:

```diff
  export interface KhoiMocMong {
    readonly khoa_bong: readonly string[]      // ['x','y','z','nguoi_giu']
    readonly khoa_nguoi: readonly string[]     // ['x','y','huong_nguoi'] — KHÔNG đổi
+   /** 22 cột, một mã mục đích mỗi ô người. Nối SAU khối 25 ô. */
+   readonly khoa_muc_dich: readonly string[]
    readonly hang: readonly (readonly number[])[]
  }
```

```diff
  readonly dinh_dang: {
    readonly phien_ban: number                 // 1 → 2 (D162)
    …
+   /** Mã → tên mục đích. Đây là bảng tra mà AC-41.2 nói tới. */
+   readonly ma_muc_dich: Readonly<Record<string, MucDich>>
  }
```

**Độ dài một hàng thành một mệnh đề kiểm được:**

```
hang.length === 1 + 4 + 25×3 + 22 === 102          (trước: 80)
```

Cộng một phép kiểm khẳng định **ba ô trọng tài KHÔNG có mã mục đích** — vì 22 ≠ 25, và đó chính
là điều phương án (a) của **D151** làm sai.

**Giá đã đo, không ước** — nền đo ở `tepXuat.test.ts:42`, ca xấu `Z0019XQ4B`:

| | byte | % của trần 11.000.000 |
|---|---|---|
| hôm nay | 5.332.957 | 48,48% |
| **sau khi thêm 22 cột** | **5.616.344** | **51,06%** |
| nếu `muc_dich` + `hanh_dong` khung dày cũng thành chuỗi | 6.122.144 | 55,66% |

Phép tính khớp đến từng byte: `6.440 hàng × 44,00 byte + 27 byte khoá tiêu đề = 283.387`. Khối
mỏng `2.693.890 → 2.977.277` (+10,5%). AC-41.21 vẫn đòi **đo lại và báo số thật** sau khi dựng —
bảng trên là số học, chưa phải phép đo.

⚠️ **MỘT KHÁI NIỆM, HAI CÁCH MÃ HOÁ TRONG CÙNG MỘT TỆP — nên phải có một vế canh chúng khớp.**
Khối mỏng mang **mã số** `0..5`; ô `muc_dich` của khung dày khai kiểu `string | null`
(`tepXuat.ts:159`) nên nó mang **mã định danh chữ**. Cả hai **đều** được điền — giả định mục 10
của spec nói *"dữ liệu trận đã có sẵn hai chỗ trống… để trống đúng vì chờ spec này"*, và điền
một nửa là trả một nửa, để `tinh_huong` — khối người đọc **bằng mắt** — vẫn `null`. Nên
`doMucDich.ts` mang thêm một vế: **ở mọi mốc có cả hai dạng, mã số tra qua `ma_muc_dich` phải ra
đúng chuỗi của khung dày.** Vế ấy có **ca ngược bơm được** (sửa một mã số rồi đòi vi phạm), nên
nó là một vế thật chứ không phải một lời hứa.

Khung dày điền hai khoá `hanh_dong` / `muc_dich` **đang là `null`** — không thêm khoá, nên hình
dạng *"đúng tám khoá mỗi `cau_thu`"* của mục 15 còn nguyên.

### 4.5 Hai công thức suy diễn — **đây là chỗ AC-40.17 và AC-41.22 nói tới**

Hai AC đòi công thức *"ghi trong spec"*. **D158** đọc nó là *"ghi trong tài liệu đặc tả, không
phát minh trong code"*, và đây là chỗ. Cả hai **chuẩn hoá từ dải 1..20** đúng khuôn
`sucManh.ts:86` đã dùng (`(tb − 1) / (20 − 1)`), không phải 0..20 — một chi tiết nhỏ nhưng sai
nó là lệch 5% ở mọi giá trị.

```
chuanHoa(c) = (kẹp(c, 1, 20) − 1) / 19        → [0, 1]
```

**Khả năng chọn vị trí của thủ môn** (AC-40.17). Ba chỉ số, **đều nằm trong 8 chỉ số chung mà
thủ môn điền cộng 3 chỉ số riêng** (`attributes.ts:31-35`, `:42-51`):

```
chonViTri = 0,45 · chuanHoa(phan-xa)
          + 0,35 · chuanHoa(bat-bong)
          + 0,20 · chuanHoa(quyet-doan)
```

Thủ môn giỏi chọn vị trí **đứng cao hơn và lệch theo bóng nhiều hơn**: đích của `giu-khung` nội
suy giữa tâm vạch vôi và **điểm chắn góc sút** theo đúng `chonViTri`. ⚠️ **Không dùng
`doc-tinh-huong` hay `nhan-quan`** — thủ môn **không điền** hai chỉ số ấy, nên chúng rơi về giá
trị lui (`sucManh.ts:66`) và làm mọi thủ môn giống nhau. Đó là **D156**, và nó sửa ví dụ trong
AC.

**Điểm chắn góc sút, định nghĩa đủ để dựng** (**D174**). Bản trước của mục này dùng cái tên ấy
mà **không định nghĩa nó**, nên `T840` không dựng được. Nó là:

```
phanGiac   = chuẩnHoá(cộtGần − bóng) + chuẩnHoá(cộtXa − bóng)   // cột ở Y_COT_GAN / Y_COT_XA
chắn       = điểm trên tia (bóng, phanGiac) cách tâm vạch vôi đúng SAU_VONG_CAM = 16,5 m
             (bóng gần tâm vạch vôi hơn 16,5 m ⇒ chắn = chính vị trí bóng)
đích        = (1 − chonViTri) · tâm_vạch_vôi + chonViTri · chắn      // rồi qua kepDichThuMon
```

Không một hằng số mới nào: `Y_COT_GAN`, `Y_COT_XA`, `SAU_VONG_CAM`, `TAM_Y` đều của
`hinhHocSan.ts`. ⚠️ **Và cái giá phải nói trước:** `chonViTri = 1` đẩy thủ môn ra **16,5 m** khỏi
vạch vôi, mà `kepDichThuMon` **không chặn** — hộp của nó là **35 m** (`MOT_PHAN_BA_SAN`). Nên
`T840` **đo lại AC-30.7 của spec 005**, không cho rằng nó còn đúng.

**Phép đọc chỉ số, và nó cần một ngoại lệ đã được ghi tên** (**D172**). `chuanHoa` nhận giá trị
chỉ số thô, mà việc **lấy** giá trị ấy phải phân nhánh chỉ số thủ môn / chỉ số sân và phải có
đường lui khi hồ sơ khuyết — đúng việc `giaTriChiSo` (`sucManh.ts:66`) đang làm. Hàm ấy
**chưa được xuất**, và `sucManh.ts` nằm trong ba file mà cổng RA số 5 đòi diff **rỗng**. `T859`
sở hữu đúng một dòng sửa ấy; **D172** ghi diff mong đợi từng ký tự. ⚠️ Đường lui là
`CHI_SO_MIN` ⇒ `chuanHoa = 0` — **đầu an toàn**, không phải giữa dải. Repo có **hai** quy ước lui
(`coHoc.ts` lui về giữa: `tocDoToiDa(undefined) === tocDoToiDa(10)`), nên đây là một **lựa chọn**
và nó được chọn để khớp hàm đang dùng lại.

**Độ mạo hiểm** (AC-41.22). Nhóm `tinh-than` có đúng **hai** mã, và dùng cả hai:

```
doMaoHiem = 0,60 · chuanHoa(nhan-quan)
          + 0,40 · chuanHoa(quyet-doan)
```

⚠️ **Không có chỉ số *"bình tĩnh"*** trong 18 mã của repo — đó là **D157**.

**Ngưỡng đứng yên** (AC-41.6, **D173**). ✅ **Người dùng chốt 2026-11-29 — đo TỐC ĐỘ, không đo
dịch chuyển.** Không có hằng số mới nào:

```
NGUONG_DUNG_YEN = 0,3 m/s                      // ĐÃ CÓ, tepXuat.ts:97
đứng im ⟺ tốc_độ(ô, giữa hai mốc) < NGUONG_DUNG_YEN
tốc_độ  = |Δvị trí| / Δt, Δt lấy từ cột `t` của chính hai hàng ấy
```

Đó là **chính** ngưỡng mà `trangThaiCuaNguoi` (`tepXuat.ts:221`) dùng để gọi một người là
`dung_yen` trong dữ liệu trận mà bộ đo đọc, nên spec 009 **không thêm một cái tên thứ hai** cho
cùng một ý. 🐞 **Bản trước của khối này đề xuất `NGUONG_DUNG_YEN_MET = 0,01` m và nó ĐÃ BỊ GỠ**
— hai cái tên cách nhau bốn ký tự cho hai đại lượng khác nhau là đúng cái bẫy trôi mà repo đã
bắt bốn lần. ⚠️ **Không lẫn với 0,2 m của AC-41.4** — con số ấy lọc **ý nghĩa hướng** của một
vectơ, không đo đứng yên.

⚠️ **Cái giá của phép SUY tốc độ, và nó phải nằm cạnh con số:** khối mỏng **không có cột tốc
độ** (`KHOA_NGUOI = ['x','y','huong_nguoi']`), nên tốc độ suy từ hai mốc và mang `LE_TOC =
LE_QUANG / DT_NHO_NHAT = 0,04` m/s — **13,3%** của ngưỡng 0,3. `doMucDich.ts` **không nới ngưỡng
thêm lề** (nới là tự cho mình một tỉ lệ thấp hơn thực tế); nó **đếm riêng** số lượt rơi vào dải
mờ `[0,26; 0,34]` m/s và báo ra: **11.162 / 1.278.500 = 0,87%**, nhỏ hơn khoảng cách từ 72,31%
tới 10% **tám mươi lần**.

Nền **28,2% / 66,08%** của **D168** đã được đo lại ở `T823` bằng đúng ngưỡng này: **72,3130%**
(924.522 / 1.278.500 lượt trên 10 mã) — xem bảng mục 9.

`doMaoHiem` vào **đúng một chỗ, và chỗ ấy phải chính xác** để AC-41.22 đạt mà kết cục không
đổi. Bốn `LoaiHanhDong` của v6 ánh xạ sang bốn nhánh của AC-41.12 **không phải 1:1**:

| `LoaiHanhDong` của v6 | Nhánh AC-41.12 | Có mơ hồ không |
|---|---|---|
| `sut` | `dut-diem` | Không |
| `re-bong` | `dan-len` | Không |
| `tat-canh` | `chuyen-tot-hon` | Không |
| `chuyen` | `chuyen-tot-hon` **hoặc** `giu-hoac-lui` | **Có** — và đây là chỗ duy nhất |

Với `chuyen`, nhánh phụ thuộc **hình học**: người đón (`pha.gan.nguoiChuyen`) tiến lên bao nhiêu
mét so với người chuyền. `doMaoHiem` đặt **ngưỡng** của chữ *"tốt hơn"*:

```
loiTien   = (x_người_đón − x_người_chuyền) theo hướng tấn công của họ
nguong    = NGUONG_TIEN_NEN · (1 − doMaoHiem)      // người mạo hiểm đòi ít hơn
nhánh     = loiTien > nguong ? 'chuyen-tot-hon' : 'giu-hoac-lui'
```

Nên **hai cầu thủ cùng một tình huống, độ mạo hiểm khác nhau, cho hai nhánh khác nhau** —
AC-41.22 đạt — trong khi **hành động của v6 vẫn là `chuyen`**, cùng người đón, cùng kết cục.
Thứ đổi là **tên** của quyết định, không phải quyết định.

📌 **Vì sao hai công thức này KHÔNG đổi kết cục dù chúng đọc chỉ số người dùng nhập.** Chúng
quyết **chỗ đứng** (`chonViTri`) và **tên của nhánh** (`doMaoHiem`) — xem bảng trên và hình ở
mục 3. Không con số nào trong hai công thức này đi ngược về `tran.ts`.

---

## 5. Contracts

| Tên | Input | Output | Lỗi có thể xảy ra |
|---|---|---|---|
| `phanMucDich` | `BoiCanhDoi` (đội hình, bóng, hàng thủ đối phương, kết cục chuỗi trước, phút, hiệu số, `rng`) | `readonly MucDich[]` dài 11 | Ném nếu đội hình khác 11 ô — một ô khuyết là một mốc khuyết |
| `dichTheoMucDich` | `MucDich`, `BoiCanhNguoi` (chỗ đứng, bóng, khối, hàng thủ đối phương, ô đang kèm) | `Diem` | Không ném; đích luôn được `trongSan` kẹp |
| `hinhKhoi` | `BoiCanhDoi` + `coBong: boolean` | `{ tamDoc, tamNgang, daiDoc, daiNgang }` | Không ném |
| `hangThuCuoiNgoaiThuMon` | `cacO: readonly Diem[]`, `ben: BenSan` | `number` (toạ độ dọc) | Không ném; đội dưới 2 người ngoài thủ môn → trả vạch vôi của họ |
| `kepSauHangThu` | `Diem`, `hangThuDoiPhuong: number`, `ben: BenSan` | `Diem` | Không ném |
| `phanUngMatBong` | `chiSoMoc`, `mocMatBong`, `rng` | `'ep-lai' \| 'lui-ve'` | Không ném |
| `theLucSauMotMoc` | `theLuc`, `quangDuongMoc`, `thoiTiet` | `number` trong `[0, 100]` | Không ném; kẹp hai đầu |
| `heSoTocDoTheoTheLuc` | `theLuc` | `number` trong `(0, 1]` | Không ném; bảo đảm trần ≥ `SAN_TOC_DO` |
| `chanThuongTaiMoc` | `theLucCoHoc`, `quangDuongMoc`, `rng` | `boolean` | Không ném |
| `chonViTriThuMon` | `HoSoCauThu` (`sucManh.ts:33`), `bong: Diem`, `ben: BenSan` | `Diem` | Không ném; đi tiếp qua `kepDichThuMon` |
| `doMaoHiem` | `HoSoCauThu` | `number` trong `[0, 1]` | Không ném; chỉ số thiếu → **0** (`CHI_SO_MIN`), không phải giữa dải |
| `giaTriChiSo` | `HoSoCauThu`, `AttributeId \| GkAttributeId` | `number` 1..20 | Không ném; chưa điền → `CHI_SO_MIN`. ❗ **Đã có ở `sucManh.ts:66` nhưng CHƯA xuất** — `T859` xuất nó, và đó là ngoại lệ duy nhất của cổng RA số 5 (**D172**) |
| `hanhDongCuaPha` | `HanhDong` của v6, `BoiCanhHanhDong` | `HanhDongNguoi` | Không ném — tập đóng, mọi `LoaiHanhDong` có ảnh |
| `nhanhCuaHanhDong` | `HanhDong` của v6, `BoiCanhHanhDong`, `doMaoHiem` | `NhanhQuyetDinh` | Không ném |
| `nguoiDonDuongChuyen` | `KetCucPhaV6`, `chiSoHanhDong` | `number` (ô người) hoặc `KHONG_AI_GIU` | Không ném; `gan` khuyết → không ai đón |
| `maMucDich` | `MucDich` | `number` 0..5, với `giu-vi-tri` = **0** | Lỗi **biên dịch** nếu danh mục thiếu một mục |
| `MocDaDien` | *(kiểu, `dienPha.ts:153`)* | thêm `cacMucDich: readonly number[]` dài 22 | `ghiMoc` ném nếu khác 22 ô. ❗ `dienPha.ts` **chỉ chuyển tiếp**, không tự suy — cùng lý lẽ chú thích của `nguoiGiuTaiMoc` (**D175**) |

**Hai chữ ký đáng nói riêng.**

`phanMucDich` nhận **cả đội** và trả **cả đội**, không nhận một người trả một mục đích. Đó không
phải tiện tay: ba AC và hai trường hợp biên đòi một tính chất của **tập hợp** — ít nhất một
người kèm người cầm bóng (AC-41.14), không hai người kèm cùng một đối thủ (mục 6), chỉ một
người đi vào một khoảng trống (mục 6). Mười một quyết định độc lập không thoả được chúng.

`hangThuCuoiNgoaiThuMon` tồn tại vì định nghĩa ấy **đã có hai bản chép tay** trong repo và bản
thứ ba sắp tới: một đoạn viết thẳng trong thân vòng lặp của bộ đo (`doCoHoc.ts:627-640`, vế
AC-38.10(c)) và một `function` nội bộ **không xuất** (`tranLienTuc.ts:455`, `hangThuCuoiCua`).
AC-41.7 là **con số đầu bài của cả spec** — 99,6% — nên định nghĩa nó phải sống ở **một** chỗ mà
cả ba nơi gọi, kèm một ca ngược. Hai bản chép tay là hai chỗ để trôi khỏi nhau, và khi chúng
trôi thì AC-41.7 **báo đạt ở bộ đo mà sai trên sân**.

`nguoiDonDuongChuyen` **suy** người đón từ `pha.gan.nguoiChuyen` — danh sách v6 **đã** rút, một
id cho mỗi bước `chuyen`/`re-bong`. Nên AC-41.11 *"đúng một đồng đội"* đúng **theo cấu trúc** và
**không tiêu một lần rút nào**.

---

## 6. Ánh xạ AC → thiết kế

**36 / 36 AC có nơi được hiện thực — phủ hết.**

📌 Bản đầu của plan này ghi `36/37`: AC-40.12 không phủ được vì thứ nó đo **không tồn tại trong
ứng dụng**. Người dùng chốt ngày **2026-11-28** chuyển nội dung AC ấy sang **spec đầu tiên sở
hữu huấn luyện viên máy**, nên spec 009 còn **36 AC** và bảng dưới phủ **hết**. Số `AC-40.12`
**không được dùng lại** cho nội dung khác — xem Non-goals của `spec.md`.

### US-40 — khối đội hình và thể lực (AC-40)

*Hình dạng khối:*

| AC | Được đáp ứng bởi |
|---|---|
| AC-40.1 | `khoiDoiHinh.ts` → `hinhKhoi(boiCanh)` trả **dải dọc đích** 30–40 m; `phanMucDich` cấp `lui-ve-giu-khoi` cho đủ người để khối co lại. Phép kiểm **P5** trong `doMucDich.ts`: đo dải dọc của 10 người ngoài thủ môn ở mọi mốc thoả điều kiện, trên nhiều mã, đòi ≥ 70% |
| AC-40.2 | Cùng `hinhKhoi`, dải ngang 35–45 m. Cùng phép đo, cột ngang. 🐞 **KHÔNG đạt sẵn — dự báo ✅ ≈38,08 m của mục 9 đã BỊ BÁC bằng phép đo:** `T823` đo được **29,33 m**, và **0 / 17.284** mốc nằm trong dải. Nên đây là một AC `T835` phải chuyển từ ❌ sang ✅, không phải một AC để canh hồi quy |
| AC-40.3 | `tamKhoiTheoBong` — tâm ngang khối là hàm **đơn điệu tăng** của `bong.y`. Hệ số tương quan ≥ 0,6 đo trên cả trận. Tương quan là **tính chất của công thức**, không phải một hiệu ứng phụ. ✅ **ĐẠT SẴN trước spec 009, và là AC DUY NHẤT đạt sẵn:** `T823` đo **r = 0,9310** (dải 0,9163–0,9481 trên 20 giá trị = 10 mã × 2 đội). Phép kiểm của nó ở lại làm **dây bẫy chống hồi quy**, vì **D165** thay chính hai bảng tỉ lệ đang làm nó affine |
| AC-40.4 | `phanUngMatBong(chiSoMoc, ketCucChuoiTruoc, rng)` — cửa sổ 3–5 s mở ở **biên chuỗi** (nơi v6 trả `mat-bong`), chọn `ep-lai` hoặc `lui-ve` từ **dòng rút 2**. Đọc được trong dữ liệu trận **qua chính cột mục đích**: `ep-lai` ⇒ ≥ 2 người `kem-nguoi`; `lui-ve` ⇒ tâm dọc khối lùi. **Không thêm một cột nào** |
| AC-40.5 | `hinhKhoi` nhận `coBong: boolean`; dải ngang khi có bóng = dải khi không có bóng **+ `GIAN_KHI_CO_BONG`**, hằng đặt ≥ 5 m và chỉ tồn tại ở một chỗ. Phép kiểm đo trung bình hai nhóm mốc trên cả trận |

*Thể lực:*

| AC | Được đáp ứng bởi |
|---|---|
| AC-40.6 | `theLucCoHoc.ts` → `THE_LUC_CO_HOC_DAY = 100`, dùng lại đúng con số `THE_LUC_DAY` của v6. Phép kiểm đọc mốc đầu trận |
| AC-40.7 | `theLucSauMotMoc(theLuc, quangDuong, cuongDo, thoiTiet)` — **trừ**, không bao giờ cộng. Đơn điệu là tính chất của phép trừ; phép kiểm quét mọi mốc của nhiều trận đòi không mốc nào tăng |
| AC-40.8 | `heSoTocDoTheoTheLuc(theLuc)` trả **0,9** khi thể lực < 60, nhân vào `tocDoToiDa(chiSoTocDo)` ở lời gọi `buocCoHoc`. **Đây là lần đầu `tocDoToiDa` được một dòng mã sản phẩm gọi** |
| AC-40.9 | ✅ **Đạt theo cấu trúc, và nói ra thay vì nhận công.** Bậc nhảy lớn nhất mà AC-40.8 có thể sinh là `8,6 × 0,10 =` **0,86 m/s**, **dưới** trần 1 m/s của AC-40.9 — kể cả khi `heSoTocDoTheoTheLuc` là một hàm **bậc thang**. Plan vẫn làm nó **liên tục** (dốc tuyến tính quanh ngưỡng 60) vì thế rẻ hơn là chứng minh lại, nhưng phép kiểm ở lại làm **dây bẫy chống hồi quy**: nếu ai nâng mức giảm của AC-40.8 lên quá 11,6% thì AC-40.9 đỏ |
| AC-40.10 | `quangDuongCongDon` tích theo mốc; dải 9–12 km là **đích hiệu chỉnh** của `khoiDoiHinh` (**R70**). ⚠️ Đo trên **trận đủ độ dài** (`tongPhutTran`, thực tế **94–99 phút**), không trên *"đúng 90 phút"* — tập ấy **rỗng** (**D167**). 📌 Và dải này **không đạt được** trong mô hình một hệ số: 9 km đòi `p ≥ 0,605`, mà ở `p` ấy bề ngang trần là 26,9 m, dưới sàn 35 m của AC-40.2 — bằng chứng thứ ba của **D165** |
| AC-40.11 | Cùng phép đo, lọc ô thủ môn; dải 5–6 km, cùng cách đọc *"trận đủ độ dài"* (**D167**). `kepDichThuMon` đã chặn thủ môn khỏi đi xa, nên con số này là **hệ quả của phép kẹp cộng hai mục đích GK** |
| AC-40.17 | `chonViTriThuMon` — công thức ở **mục 4.5**, ba chỉ số `phan-xa` + `bat-bong` + `quyet-doan`. ⚠️ **KHÔNG** dùng `doc-tinh-huong` như ví dụ của AC nêu: thủ môn **không điền** chỉ số ấy, nên nó làm mọi thủ môn giống nhau → **D156**. Phép kiểm: hai thủ môn chỉ số khác nhau, cùng tình huống → hai điểm khác nhau |
| AC-40.13 | `SAN_TOC_DO = 4` trong `theLucCoHoc.ts`, lấy neo từ `TOC_DO_LUI_TOI_DA = 4` của spec 007 — **một con số, một chỗ**. `heSoTocDoTheoTheLuc` kẹp dưới sao cho trần không xuống dưới sàn ấy |
| AC-40.14 | `chanThuongTaiMoc(rng, theLucCoHoc)` rút từ **dòng rút 2**, xác suất đặt sao cho trung bình 0–1 mỗi trận. ⚠️ Chấn thương ở đây là **trạng thái cơ học**: người ấy chạy chậm nhưng **không rời sân** và **không sinh một sự kiện nào** — v6 không có khái niệm chấn thương, và thêm một sự kiện là vỡ lời hứa nền → **D155**. Phép kiểm đo trung bình trên ≥ 20 mã |
| AC-40.15 | Đạt **theo cấu trúc**: chấn thương sống trong `TrangThaiLienTuc` và **không có đường nào ra tới hồ sơ cầu thủ**. Canh bằng `boundaries.test.ts` đã có cộng một phép kiểm so hồ sơ trước/sau trận **từng trường** |
| AC-40.18 | `theLucSauMotMoc` nhận `thoiTiet`; `HE_SO_THOI_TIET_THE_LUC` cho `'nong'` nằm trong 1,10–1,20. ⚠️ *"Thời tiết mát"* **không có trong danh mục** — **D166** đọc nó là `'am'`, và đó là một định nghĩa của **plan**, không của spec. Phép kiểm **giữ `maTran` rồi thay `dieuKien` bằng tay** khi dựng `TrangThaiLienTuc`, vì `dieuKienTuMaTran` là hàm thuần không nhận tuỳ chọn |
| AC-40.16 | `hinhKhoi` nhận `phut` và `hieuSoBanThang`; 15 phút cuối + đang dẫn ⇒ tâm dọc lùi ≥ `LUI_KHI_DAN = 3` m. ⚠️ *"15 phút cuối"* bắt đầu ở `tongPhutTran − 15`, tức phút **79–84** — không phải 75 (**D167**). Phép kiểm so trung bình hai cửa sổ 15 phút liền nhau |

### US-41 — mục đích của từng người (AC-41)

*Mục đích, và việc nó phải khác nhau:*

| AC | Được đáp ứng bởi |
|---|---|
| AC-41.1 | `phanMucDich(boiCanh) → readonly MucDich[11]` cho mỗi bên — một **phép phân công**, nên mỗi ô người luôn có đúng một mục đích. Kiểu TypeScript khai tường minh, không `null`. ✅✅ **ĐẠT, đo ở `T866`: 0 / 1.279.583 lượt sai** trên 10 mã. Phép đo đòi **HAI** điều, vì mục 3.1 là **hai** bảng: (i) mã tra được về `ma_muc_dich` của chính tệp, và (ii) **đúng bảng của vai ấy** — thủ môn mang mục đích thủ môn, cầu thủ sân mang mục đích sân. Một thủ môn mang `giu-vi-tri` thoả (i) mà vỡ (ii), nên gộp hai thứ là bỏ nửa sau; một ca ngược bơm đúng ca ấy |
| AC-41.2 | **Một cột mã số** thêm vào `KhoiMocMong` (mỗi hàng, mỗi ô người), danh mục khai trong `dinh_dang`. Khối mỏng phủ 100% trận nên đây là chỗ **duy nhất** thoả "mọi mốc". ✅ **ĐẠT ở `T848`** (kéo lên lát 1, **D187**): `khoa_muc_dich` **22** cột nối sau khối 25 ô, hàng mỏng **80 → 102** số, bảng `ma_muc_dich` **suy ra** từ `maMucDich` chứ không viết tay chiều ngược. ⏳ `T849` còn điền dạng **chuỗi** cho khung dày, nhưng AC-41.2 **không** đợi nó: khung dày chỉ có ~1.013 khung so với 6.440 hàng mỏng, nên nó không thoả được *"ở mọi mốc"* |
| AC-41.21 | `soByteCuaChuoi(chuoiTep(tep))` đã có từ T744/T745; phép kiểm báo số **trước và sau**, đòi < 11.000.000. 📊 **Nửa MỤC ĐÍCH nay là phép ĐO, không dự báo** (`T848`, 2026-12-01, đúng mẫu của bảng `tepXuat.test.ts`): **5.358.685 → 5.642.305** byte, **48,72% → 51,30%** của trần, tức **+283.620**. Dự báo của **D151** là **+283.387** — lệch **233 byte**, **0,08%**; phần lệch là khoá tiêu đề cộng bảng tra, hai thứ một lần cho cả tệp mà dự báo làm tròn xuống 27 byte. ⚠️ Con số *"trước"* phải chốt **trước** T848, nên nó được đo ngay trong lượt ấy. ⏳ Nửa **hành động** vẫn thuộc `T849`/`T850` |
| AC-41.3 | Hệ quả của `phanMucDich` cộng `phanUngMatBong`. Phép kiểm đếm số mục đích khác nhau ở mỗi mốc, đòi ≥ 3 ở ≥ 80% số mốc. ✅ **ĐẠT, đo ở `T866`: 100,00%**, trung bình **đúng 6,00** loại một mốc — tức **cả** danh mục cùng diễn ra ở mọi mốc. 🧮 **Nhưng con số ấy có ÍT SỨC PHÂN BIỆT, và nói ra điều đó quan trọng hơn con số:** khi AC-41.1 và AC-41.14 đúng thì mỗi mốc **buộc** có ≥ 3 mã (hai mục đích thủ môn khác nhau cộng một `kem-nguoi`), nên AC-41.3 **không thể đỏ một mình** — một `it` ngược kiểm điều ấy. Thứ nó còn gác là ca thủ môn bị thẻ đỏ |
| AC-41.4 | Hệ quả của việc mỗi mục đích cho một **đích khác hướng**. ✅ **DỰNG XONG ở `T830`, và phép đo KHÔNG gom nhóm** (**D186**): nó đo **góc lớn nhất giữa hai vectơ** rồi so với 90° — **tương đương** với *"hai nhóm cách > 90°"* (chứng minh hai chiều ở `GOC_TRONG_NHOM_TOI_DA`) và **tất định**, còn phép gom tham lam thì đổi theo **thứ tự quét ô**. Lọc vectơ **> 0,2 m**, ngưỡng **≥ 70%** số cặp mốc, mẫu là **mọi 22 ô người** kể cả ô đang giữ bóng. 📊 **Nền `0%` → đo được 63,50%** (38.309 / 60.330 cặp mốc, 10 mã) — **chưa đạt**, thiếu 6,5 điểm; cách đọc xấp xỉ bằng cung 45° cho **71,67%**, tức hai cách đọc **vắt qua** ngưỡng |
| AC-41.5 | Đích đổi, nhưng phép bước vẫn là `buocCoHoc` — mọi trần gia tốc, giảm tốc và quay người của spec 007 **không đổi một dòng**. Phép kiểm chạy lại bộ đo `doCoHoc.ts` đã có |
| AC-41.19 | `phanMucDich` chỉ chạy khi `chiSoMoc - mocChonTruoc >= 1` (1 bước = 0,5 s); giữa hai lần, mục đích đọc từ `TrangThaiLienTuc`. ⚠️ **Nói thẳng: AC này mua rất ít ngân sách** — xem D-số riêng |
| AC-41.20 | Mục đích và mốc hết hạn nằm trong `TrangThaiLienTuc`, mang sang phút sau đúng như `coHoc`. Phép kiểm **P5**: cùng mã trận + cùng chuỗi can thiệp → so từng khung hình |
| AC-41.6 | Hệ quả của việc mọi người luôn có một đích khác chỗ đang đứng. ✅ **Mẫu số và ngưỡng đều đã chốt, và nền đã ĐO LẠI ở lát 0 (`T823`).** Mẫu số (**D168**): *"mọi ô người không phải `nguoi_giu` của mốc ấy"*, cả hai đội, **kể cả thủ môn**. Ngưỡng (**D173**, người dùng chốt 2026-11-29): **tốc độ `< NGUONG_DUNG_YEN = 0,3` m/s** — hằng số **đã có** ở `tepXuat.ts:97`, chính cái `trangThaiCuaNguoi` dùng để ghi `dung_yen` vào dữ liệu trận. Phép kiểm đòi tỉ lệ **< 10%**. 📊 **Nền đo được: 72,3130%** (924.522 / 1.278.500 lượt trên 10 mã) — nên **cả hai** con số cũ (28,2% và 66,08%) đều sai, và AC này phải giảm **7,2 lần**, không 2,8 hay 6,6. ⚠️ **Không phải** `NGUONG_DUNG_YEN_MET` — cái tên ấy do bản trước của D173 đặt và **đã bị gỡ**; cũng **không phải** 0,2 m của AC-41.4, con số lọc **ý nghĩa hướng** |

*Hình dạng so với đối phương:*

| AC | Được đáp ứng bởi |
|---|---|
| AC-41.7 | `kepSauHangThu(dich, hangThuDoiPhuong)` — đích của `chay-cho-sau-lung` bị **kẹp** về phía sân mình so với người cuối ngoài thủ môn của đối phương. Đây là chỗ **nhận thức chéo hai đội** vào engine lần đầu; lưới 12 vùng chưa từng có nó. Phép kiểm đo tỉ lệ vượt, đòi < 20%. ✅✅ **ĐẠT — và là AC ĐẦU TIÊN của spec 009 được đạt** (`T830`, **D186**): nền `99,6% →` **16,37%** (9.834 / 60.057 mốc, 10 mã), vượt trung vị `10,3 →` **4,25 m**. ⚠️ Lề chỉ **3,6 điểm**, và `hinhKhoi` của lát 2 dời tâm dọc khối — tức dời đường việt vị — nên vế này vào cùng AC-40.3 thành **hai vế lát 2 có thể làm vỡ** |

*Người cầm bóng:*

| AC | Được đáp ứng bởi |
|---|---|
| AC-41.8 | `hanhDong.ts` → `hanhDongCuaPha(loaiHanhDong, boiCanh)` — một phép **gọi tên** quyết định v6 đã ra, nên nó không thể đổi kết cục. Điền vào `hanh_dong` của khung dày (đã có, đang `null`) cộng một cột ở `nhat_ky` |
| AC-41.9 | 🐞 **KHÔNG đúng sẵn** — bản trước của bảng này ghi *"đã đúng từ T816"*, và đó là **sai theo cấu trúc**: một đoạn `'re-bong'` có `quang > 0` nên `dangBay = true` nên `giuThucSu = KHONG_AI_GIU`, nên người dẫn **đi về chỗ đứng sơ đồ trong khi quả bóng đi** (`tranLienTuc.ts:288`, `:719-725`). **D170** dựng nó: trong một đoạn dẫn, **quả bóng đi theo người**, lệch nhiều nhất `TAM_CHAM_BONG`. Phép kiểm đo khoảng cách người–bóng ở mọi mốc của pha dẫn, đòi < 2 m |
| AC-41.10 | `giuThucSu` của T816 đã làm xong việc này: bóng bay ⇒ không ai lấy bóng làm đích. Phép kiểm đo đơn điệu tăng của khoảng cách người chuyền–bóng trong quãng bay |
| AC-41.11 | `nguoiDon(pha)` — **suy từ người sở hữu chuỗi ở hành động KẾ TIẾP** mà v6 đã quyết, không phải một lựa chọn mới. Đúng một người, vì v6 chỉ nêu một. Phép kiểm đếm số người giảm khoảng cách tới `doanBong.den`, đòi đúng 1, và khoảng cách khi bóng tới < 3 m |
| AC-41.12 | `nhanhCuaHanhDong` — tập đóng bốn nhánh, ánh xạ từ bốn `LoaiHanhDong` của v6 cộng hình học. Bảng ánh xạ ở **mục 4.5**: ba loại là 1:1, chỉ `chuyen` mơ hồ và nó tách theo lợi tiến. Ghi vào `nhat_ky` |
| AC-41.13 | Phép kiểm **chống rỗng**: đếm số lần xuất hiện của cả bốn nhánh trên một trận đầy đủ, đòi mỗi nhánh > 0. Bốn nhánh sống được vì tần suất bốn kết cục của v6 đã đo: mất bóng 62,85% · ra ngoài 17,40% · phạm lỗi 14,29% · dứt điểm 5,46% |
| AC-41.22 | `doMaoHiem` — công thức ở **mục 4.5**, hai chỉ số `nhan-quan` + `quyet-doan`. ⚠️ **Chỉ số *"bình tĩnh"* mà ví dụ của AC nêu KHÔNG TỒN TẠI** trong 18 mã của repo → **D157**. Nó vào đúng **ngưỡng lợi tiến** của nhánh `chuyen`, nên hai người cùng tình huống cho hai nhánh khác nhau **trong khi hành động v6 vẫn y nguyên**. Phép kiểm dựng hai chỉ số lệch nhau rồi so nhánh |

*Phòng ngự:*

| AC | Được đáp ứng bởi |
|---|---|
| AC-41.14 | `phanMucDich` **bảo đảm theo cấu trúc**: khi đối phương cầm bóng, người gần nhất trong đội hình luôn nhận `kem-nguoi` nhắm người cầm bóng. Phép **phân công** chạy mỗi lần **bóng đổi chủ** (**D161**), và người cầm bóng chỉ đổi ở đúng nhịp ấy — nên nhịp này là nhịp **đúng về nghĩa**, không phải một phép xấp xỉ để tiết kiệm. Phép kiểm đo tỉ lệ số mốc có ≥ 1 người như vậy, đòi ≥ 90% ❌❌ **ĐO ĐƯỢC Ở `T866`: 70,63%** (42.418/60.057 mốc) so với `≥ 90%` — **thiếu 19,4 điểm**. 🐞 **Nhưng nó đỏ vì HAI ĐỊNH NGHĨA, không vì một hành vi thiếu, và chẩn đoán là một tỉ số BẰNG ĐÚNG 1:** cả **17.639 / 17.639** mốc *"không ai kèm"* đều có người kèm ở **đội kia**. Engine chia vai theo **`pha.doi`**; bộ đo đọc theo **lần chạm gần nhất**, vì đó là thứ duy nhất tệp mang. Xem **R83** — ba đường xử, và chọn đường nào là việc của người dùng. 📌 **Nửa *"nhắm vào người cầm bóng"* vẫn đúng theo cấu trúc** và được ghim ở `mucDich.test.ts`; tệp **không** mang *ai kèm ai*, nên bộ đo gác nửa *"ở ≥ 90% số mốc"* và **báo** khoảng cách (**4,42 m** trung bình, gần nhất **3,7902 m** = đúng sàn) làm bằng chứng chứ không làm cổng |
| AC-41.15 | Đích của `kem-nguoi` đọc lại **mỗi mốc** — chỗ người bị kèm đang đứng, lệch về phía khung thành nhà. Đó là **O(1)** mỗi người kèm, nên nó rẻ **và** cho tính đơn điệu mà AC đòi (**D161**). ⚠️ Nhánh **dưới 2 m KHÔNG được nhắm tới**: `tachChen` đẩy mọi cặp về ≥ 2,0 m, và đạt được dưới 2 m chỉ có thể do nó **không hội tụ** trong 24 vòng — một lỗi, không phải một hành vi. AC thoả qua nhánh thứ hai *"hoặc cho tới khi bóng đổi chủ"*, và phép kiểm đo **tính đơn điệu**, không đo việc xuống dưới 2 m — xem **D154**. 📌 **Đo để khỏi tranh luận:** trên **1.381.380** cặp, khoảng cách nhỏ nhất là **1,9912 m** và **28** cặp dưới 2,0 m — cả 28 là **tạo tác làm tròn 0,01 m** của tệp xuất, không phải `tachChen` hụt ❌ **ĐO ĐƯỢC Ở `T866`: 49,23%** đoạn kèm đơn điệu (797/1.619) so với **100%** — và ngưỡng `1` là **nguyên văn AC**, không một con số tôi chọn. 🐞 **Ba phần tư thất bại là PHÉP LÀM TRÒN:** 2.038/15.733 cặp mốc tăng khoảng cách (**12,95%**), nhưng **1.572 — 77,1%** tăng không quá `LE_DAI` = **0,01 m**, tức ở độ phân giải hai chữ số của tệp. Cách đọc có lề cho **78,88%**. Phép kiểm **gác cách đọc chẵn** và **báo** cách đọc kia, cùng quy ước với `LE_TOC` của AC-41.6. 📌 **Một đoạn kèm** = dãy mốc liền nhau cùng người cầm bóng **và** cùng tập người kèm; trung bình **9,86** cặp một đoạn, khớp việc chia vai ở biên pha (**D161**). Và AC-41.15 cũng chịu **R83**: một đoạn bị **băm** mỗi lần hai định nghĩa lệch nhau, nên 49,23% là một con số **bị nén xuống** bởi chuyện ấy, không chỉ bởi mô hình |

---

## 7. Chiến lược kiểm thử

Hiến pháp mục 4: *"unit test là **bắt buộc** cho lớp `engine`"*, và mọi dòng của spec 009 ở trong
`engine`. Nên không task nào ở đây xong mà không có test — đó là cổng chặn, không phải lựa chọn.

⚠️ **Và cổng ấy phải kiểm được bằng máy, vì bản trước của `tasks.md` vỡ nó đúng một lần.** Mọi
task sửa một file `src/**/*.ts` **không** đuôi `.test.ts` phải liệt **ít nhất một** file
`.test.ts` trong danh sách file của nó. Chạy phép kiểm ấy trên cả `tasks.md` bắt được `T839` —
ba file sản phẩm, không file test nào (**D176**). Hai ngoại lệ **duy nhất**, và cả hai khai rõ
`File: —`: `T831` và `T836` chỉ **chạy và báo số**.

### 7.1 Bốn tầng, và tầng nào gác cái gì

| Tầng | File | Gác cái gì |
|---|---|---|
| **Hàm thuần** | `mucDich.test.ts`, `khoiDoiHinh.test.ts`, `theLucCoHoc.test.ts`, `hanhDong.test.ts` | Từng công thức một: đích của từng mục đích, dải khối, hệ số tốc độ, bốn nhánh. Rẻ, chạy mili giây |
| **Bộ đo trên trận thật** | `doMucDich.test.ts` | **33 AC có con số**. Chạy trận đầy đủ trên nhiều mã, đo đúng đại lượng AC nói |
| **Lưới canh không-tệ-đi** | `doCoHoc.test.ts` (đã có) | Sáu món nợ cơ học của spec 007 **không tăng** so với mốc 2026-11-27 |
| **Lưới canh kết cục** | `sosanh.*.test.ts` | Dòng sự kiện và tỉ số **không đổi một ký tự** |

### 7.2 Phép kiểm rẻ nhất, và nó là phép kiểm quan trọng nhất

```
Chạy 10 mã trận cố định TRƯỚC và SAU spec 009, so dòng sự kiện và tỉ số từng ký tự.
```

Một phép kiểm, và nó chứng minh **toàn bộ** lời hứa nền *"vị trí không quyết định kết cục"*.
Nó phải chạy ở **mọi** lát cắt, không chỉ ở lát cuối — vì cái nó bắt là một **rò rỉ**, và rò rỉ
vào sớm thì sửa rẻ. Mốc so sánh: một tệp vàng (golden) sinh **trước** lát cắt 1.

⚠️ **Phép kiểm này không tự đúng.** Nó chỉ bắt được rò rỉ nếu tệp vàng được sinh từ `HEAD`
**trước** khi một dòng nào của spec 009 chạy. Sinh nó sau là ghim lại chính cái rò rỉ.

### 7.3 Chống rỗng, bắt buộc ở mọi phép đo

Đây là **quy ước có thật của repo**, không phải một lời khuyên: chuỗi `CHỐNG RỖNG` xuất hiện
**37 lần trong 15 file test** (`coHoc.test.ts` 6, `tepXuat.test.ts` 7, `tranLienTuc.test.ts` 4,
`mocVe.test.ts` 3, `viTriMet.test.ts` 2…). Dạng viết: một `it` riêng mang tiền tố
`⚠️ CHỐNG RỖNG:` đặt **trước** các `it` đo lường, khẳng định mẫu không rỗng **và** có tín hiệu
thật — khuôn ở `sosanh.haiCheDo.test.ts:101`.

Lý do nó bắt buộc ở đây, cụ thể: **bốn** AC của spec 009 đo *"ở ít nhất 70% số mốc **thoả điều
kiện**"*, và điều kiện là một phép lọc (*"bóng ở phần sân của họ"*, *"đội đang dẫn ở 15 phút
cuối"*). Nếu phép lọc không bao giờ thoả thì `0/0` và phép kiểm **xanh mà không đo gì**. Đó là
lỗi đã bắt được **bốn** lần trong dự án này — xem **R74**.

### 7.3b Ba ràng buộc hình thức của repo, và chúng được cưỡng chế

- **`vite.config.ts`, không `vitest.config.ts`.** Repo **không có** `vitest.config.ts`; cấu hình
  nằm trong khoá `test:` của `vite.config.ts` (`environment: 'node'`,
  `include: ['src/**/*.test.ts']`).
- **Không `testTimeout`.** Repo không đặt nó, nên mỗi `it` có **5.000 ms** trên giấy. Một `it`
  chạy 10 mã trận vẫn **khai `timeout` riêng** (**D160**) — nhưng khai như một **lời tuyên bố về
  giá**, không như một cái phanh.
  🐞 **Bản trước của ba dòng này nói sai, và nó nói ngược chính repo.** Một `it` **ĐỒNG BỘ**
  **không bao giờ** tự đỏ vì timeout: đồng hồ của vitest nằm trên chính luồng bị chặn.
  `coHoc.test.ts:798-805` đã ghi điều ấy từ T715, kèm số đo — một `it` **6.043 ms** vẫn **xanh**
  *"trong khi điều kiện ra đã vỡ"*. Kiểm lại bằng máy 2026-11-29: `it` đồng bộ 6.016 ms **xanh**,
  `it` `async` y hệt **đỏ**. Nên thứ canh giá là **con số ms ghi vào chú thích** cộng
  `npx vitest run --reporter=verbose`, không phải `timeout`. Mọi điều kiện ra dạng *"không `it`
  nào quá N ms"* PHẢI được đọc từ báo cáo, không được giao cho timeout.
- **Tên test mang mã AC và mã task.** `describe('AC-45.3 — hai chế độ cho hai bảng thống kê gần
  nhau (T751)')`; tên `it` là một **mệnh đề tiếng Việt khẳng định hành vi**, không phải
  `should …`. Chữ VIẾT HOA để nhấn từ then chốt.

### 7.4 Ghim con số, không chỉ ghim ngưỡng

`doCoHoc.test.ts` đã có khuôn: ghi **con số đo được** vào chú thích và cho phép kiểm đỏ khi nó
xấu đi. Áp cho mọi AC mới. Lý do: một ngưỡng *"< 20%"* xanh ở 19,8% và xanh ở 2% — hai trạng
thái rất khác nhau, và chỉ con số nói được.

### 7.5 Thủ công — lớp kiểm cuối, và nó không thay được bằng máy

Definition of Done của spec đòi: **người dùng tự xem một trận trọn vẹn** và phán rằng bốn câu
họ nói ở mục 1 không còn đúng. Đó là tiền lệ của spec 005, 006 và 007, và nó đã bắt được hai
thứ mà mọi phép kiểm đều xanh: *"11 cặp khiêu vũ"* (T814) và *"giật cục"* (T817). Kịch bản:

1. Mở một trận ở chế độ liên tục, xem trọn, ở cả sân 2D và sa bàn.
2. Nhìn **một** cầu thủ không cầm bóng suốt một phút — anh ta có đi vì một lý do không?
3. Nhìn **tiền đạo** — anh ta có còn đứng sau lưng hàng thủ cả trận không?
4. Nhìn **hai người cạnh nhau** — họ có lúc nào đi hai hướng khác nhau không?
5. Phút 80 — có ai chạy chậm hơn rõ rệt không?

---

## 8. Rủi ro & phương án lùi

Số R tiếp nối spec 011 (dừng ở **R67**, trong đó R67 là một tham chiếu treo ở spec 007 — nên
spec 009 bắt từ **R68** cho sạch).

| # | Rủi ro | Khả năng | Ảnh hưởng | Giảm thiểu |
|---|---|---|---|---|
| **R68** | ✅ **ĐÃ XỬ — không còn là rủi ro, và lý do là mục 10.4 đã được trả lời.** Ngân sách của chế độ liên tục là **3.000 ms** (**D178**, người dùng chốt 2026-11-29), không phải 78,95 ms | **Chắc chắn** — đã đo | Nếu 78,95 ms là ngân sách thì chế độ liên tục nợ **×2,2** ngay ở nền, và spec 009 phải tối ưu chứ không chỉ thêm | Nền **104,48 ms** (10 mã, **trong `vitest`**, một lượt làm nóng không tính; dải 93,93–127,39), **dư 28,7 lần** trần 3.000 ms. Dự báo spec 009 thêm **≈ 42,35 ms** theo cách thẳng nhất, **D161** cắt **29,6 ms** của khoản ấy ⇒ **≈ 117 ms**, vẫn dư **25,6 lần**. Lát 5 (`T852`) vẫn **đo và báo số**, **bằng `vitest`** — con số đã dư không miễn cho việc đo. ⚠️ **Giữ hàng này thay vì xoá**, vì nó ghi lại rằng cái vỡ là một **tiền đề** (so hai chế độ với một ngân sách), không phải một ngưỡng — và vì hai lời bác của lượt soát (*"2,5 giây"* và *"110,84 thấp ×1,56"*) **đều sai**, cùng một lỗi: đo mà không ghi điều kiện đo |
| **R78** | **Mô hình chỗ đứng mới làm sáu món nợ cơ học của spec 007 tệ hơn.** Thay `phanDichCuaO` là đổi toạ độ của **cả 22 người ở mọi mốc**, nên mọi trần cơ học bị thử lại từ đầu | **Cao** — một mô hình đích mới chạy nhanh hơn thì AC-38.1/38.2/38.3 đỏ thêm ngay | Vỡ một **điều kiện ra** của `spec.md` mục 8 | `T820` đo **tỉ lệ `vi phạm / mẫu`** của từng vế trên **đủ 10 mã** và ghi **cả tử lẫn mẫu** làm nền, rồi `T857` ghim lại các con số tuyệt đối của `doCoHoc.test.ts` — cả hai **trước** khi `viTriMet.ts` bị chạm (**D169**, **D171**). Giá: **≈ 3,3 giây** mỗi lượt chạy test, và lần này **trả** giá ấy, khác `doCoHoc.test.ts:393` đã từ chối nó cho 5 mã. ⚠️ **Sáu con số cũ KHÔNG dùng được làm nền** — chúng trộn hai cỡ mẫu, xem **D169**; dùng chúng là dựng một cổng vừa chết vừa đỏ sai. Trần tốc độ mới thấp hơn (`tocDoToiDa` 6,4–8,6 thay cho `TRAN_TOC_DO_TUYET_DOI` 9) nên nó **có thể** làm nợ tốt lên — nhưng đó là một **phỏng đoán**, và chỉ phép đo nói được |
| **R80** | **Mô hình chỗ đứng mới làm vỡ AC-49.6 / AC-49.7 của spec 011** — hai AC người dùng đã **xem bằng mắt rồi phán đạt** ngày 2026-11-26, và **AC-40.1 đòi nén khối**, tức đẩy đúng chiều xấu | **Cao** | Phá hai AC của một spec **đang mở**, và phá đúng thứ người dùng vừa nói là *"nhìn hơn"* | Ba dây bẫy ở `src/ui/batBienSaBan.test.ts` chạy **mỗi lượt** `npm test`, nên chúng đỏ ngay — lề là **hơn hai lần** (8,8–10,9% so với 0,2) và **năm lần** (0,041% so với 0,002). Nên rủi ro là **đỏ ồn ào**, không phải vỡ âm thầm. `tachChen` vẫn là lưới cuối (**R76**). Và lát 1 **cho người dùng xem ngay**, vì hai AC ấy vốn được đóng bằng mắt |
| **R81** | **Ngoại lệ của cổng RA số 5 trở thành tiền lệ.** `D172` nới một cổng do chính plan này viết, và lý lẽ *"thay đổi của tôi vô hại"* là lý lẽ mà **mọi** task sắp vỡ cổng sẽ dùng | **Trung bình** — nó không vỡ gì hôm nay, nó mở một cách lập luận | Cổng gác **đường kết cục** mất lực, và lời hứa 🔒 *"vị trí không quyết định kết cục"* mất lưới cuối | Ngoại lệ **ghi diff mong đợi từng ký tự** chứ không ghi một nguyên tắc: `git diff -U0 src/engine/sucManh.ts`, sau khi loại hai dòng đầu tệp `---`/`+++`, phải cho **đúng hai** dòng `+`/`-` và dòng `+` phải bằng dòng `-` cộng đúng bảy ký tự `export `. Nên nó là một **phép kiểm**, không phải một quyền tự quyết — và nó thuộc **một** task (`T859`) ở **một** lát (lát 0). Mọi diff khác ở ba file ấy vẫn là một task phải lùi. ⚠️ Nếu một task sau này cần một ngoại lệ thứ hai: **dừng và hỏi người dùng**, đừng suy ra từ ngoại lệ này |
| **R82** | ❗❗ **Lề ngân sách thời gian sụp từ ×28,7 xuống ×2,5 khi mới cắm MỘT lát — và còn năm lát nữa** | **Cao** | Ngân sách **3.000 ms một trận** là con số người dùng chốt ở mục 7 spec (*"một trận xem được"*). Đo sau `T865`: **1.029,92 ms** trung bình, **1.178,78 ms** lớn nhất trên 3 mã, so với **104,48 ms** trước lát 1 — tức **×9,9**. Nếu bốn lát còn lại (khối, thể lực, hành động, tệp xuất) mỗi lát tốn thêm dù chỉ ×1,3 thì tổng vượt 3.000 ms | 🧮 **Chỗ tốn nằm ở đâu thì đã biết, không phải đoán:** `T865` tắt ngân sách tách, nên `tachChen` nay chạy **thật** nhiều vòng mỗi mốc — 22 người cho **231 cặp** một vòng, tối đa **48** vòng (`SO_VONG_TACH`), trên **6.440** mốc một trận. Vòng lặp `break` khi hết chen, nên con số thật thấp hơn trần, nhưng nó **tỉ lệ với số cặp đang chen** — và lát 1 đúng là thứ làm nhiều cặp chen hơn. 📌 **Phép đo phải đi TRƯỚC phép tối ưu**, và nó có chỗ sẵn: **lát 5** (`T852`–`T856`) là lát *"đo ngân sách"*. Rủi ro này chỉ đòi **dời phép đo lên sớm**: đo lại sau **mỗi** lát thay vì chờ tới lát 5, để biết lát nào tốn bao nhiêu khi còn sửa được. ⚠️ **Và đừng tối ưu `tachChen` bằng cách hạ `SO_VONG_TACH`**: trần ấy là thứ `T865` vừa nâng để phép tách **thi hành được sàn**, mà sàn là thứ đang giữ AC-49.6. Chỗ tối ưu đúng là **lưới không gian** (chỉ so cặp ở ô lân cận) — nó không đổi một kết cục nào, nên bảng vân tay canh được. |
| **R83** | ❗❗ **AC-41.14 và AC-41.15 đỏ vì `chiaVaiChoHaiDoi` đọc *"đội có bóng"* KHÁC với tệp xuất đọc nó** | **Trung bình** — không vỡ gì hôm nay, nhưng hai AC không đạt được cho tới khi nó được xử | AC-41.14 đứng ở **70,63%** so với `≥ 90%`, và **100%** phần thiếu đến từ chỗ này (17.639/17.639 mốc). AC-41.15 cũng chịu ảnh hưởng: một đoạn kèm **chấm dứt** mỗi lần bộ đo thấy *"đội có bóng"* đổi trong khi engine không chia lại vai, nên số đoạn bị **băm nhỏ** và tính đơn điệu bị đo trên những đoạn ngắn hơn thức tế | 🧮 **Hai định nghĩa, cả hai đều có lý:** engine chia vai ở **biên pha** theo `pha.doi` (**D161** — và chính D161 là thứ làm AC-41.15 **đo được**, nên không đụng đến nó); tệp xuất chỉ mang `nguoi_giu`, nên bộ đo **không có đường nào khác** để đọc quyền sở hữu. 📌 **Ba đường xử, và chọn đường nào là việc của người dùng:** (1) `chiaVaiChoHaiDoi` đọc **người chạm gần nhất** thay `pha.doi` — đúng hơn về nghĩa, nhưng nó **chia lại vai giữa pha**, đúng điều **D161** bác bằng một phép đo (nợ cơ học bùng **×182**); (2) thêm một cột *"đội tổ chức pha"* vào tệp xuất để bộ đo đọc **đúng đại lượng engine dùng** — rẻ, không đổi một hành vi nào, nhưng nó **nới** cách đọc AC; (3) nhận **70,63%** là con số đúng và ghim nó, coi AC-41.14 là một AC **chưa đạt** mà lát 2 hoặc spec 008 (luật việt vị, quyền sở hữu thật) sẽ trả. ⚠️ **Tôi KHÔNG tự chọn đường nào**: đường (1) đổi hành vi và dịch **mọi** con số nền đã ghim, đường (2) đổi hợp đồng tệp xuất lần thứ hai trong một lát, đường (3) để một AC đỏ qua **bốn lát**. Cả ba đều là đánh đổi người dùng phải xem số rồi phán |
| **R84** | ❗❗ **`khoi_dau.o` là MỘT ảnh chụp lúc hết trận, nhưng `doiHinhTrenSan` DỒN chỉ số ô khi có thẻ đỏ — nên nhãn ô của tệp xuất lệch một bậc cho cả quãng trận TRƯỚC thẻ đỏ** | **Trung bình** — nó có từ spec 007 (`T733`/`T740`) và chưa vỡ một phép kiểm nào, nhưng nó làm một cổng NGƯỠNG 0 của spec 009 đỏ được oan | Mọi vế đọc *"ô thứ `k` là ai"* trên một trận có thẻ đỏ đang đọc **sai người** cho quãng trước thẻ: `khoa_nguoi` (x, y, hướng), `khoa_muc_dich` (22 cột của T848), và `moiONguoi` của `doMucDich.ts`. Nặng nhất là **AC-41.1**: cổng của nó là **0 vi phạm**, nên nếu **THỦ MÔN** bị thẻ đỏ thì ô 0 trong ảnh chụp thành một cầu thủ sân, còn mọi mốc trước đó vẫn mang mã `giu-khung`/`bo-tro-hang-thu` ở cột ấy ⇒ vế đỏ với một thông điệp **đổ lỗi cho engine trong khi engine đúng** | 🧮 **Đường mã, kiểm trực tiếp:** `doiHinhTrenSan` (`tran.ts:505-517`) dựng danh sách bằng `continue` + `push`, nên mảng **liên tục 0..n−1** và không giữ chỗ; `oCuaNguoiTrenSan` (`tranLienTuc.ts:641-645`) gán `b*11 + o` trên mảng đã dồn; `maCuaO` (`tepXuat.ts:296-304`) `fill('')` rồi điền theo bảng ấy, nên **ô rỗng là ô CUỐI** của đội (10 hoặc 21), **không** ô của người bị đuổi. 🐞 **Và một chú thích của `doMucDich.ts` khai ngược điều đó** từ T822 (*"ô rỗng là ô của một người không còn trên sân lúc hết trận"*) — đã sửa 2026-12-01. 📊 **Đang xảy ra, không phải giả thuyết:** `doMucDich.test.ts` ghim rằng **4 trong 10 mã** có `oNguoiCoMat` = 20–21, tức bốn mã ấy **đã** dồn ô. Hôm nay `saiNhomThuMon` = 0 chỉ vì người bị đuổi trong bốn mã ấy là **cầu thủ sân**, nên ô 0 vẫn còn thủ môn. 📌 **NGOÀI PHẠM VI T847/T848/T866, và ba việc đã làm được thì đã làm:** (1) sửa chú thích sai ở `doMucDich.ts`; (2) viết lại chú thích `khoa_muc_dich` của `tepXuat.ts` để nó **không hứa** điều nó không giữ được; (3) thông điệp vi phạm của AC-41.1 nay nêu **cả hai** nguyên nhân và in `oNguoiCoMat`, nên một ngày nó đỏ thì người đọc thấy ngay đó là ca nào. ⚠️ **Sửa GỐC là đổi `khoi_dau.o` thành một bảng THEO THỜI GIAN** — một thay đổi **hợp đồng tệp xuất của spec 007** (và `PHIEN_BAN_TEP` lần thứ hai trong một lát), nên nó cần **task riêng** và cần người dùng chốt. Rẻ hơn mà vẫn đủ: giữ ô của người bị đuổi **rỗng tại chỗ** thay vì dồn — nhưng nó đổi `oCuaNguoiTrenSan`, thứ `tranLienTuc.test.ts` đang ghim bằng một đẳng thức với `oCuaNguoiGiu`, nên nó cũng không phải một dòng |
| **D192** | ❗❗ **AC-40.4 đọc được qua CỘT MỤC ĐÍCH chỉ khi một nhánh làm một mã VẮNG HẲN — nên `'lui-ve'` tắt phép kèm người, và nó ĐỐI NHAU với AC-41.14** | **Cửa sổ `4` giây mở ở biên chuỗi, một lần rút dòng 2, sống trong `TrangThaiLienTuc.matBong`. `'ep-lai'` giữ nguyên phép kèm; `'lui-ve'` tắt hẳn nó và cho CẢ ĐỘI `lui-ve-giu-khoi`, cộng tâm dọc lùi `LUI_KHI_PHAN_UNG = SAN_GIAN_NGUOI`.** Task **T833**. | (a) `'lui-ve'` chỉ *lùi thêm một chút*, giữ phép kèm. (b) Thêm một cột `phan_ung` vào tệp xuất. (c) Rút mỗi mốc thay vì mỗi lần mất bóng. | ⚠️ **(a) làm mệnh đề (3) của AC-40.4 KHÔNG ĐẠT ĐƯỢC**, và đó là một lập luận chứ một phép đo: nhánh phòng ngự của `phanMucDich` vốn phát **cả** `kem-nguoi` **và** `lui-ve-giu-khoi`, nên hai nhánh chỉ phân biệt được trên cột mục đích nếu một trong hai làm một mã **vắng hẳn**. Một *lùi thêm* chỉ dịch toạ độ, và toạ độ thì cả hai nhánh đều dịch. ⚠️ **(b) bị chính điều kiện ra của `T833` cấm** (*không thêm một cột nào*), và nó cũng vô ích: `T848` đã nối 22 mã mục đích vào khối mỏng ở **mọi** mốc. ⚠️ **(c) phá chính cửa sổ:** tám lần rút trong bốn giây cho đội ấy **đổi ý tám lần**, tức không làm *một trong hai việc* mà làm cả hai xen kẽ. 📊 **ĐO ĐƯỢC trên 10 mã / 60.340 mốc:** `'lui-ve'` **9.780** mốc-đội, `'ep-lai'` **50.560**. Đỉnh rút **một** mốc = **1** so với trần `RUT_MOI_MOC = 64`; cả trận **175** lần — **D164** dự báo *~1 lần rút mỗi lần bóng đổi chủ*, và 175 là số pha kết thúc `mat-bong` trên ~297. ❗❗ **Một thay đổi HẠ TẦNG mà task này buộc phải làm, và nó sửa một lỗ của `T821`:** lần rút ở **biên chuỗi** nằm ngoài `thucTheTaiMoc`, nơi bộ đếm của T821 sống. Hai nguồn riêng cho cùng một chỉ số mốc sinh **cùng một dãy số** (cùng hạt giống) nên chúng **trùng** nhau, và `soLanRut()` của nguồn này không biết nguồn kia đã rút — tức trần 64 **đếm thiếu**, đúng cái cổng mà điều kiện ra của T833 đòi. Chữa bằng **một nguồn dùng chung mỗi mốc**, và rút ở **mốc đầu pha** chứ ở biên chuỗi, vì biên chuỗi có thể nằm ở **phút sau** nơi nguồn được dựng lại. ❗❗ **CÁI GIÁ là một MÂU THUẪN CỦA SPEC, không của mã:** AC-40.4 cho phép *lùi về giữ khối*, AC-41.14 đòi có người kèm ở **≥ 90%** số mốc. Mỗi cửa sổ `'lui-ve'` là một quãng **hợp lệ** theo AC trước và **vi phạm** theo AC sau. Bất biến *tỉ số bằng đúng 1* mà `T866` dựng để chứng *engine LUÔN phát người kèm* nay **vỡ**: `1 → 0,6014` trên 10 mã, và chẩn đoán tách đôi — **12.402** mốc có kèm ở **đội kia** (**R83**) và **9.780** mốc **không đội nào** kèm (cửa sổ này). ⚠️ `T835` phải **đặt câu hỏi ấy cho người dùng** với bảng đầy đủ, không tự chọn ngưỡng nào nhường. 📌 Bốn vế khác dịch, ba tốt một xấu: AC-40.2 `97,08% → 97,46%`, AC-40.3 `r` `0,8408–0,8949 → 0,8577–0,9003`, AC-41.7 vượt `13,36% → 11,90%` (lề **8,1** điểm), còn AC-40.1 `51,85% → 49,41%`. Và `AC-41.3:soLoaiTrungBinh` rời **đúng 6,00** xuống `5,8379` — nhưng `tiLeDuMucDich` vẫn **đúng 1**, nên mệnh đề của AC-41.3 không dịch. |
| **D193** | ❗❗ **AC-40.5 và AC-40.2 GHÉP NỐI QUA `kem-nguoi`, nên một trong hai phải nhường — người dùng chốt nhường AC-40.2** | **`hinhKhoi` nhận `coBong`, `phut`, `tongPhut`, `hieuSoBanThang`. Bề ngang `DAI_KHOI_NGANG = 34`, cộng `GIAN_KHI_CO_BONG = 16` khi có bóng; `HE_SO_TAM_NGANG` dẫn từ bề LỚN NHẤT. Đội đang dẫn ở `SO_PHUT_CUOI = 15` phút cuối lùi `LUI_KHI_DAN = 12` m.** Task **T834**. | (a) Giữ AC-40.2 ở 97%, để AC-40.5 thiếu. (b) Kẹp ngang `kem-nguoi` vào khối để gỡ ghép nối. (c) Kẹp ngang ba mục đích kia. (d) Dẫn `HE_SO_TAM_NGANG` từ bề của mốc thay vì bề lớn nhất. | 🧮 **GHÉP NỐI ĐO ĐƯỢC, không suy:** hai đầu dải ngang của đội **phòng ngự** do những ô mang `kem-nguoi` giữ, và người kèm đi theo **đối thủ** — tức theo cái hộp mà `GIAN_KHI_CO_BONG` vừa nới. Nên mọi phép nới cho AC-40.5 kéo phương sai của AC-40.2 ra, và không điểm nào trong không gian tham số xanh cả hai. 📊 **Bảng quét, 10 mã:** `46,8/0` cho AC-40.2 **0,9746** ✅ và AC-40.5 `1,268` ❌; `46,8/6` cho `0,3540` và `3,139`; `36/14` cho `0,6663` và `5,382` (13/20 đội); `36/16` cho `0,3448` và `6,307` ✅; **`34/16`** cho **`0,6456`** và **`6,021`** ✅ **20/20**; `32/16` cho `0,5734` và `6,247` ✅. Chọn `34/16`: trong mọi biến thể cho **cả 20 đội** qua ngưỡng 5 m, nó giữ AC-40.2 **cao nhất**. ⚠️ **(b) bị phép đo bác, và nó đi SAI CHIỀU:** kẹp ngang người kèm làm AC-40.2 **tệ hơn** — `0,666 → 0,594` — vì nó kéo người kèm **vào trong** khối, nên dải tụt xuống **dưới sàn 35 m** thường hơn. ⚠️ **(c) là MÃ CHẾT:** kẹp ngang `giu-vi-tri`, `chay-cho-sau-lung`, `lui-ve-giu-khoi` để lại con số **không đổi một chữ số** — bằng chứng trực tiếp rằng hai đầu dải ngang thật sự do `kem-nguoi` giữ, không do ba mục đích kia. ⚠️ **(d) đưa hộp RA KHỎI SÂN:** dẫn hệ số từ `DAI_KHOI_NGANG` cho `tamNgang` dịch tới `±10,6` m, nên hộp của đội **có bóng** (rộng 50) chạm `44,6 + 25 = 69,6` m trên một sân rộng **68**. Dẫn từ `DAI_KHOI_NGANG_TOI_DA` thì hộp **rộng nhất** vừa lọt, nên hộp hẹp hơn càng lọt — và một `it` quét 35 chỗ bóng × 2 bên × 2 trạng thái sở hữu gác điều ấy. 📊 **KẾT QUẢ:** AC-40.5 `+1,268 → **+6,043** m` (nhỏ nhất `5,176`, **20/20** đội qua) ✅ **ĐẠT**; AC-40.2 `0,9746 → **0,6456**` ❌ **mất lại**; AC-40.1 `0,4941 → 0,4808`; AC-40.3 `r` `0,8577–0,9003 → 0,8351–0,8916` (lề còn **0,235**); AC-41.7 vượt `11,90% → **11,08%**` (tốt lên). ✅ **Và một tin tốt ngoài dự tính:** `AC-38.4(lùi)` **về lại 0 vi phạm** trên mã[0] — vế cuối cùng từng sạch, nay sạch lại, vì cú lùi khối cho người ta lùi **theo cả khối** thay vì giật về từng người. 📌 Nợ cơ học nêu lại lần thứ năm: AC-38.1(i) mã[0] `319 → 364`, AC-38.1(ii) 10 mã `486 → 523`, AC-38.6(thời gian bay) `1.493/1.853 → 1.494/1.854`. |
| **D194** | ❗❗ **AC-40.4 và AC-40.16 đo được THUẦN TỪ TỆP — kể cả tỉ số — nhưng tệp KHÔNG mang phút của từng hàng, nên cửa sổ 15 phút lấy theo TỈ LỆ HÀNG** | **Hai vế vào `CAC_VE_MUC_DICH` (11 → 13). AC-40.4 đọc cửa sổ `5` giây bằng chỉ số mốc; AC-40.16 dựng tỉ số từ `nhat_ky` (`'ban_thang'`) và lấy hai cửa sổ theo **tỉ lệ hàng**. `daiKhoi` trả thêm `tamDoc`.** Task **T835**. | (a) Tính phút từ `chiSoMoc / BUOC_MOI_PHUT`. (b) Thêm một cột `phut` vào khối mỏng. (c) Nhập trạng thái engine để biết tỉ số. | 🐞 **(a) ĐÃ DỰNG VÀ ĐO RA SAI MỘT NỬA.** Mã[0] có `thoi_luong_phut = 94`, nhưng chỉ số mốc chạy `0 … 5.639` trên **5.980** hàng — tức có hàng **trùng** chỉ số, và `5.639 / 120` cho phút lớn nhất là **47**, đúng một nửa. Cả hai cửa sổ vì thế **rỗng** và vế báo `soMau = 0` — một vế rỗng, không một vế đạt. Nguyên nhân: `BUOC_MOI_PHUT = 120` là số **bước tích phân**, không số mốc được **ghi**; ở phần thường một mốc là **một giây**, nên nhịp thật là `60` một phút. Hằng `MOC_CUA_SO_40_4` của AC-40.4 cũng phải đọc theo nhịp ấy, không theo `BUOC_MOI_PHUT`. ⚠️ **(b) bị chính AC-41.21 cản:** khối mỏng là `1 + 4 + 25×3 + 22 = 102` số một hàng, và `T848` đã tiêu `+283.620` byte cho 22 cột mục đích; một cột phút nữa là `+6.000` byte mỗi mã mà **không** AC nào đòi. ⚠️ **(c) phá triết lý AC-45.6** (*kiểm được từ bên ngoài*) và phá cả `doMucDich` là một **hàm thuần trên tệp** — thứ cho phép bơm một tệp giả để dựng ca ngược. 📌 **Sai số của phép tỉ lệ hàng, nói ra chứ không che:** nó đúng nếu số hàng mỗi phút **đều nhau**; chúng không đều hẳn vì cửa sổ dày của `T731` ghi mốc sát hơn. Đo được trên mã[0]: hai cửa sổ cho **954** và **955** hàng — lệch **một** hàng trên 955, tức `0,1%`. `soDo` báo cả hai số để người đọc bác được. 🐞 **Và một bẫy của chính bộ test ngược, đáng ghi vì nó làm một ca ngược báo ĐẠT:** `doiCho` của `tepSach` hoán vị `y` của hai ô `j = 1` và `j = 2`, mà ô **12** — người cầm bóng của đội khách trong tệp giả — **chính là** `j = 1`. Để `doiCho` bật là cho **người cầm bóng tự dịch**, và khi ấy đủ hai người của đội kia *"lại gần"* anh ta mà không ai chạy một mét nào: ca ngược đầu báo `soEpLai = 1` thay vì một vi phạm. Ca ngược phải tắt **cả** `dich` **và** `doiCho`. 📊 **BẢNG SÁU CON SỐ, 10 mã / 18.340 mốc — BA trong sáu không xanh:** AC-40.1 `48,08%` ❌ (**R86**); AC-40.2 `64,56%` ❌ (**R89**); AC-40.3 `r = 0,8351–0,8916` ✅ lề `0,235`; AC-40.4 `88,55%` theo **vị trí** ❌ và `100%` theo **cột mục đích** ✅ (814 dấu / 812 lần); AC-40.5 `+6,04 m`, nhỏ nhất `5,18`, **20/20** ✅; AC-40.16 `+4,14 m` theo **trung bình** ✅ và **5/9** theo **từng mẫu** ❌ (**R88**). ⚠️ **Điều kiện ra của `T835` đòi *"sáu vế xanh"* và *"AC-40.1 chuyển từ ❌ sang ✅"* — cả hai KHÔNG đạt**, nên task không được tick; thứ nó giao là một **bộ đo đủ sáu vế**, mỗi vế có `it` chống rỗng và một ca ngược. 📌 **Và nó giao BA CÂU HỎI cho người dùng, không tự quyết:** (1) AC-40.1 ở `48,08%`; (2) AC-40.16 — gác *từng mẫu* hay *trung bình*; (3) AC-40.4 — gác *vị trí* hay *cột mục đích*. Hai câu sau cùng một hình với AC-41.4 và AC-41.15: hai cách đọc, và repo đã có khuôn *gác cái chặt, báo cái lỏng*. |
| **D195** | ❗❗ **Ba câu của `T835` được người dùng trả ngày 2026-12-03, và MỘT trong ba bị phép đo bác ngay sau khi dựng** | **(1) AC-40.4: đóng băng trục dọc trong cửa sổ `'lui-ve'` — DỰNG RỒI GỠ. (2) AC-40.16: đổi đại lượng đo sang ĐỘ SÂU SO VỚI BÓNG. (3) AC-40.1: một task riêng — `T867`.** | Cho AC-40.4: nhận `88,55%`, hoặc gộp vào T867. Cho AC-40.16: gác trung bình của đại lượng cũ, hoặc gác từng mẫu và để đỏ. Cho AC-40.1: làm ngay trong lát 2, hoặc để lát sau. | 🐞 **(1) ĐÃ DỰNG VÀ PHÉP ĐO BÁC — lần thứ hai trong spec này một đường người dùng chốt hoá ra không chạm được thứ nó nhắm.** Ý: trong một cửa sổ `'lui-ve'`, hộp khối đọc chỗ quả bóng **lúc mất bóng** thay vì chỗ nó đang nằm, để mệnh đề **vị trí** của AC-40.4 đúng theo cấu trúc. Chẩn đoán của tôi: 93 lần thiếu đến từ việc khối **dâng theo bóng**. 📊 **Đo được: `88,55% → 88,45%` — KHÔNG một điểm nào**, và tổng vi phạm nợ cơ học mã[0] `2.400 → 2.405`, tức **vượt trần** mà `T832` chốt. Mua `0` và tiêu `5` thì bị **gỡ**, đúng tiền lệ `TRAN_TOC_DO_TRO_LY` của **D191**. 🧮 **Nguyên nhân thật là một LỆCH CỬA SỔ, không việc theo bóng:** bộ đo khởi cửa sổ ở **lần chạm** — nơi `doiCoBong` đổi — còn engine khởi nó ở **biên chuỗi**, và hai mốc ấy cách nhau tới cả phần đuôi của một pha, nên khi engine bắt đầu lùi thì cửa sổ `5` giây của bộ đo đã gần hết. **Bảng chéo chỉ đúng chỗ ấy:** nhánh **ép-lại** đạt `83,3%` (479/575), nhánh **lùi-về** chỉ `62,9%` (149/237). 📌 Bảng chéo ấy là thứ duy nhất của (1) còn lại, và nó đáng giá: nó nói nhánh nào yếu và bao nhiêu, thay vì một con số gộp `88,45%`. ✅ **(2) TRẢ RẤT NHIỀU:** mẫu từng cái `5/9 → 8/9`, trung bình `4,14 → 7,57` m, dải `−4,41…+13,89 → −1,36…+11,62`. 🧮 Lý lẽ: tâm dọc khối **theo quả bóng**, nên hiệu hai cửa sổ 15 phút chủ yếu đo *chỗ trận đấu diễn ra*; đo `bóng − tâm` thì số hạng bóng **triệt tiêu**, và đó đúng là đại lượng mà engine điều khiển (`LUI_TAM_KHOI` cùng `LUI_KHI_DAN` **định nghĩa** khối sâu bao nhiêu **sau** bóng). ⚠️ **Ngưỡng `3` m KHÔNG đổi — thứ đổi là ĐẠI LƯỢNG**, và nó được ghi ra mặt, cùng khuôn **D167** đã ghi cho cách đọc *"trận 90 phút"*. ⚠️ **Mẫu thứ chín vẫn âm (`−1,36` m) và CHƯA chẩn đoán được:** giả thuyết *"đội ấy mất thế dẫn giữa cửa sổ"* bị phép đo bác — phép lọc `danSuotCuaSo` (đòi dẫn ở **cả hai** đầu cửa sổ, một phép đọc điều kiện **KHI** của AC) loại **0** mẫu trên 10 mã. Nó được ghim bằng con số thay vì làm tròn vào trung bình. 📌 **(3) thành `T867`**, và nó trả **ba** món nợ cùng lúc vì cả ba đo cùng một đại lượng — khoảng cách giữa **đích** và **vị trí**: AC-40.1 cộng AC-40.2 (cả hai đỏ vì **phương sai**, mean của chúng nằm đúng giữa dải), nợ `AC-38.1`/`AC-38.2` của spec 007 (**là** mệnh đề *"dịch chuyển vượt trần"*), và cổng `AC-38.8` ở lớp vẽ (`GOC_LECH_TACH_CHEN` tồn tại **chỉ** để chịu phép tách). |
| **R86** | ❗❗ **AC-40.1 đứng ở 51,68% và BẢY giả thuyết đã bị phép đo bác — phần còn thiếu không nằm trong lát 2** | **Cao** — đây là AC đầu bài của US-40, và nó là vế duy nhất của lát 2 còn đỏ sau khi cả `hinhKhoi` lẫn `kepDocTrongKhoi` đã cắm | Bảy thứ đã thử và đo: (1) bề hộp `DAI_KHOI_DOC` — độ dốc `−0,116`, sai dấu; (2) `LUI_TAM_KHOI` — mỗi mét cộng `1,03 m` vào bề, nên chỉ đi được một chiều; (3) nhịp trục dọc **mỗi mốc** so với **biên chuỗi** — biên chuỗi cho AC-40.1 `0,4125` nhưng làm **AC-40.3 VỠ** (`r` `0,327–0,510`, dưới ngưỡng `0,6`); (4) sàn mép sau khối cách thủ môn một `SAN_GIAN_NGUOI` — tổng nợ `3.098 → 3.015`, AC-40.1 không nhúc nhích; (5) tâm khối **trôi** từ tâm thật về phía bóng (một phép làm trơn không cần thêm trạng thái) — AC-40.1 `0,5168 → 0,4190`, **xấu đi**; (6) đảo thứ tự `kepDocTrongKhoi` ↔ `kepSauHangThu` — `0,5168 → 0,5176`, và nó **mất bất biến** của `kepSauHangThu` mà AC-41.7 đứng trên; (7) kẹp cả `kem-nguoi` — `+0,6` điểm cho `−13` điểm AC-41.15 | 🧮 **Thứ còn giữ phương sai là `tachChen` và `kem-nguoi`, hai thứ KHÔNG đọc hộp.** Sau phép kẹp, **đích** của bảy trong mười người nằm trong một đoạn dài đúng `daiDoc`; **vị trí** thì không, vì `tachChen` dời người **tức thời** sau khi đích đã được tính, và vì ba người mang `kem-nguoi` đi theo đối thủ ra ngoài hộp. 📌 **Đường thoát là đường D185 đã chỉ**, và nó nay có một bằng chứng thứ hai: *"đưa phép giãn vào ĐÍCH rồi để `buocCoHoc` tự đi"* — cùng một thay đổi vừa hạ nợ cơ học về **0 theo cấu trúc** vừa đưa vị trí về trong hộp, vì cả hai bệnh có **cùng** một nguyên nhân là phép dời tức thời. Chưa ai đo nó. ⚠️ **Không được hạ ngưỡng 70% để lát 2 xanh**, và không được khai AC-40.1 đạt: `T835` ghim `51,68%` bằng một `expect` **nhỏ hơn** ngưỡng, đúng khuôn `T823` đã làm cho năm con số nền |
| **R87** | ❗❗ **Ngoại lệ có tên của AC-38.8 đi từ MỘT lên HAI mẫu, và chính chú thích của nó ra luật rằng lúc ấy cách này PHẢI BỊ BỎ** | **Cao** — AC-38.8 là một AC của spec 007 mà người dùng đã chốt, và đây là lớp **vẽ**, nơi người dùng nhìn | `viTriVe.test.ts` ghim **đúng một dòng** `'K7M2R9XQ4B ô 6 mốc 10451 … góc=48.93 trần=45'`. Sau T832 danh sách thành **hai** dòng, và **cả hai đều mới** — mẫu cũ biến mất: `'K7M2R9XQ4B ô 4 mốc 2245 góc=48.38'` và `'P3V8N1TZ6C ô 21 mốc 5244 góc=67.78'`. Mẫu tệ nhất đi `48,93° → **67,78°**` so với trần `45°`, tức phần của phép tách `33,93° → **52,78°**` thay vì ≤ 30° | 📌 Nguyên văn luật mà chính nó đã ra ở T858: *"Nếu lát 2 (`hinhKhoi`, T832) đẩy con số này lên hai, ba mẫu thì cách này phải **bị bỏ**, không được nới tiếp: `tachChen` phải được làm nhẹ hơn, hoặc lề phải được người dùng **xem lại**"*. ⚠️ Cả hai đường ấy **ngoài phạm vi T832**: làm nhẹ `tachChen` là đúng việc **D185** đã khoanh, còn nới lề là việc của người dùng. 🧮 **Và lề `GOC_LECH_TACH_CHEN` vẫn KHÔNG nới được**: một `it` cùng file đòi nó `<= TOC_QUAY_NHANH`, với lý lẽ *"lề mà nuốt cả trần thì phép kiểm thôi canh trần"*. 📌 Mệnh đề **thật** của AC-38.8 — *"đường chạy nhanh là một đường cong"* — vẫn do **trung vị góc** gác, và nó không dịch |
| **R88** | ⏳ **Ngưỡng 3 m của AC-40.16: GẦN dựng được sau khi đổi đại lượng đo — `8/9` mẫu, một mẫu chưa chẩn đoán được** (trước khi đổi: `5/9`, nhiễu ±13 m) | **Cao** — AC-40.16 là một AC của spec này mà người dùng đã chốt, và cơ chế thì đã dựng xong | Cú lùi khối hoạt động và đo được: độ dốc **0,47 m** tâm-dọc-đo-được trên mỗi mét `LUI_KHI_DAN`. Ở `LUI_KHI_DAN = 3` (con số `tasks.md` đề) lùi trung bình là **−0,53 m** — tức **sai dấu**; ở `8` là `+2,13`; ở `12` là **`+3,91`**; ở `16` là `+5,87`. Nhưng dải **từng mẫu** ở `12` là **−4,41 … +13,89** m, và chỉ **5/9** mẫu qua ngưỡng 3 m. Ở `16` vẫn còn `−1,72` và `6/9` | 🧮 **Nguyên nhân là ĐỊNH NGHĨA của phép đo, không một thiếu sót của cơ chế.** AC so *"trung bình tâm dọc ở 15 phút cuối"* với *"trung bình của chính họ ở 15 phút trước đó"*, và tâm dọc khối **theo quả bóng** — nên hiệu của hai cửa sổ chủ yếu đo **chỗ trận đấu diễn ra**, không đo ý định của đội. Nếu phần lớn 15 phút trước diễn ra ở sân nhà và 15 phút cuối ở sân đối phương thì tâm **dâng** dù khối đã lùi. Tín hiệu 3 m nằm trong một đại lượng dao động `±13` m. ⚠️ **Và mẫu thì mỏng theo cấu trúc:** chỉ **9** trong 20 cặp đội-trận có một đội **đang dẫn** ở phút `tongPhut − 15`; 11 cặp còn lại hoà hoặc đã có đội dẫn đổi chiều. Không mã trận nào thêm được mẫu mà không đổi `MA_TRAN_CO_DINH`. ✅ **NGƯỜI DÙNG CHỐT ĐỔI ĐẠI LƯỢNG ĐO ngày 2026-12-03 (D195), và nó trả phần lớn rủi ro này:** đo **độ sâu so với bóng** (`bóng − tâm`) thay vì tâm dọc tuyệt đối, nên số hạng bóng **triệt tiêu**. Mẫu từng cái `5/9 → **8/9**`, trung bình `4,14 → **7,57** m`, dải `−4,41…+13,89 → **−1,36…+11,62**`. ⚠️ **Mẫu thứ chín vẫn âm và CHƯA chẩn đoán được**, nên rủi ro này **chưa đóng**: giả thuyết *"mất thế dẫn giữa cửa sổ"* bị bác (phép lọc `danSuotCuaSo` loại **0** mẫu trên 10 mã). 📌 **Chốt `LUI_KHI_DAN = 12`**: giá trị nhỏ nhất cho **trung bình** qua ngưỡng ở đại lượng **cũ**, và nó chưa được hiệu chỉnh lại cho đại lượng mới — ở đại lượng mới lề đã rộng (`7,57` so với `3`), nên hạ nó xuống là một việc đáng xem khi lát sau đo lại. ⚠️ **`T835` phải đặt câu hỏi cho người dùng, không tự chọn cách đọc:** gác *từng mẫu* thì vế đỏ vĩnh viễn; gác *trung bình* thì nó xanh ở `3,91` m. Khuôn tiền lệ là AC-41.4 (hai cách đọc, gác cái chặt, báo cái lỏng) và AC-41.15 (chẵn và có lề) |
| **R89** | ⚠️ **AC-40.2 đã ĐẠT rồi MẤT LẠI trong cùng một lát, và lần mất là một ĐÁNH ĐỔI người dùng chốt — đừng đọc nó như một hồi quy** | **Trung bình** — vế này không vỡ âm thầm: một cổng ở `doMucDich.test.ts` ghim `0,6456` và khẳng định nó **dưới** ngưỡng, nên ngày ai sửa nó lên thì phép kiểm đỏ và người đọc được dẫn tới đây | `T832` đưa AC-40.2 `8,52% → 97,46%`; `T834` đưa về **64,56%** để mua AC-40.5. Ba đòn bẩy gỡ ghép nối đều bị phép đo bác — xem **D193** | 📌 **Đường trả vẫn là đường D185 đã khoanh**, và nay nó có một bằng chứng thứ ba: nếu `tachChen` thôi dời người **tức thời** thì phương sai của **cả** AC-40.1, AC-40.2 và AC-38.x cùng co lại, vì cả ba đo cùng một thứ — khoảng cách giữa **đích** và **vị trí**. ⚠️ **Không được "sửa" AC-40.2 bằng cách hạ `GIAN_KHI_CO_BONG`**: làm thế là trả lại AC-40.5, tức đổi một AC lấy một AC lần thứ hai mà không hỏi |
| **R85** | ❗❗ **Lề của AC-38.10(c) co về 0,48 m, và T858 là lần nêu lại THỨ TƯ liên tiếp** — ✅ **ĐÃ TRẢ ở T832, nhưng KHÔNG bằng đường rủi ro này đề ra: xem D191** | **Cao** — vế này là một AC của spec 007 mà người dùng đã chốt, và nó còn **một** bậc trước khi hết đường | `LECH_TRO_LY_TOI_DA` của `tranLienTuc.test.ts` đi **14 → 22 → 23 → 24 → 24,6** m, trong khi `LE_TRO_LY_THUC` của AC-38.10 là **25**. Đo được ở T858: **24,5173** m trên 20 mã. Ba lần trước đều vì mô hình cho người ta **đi nhanh hơn**; lần này vì **neo của trọng tài đổi nghĩa** — T858 làm `dangBay` thôi đúng cho đoạn dẫn, nên trong pha dẫn trọng tài bám **chỗ quả bóng đang được dẫn** thay vì **điểm đến của đoạn** | 📌 **Ghim 24,6 chứ KHÔNG ghim 25, và đó là chủ ý:** 25 là con số của **chính AC**, nên ghim dây bẫy vào đó là biến nó thành một bản sao của thứ nó đáng lẽ gác **trước**. Ở 24,6 nó còn **0,08** m đường trước khi kêu, và còn `0,48` m trước khi AC thật vỡ. ⚠️ **Lần tới mà nó chạm 25 thì KHÔNG được nêu lại** — chú thích của chính nó đã ra luật ấy từ T865, và T858 nhắc lại: `viTriTrongTai` phải cho trợ lý một **trần tốc độ riêng**, hoặc AC-38.10 phải được người dùng **xem lại**. 🧮 **Và chiều của nguyên nhân đã đổi, nên cách sửa cũng đổi:** ba lần đầu là *"người chạy nhanh hơn"*, lần này là *"đích của trợ lý dao động hơn"*. Một trần tốc độ cho trợ lý xử được cả hai; một phép làm trơn **đích** của anh ta chỉ xử được lần này. 📌 Lát 2 (`hinhKhoi`, T832) dời tâm **dọc** của cả khối, tức dời đúng cái `capHangThuCuoi` mà `viTriTrongTai` đọc — nên rủi ro này **chạm lát sau**, không đứng yên |
| **R79** | **Một mốc tiêu quá `RUT_MOI_MOC = 64` lần rút**, và cổng canh `throw` **giữa lúc mô phỏng** | Trung bình | Trận ném lỗi giữa đường; và nếu dải bị nới **sau** khi trận đầu tiên được lưu thì `hatGiongMoc` của mọi mốc `k > 0` dịch | **D164** đặt một task **CHẶN**: thay `const daRut = 0` bằng bộ đếm thật, **đo** số lần rút lớn nhất một mốc trên 10 mã, **báo số**, rồi mới ghim. **D152** giữ nhu cầu rút thấp theo thiết kế: phân công mục đích **tất định theo thứ tự ô**, nên 22 người tiêu **0** lần rút. Nếu đo ra vượt: nới lên **256** (`11.508 × 256 ≪ 2^30`), và nó đổi **vị trí** chứ không đổi **tỉ số** |
| **R69** | **Rò rỉ kết cục.** Một dòng đọc vị trí mét rồi cho nó ảnh hưởng tới một quyết định của v6 — rất dễ xảy ra **vô tình** khi `tranLienTuc.ts` đã có cả hai thứ trong cùng một hàm | **Cao** | Phá **lời hứa nền** của cả spec, và phá nó **âm thầm** — tỉ số đổi mà không AC nào đỏ | Phép kiểm tệp vàng ở **mục 7.2**: 10 mã, so dòng sự kiện và tỉ số **từng ký tự**, chạy ở **mọi** lát cắt. Tệp vàng sinh ở **lát 0**, trước khi một dòng nào của spec 009 chạy. Cộng `rutMoiMoc` đã có sẵn: nó đếm số lần rút mỗi mốc và ném khi quá 64 |
| **R70** | **Quãng đường 9–12 km không ra.** Đó là một bài hiệu chỉnh, không phải một bài cấu trúc: trung bình phải đúng **1,85 m/s** trên 90 phút | **Cao** | AC-40.10 và AC-40.11 đỏ | Đo **sớm**, ở lát 0, để biết nền là bao nhiêu (hôm nay gần như chắc chắn thấp hơn nhiều: 28,2% số lượt đứng im hoàn toàn). Nếu dải không ra: **hỏi người dùng**, và nhớ rằng chính AC-40.10 tự ghi *"⏳ hợp đồng có ngày hết hạn"* — spec 010 sở hữu phân bổ cường độ, và tổng quãng đường là **hàm của** nó |
| **R71** | **Hai con số thể lực trôi khỏi nhau** và người đọc code sau này gộp chúng lại | Trung bình | `theLucCoHoc` rò vào v6 → R69 | **D149** đặt hai tên khác nhau rõ, và mỗi file mang một khối chú thích trỏ sang file kia nói **vì sao** chúng phải tách. `theLuc.ts` **không đổi một dòng**, nên một lần sửa nó là một dòng diff dễ thấy khi review |
| **R72** | ✅ **ĐÃ XỬ — không còn là rủi ro.** AC-40.12 đo *"thay người do máy"*, thứ v6 không có (`kiemTraCanThiep`, `tran.ts:1095`), nên mẫu là `0/0` | **Chắc chắn** — đã đo | AC-40.12 xanh **vô nghĩa** (0/0), hoặc đỏ vì phép kiểm chống rỗng | Người dùng chốt **2026-11-28**: chuyển nội dung AC sang **spec đầu tiên sở hữu huấn luyện viên máy**. Giữ hàng này trong bảng thay vì xoá, vì nó ghi lại **vì sao** một AC rời khỏi spec — và vì nó nêu tên cái bẫy đã bị từ chối: tự thêm thay người do máy là **sinh một dòng sự kiện** (→ **R69**) |
| **R73** | **Phép phân công mục đích không tất định** vì nó đi qua một `Map` hoặc một `sort` không bền | Trung bình | **P1** vỡ, AC-41.20 đỏ, và nó chỉ lộ ra ở một mã trận lẻ | `phanMucDich` xếp theo **chỉ số ô đội hình** (0..10), đúng khuôn `choDungDoiHinhMet` đã làm — chú thích của nó ghi *"thứ tự đầu vào là thứ tự `doiHinhTrenSan`, nên hàm **tất định**"*. Phép kiểm chạy hai lần cùng đầu vào và so từng phần tử |
| **R74** | **Hai AC mới cho 0 mẫu** vì điều kiện lọc không bao giờ thoả (*"bóng ở phần sân của họ"*, *"đội đang dẫn ở 15 phút cuối"*) | Trung bình | Một AC xanh mà không đo gì — lỗi đã bắt được **bốn** lần trong dự án này | Khuôn `VE_CHUA_CO_MAU` của `doCoHoc.ts`: một vế 0 mẫu **phải** được khai kèm lý do, không được im lặng. Cộng một `it` **⚠️ CHỐNG RỖNG** riêng cho **mỗi** phép đo tỉ lệ, đúng quy ước 37 lần trong 15 file |
| **R75** | **Cột mới của tệp xuất làm `doCoHoc.ts` lệch cột** | Thấp | Sáu món nợ cơ học báo sai, và lưới canh không-tệ-đi thành vô dụng | `doCoHoc.ts:290` `bangCot` tra cột **bằng tên** từ hàng tiêu đề, không bằng chỉ số — nên **D151** an toàn theo cấu trúc. Vẫn chạy `doCoHoc.test.ts` ở lát 4 để khẳng định |
| **R76** | **`phanMucDich` làm hai người cùng nhắm một chỗ**, mở lại *"bị đè lên nhau"* mà T814 đã trả | Trung bình | Phá một phép đo đã đạt của spec 007, và phá đúng câu người dùng đã nói | `tachChen` vẫn là **lưới cuối** và nó không đổi một dòng. Cộng: phép đo *"không hai người chồng nhau"* của spec 007 chạy ở **mọi** lát cắt, và **mục 6 của spec** nêu nó thành một trường hợp biên |
| **R77** | **Mục đích đúng nhưng nhìn vẫn sai.** Mọi phép đo xanh mà người dùng xem trận vẫn thấy máy móc | Trung bình | Lát 6 không qua, và spec không đóng được | Đây là rủi ro **không giảm được bằng máy** — tiền lệ: *"11 cặp khiêu vũ"* (T814) và *"giật cục"* (T817) đều xanh hết phép kiểm. Giảm thiểu duy nhất: **cho người dùng xem sớm**, ngay cuối lát 1, không đợi lát 6  ✅✅ **ĐÃ TRẢ LẦN HAI ở `T836`, 2026-12-03:** người dùng xem trận `K7M2R9XQ4B` (90 phút, liên tục, sa bàn — xác nhận bằng `viewBox` đúng `KHUNG_SA_BAN`) và phán **"khác rồi"**. 📌 **Và lần này nó phân biệt được hai thứ dễ lẫn:** tôi quan sát được người hai đội **bó cụm** quanh quả bóng khá chặt, khớp với `AC-40.2` đang đỏ ở `64,56%` — nhưng người dùng xem và vẫn phán *"khác rồi"*. Nên cái **đo ra đỏ** và cái **nhìn ra sai** là hai tập khác nhau, và rủi ro này chỉ gác tập thứ hai. |

**Rollback:** từng lát cắt lùi được độc lập, và lùi **sạch** vì spec 009 không di trú một dữ liệu nào.

- **Lát 0** (tệp vàng + bộ đo): chỉ thêm file test. `git revert` là xong.
- **Lát 1–3** (mục đích, khối, thể lực): lùi là trả `viTriMet.ts` về `phanDichCuaO`/
  `dichNguoiKhongBong` và bỏ `TrangThaiLienTuc.nguoi`. **Không** chạm bản ghi trận, **không**
  bump phiên bản (**D148**), nên **không trận đã lưu nào biết chuyện gì xảy ra**.
- **Lát 4** (tệp xuất): bỏ một khoá khỏi `KHOA_NGUOI`. Tệp xuất là **đường một chiều** — không
  có đường nhập nào đọc nó, nên bỏ một cột không làm hỏng một tệp sao lưu nào (**P7**).
- **Lát 5–6**: không có code để lùi.

⚠️ **Thứ KHÔNG lùi được, và vì thế nó không được làm:** bump `PHIEN_BAN_ENGINE_LIEN_TUC`. Một
khi trận mới lưu với 102, hạ về 101 là tước nút đấu lại của **chúng**. **D148** không bump chính
vì lý do này.

---

## 9. Thứ tự triển khai

Chia theo **lát cắt dọc chạy được**, không theo tầng. Mỗi lát xong là **xem được một trận** và
nhìn thấy đúng thứ lát ấy mang lại.

### Lát 0 — ba cái thước, và không một hành vi nào đổi

Lát này **không sửa gì cả**, và nó là lát không được bỏ: một thước dựng **sau** khi sửa là một
thước đo chính thứ mình vừa sửa. Ba việc, và **việc thứ ba CHẶN mọi lát sau**:

**0a. Bảng vân tay của chế độ liên tục.** 10 mã của `MA_TRAN_CO_DINH`
(`src/engine/__fixtures__/doiMau.ts`), ghim **dòng sự kiện và tỉ số** theo đúng khuôn `MOC_V6`
của `tuongThichEngine.test.ts`. ⚠️ Khuôn ấy hôm nay **chỉ phủ chế độ cổ điển**, nên chế độ liên
tục **chưa có** bảng vân tay nào — tức câu *"không đổi một ký tự"* hôm nay **không kiểm được**.
Dựng nó **trước** là điều kiện để câu ấy có nghĩa.

**0b. Nền nợ cơ học của spec 007: TỈ LỆ, trên đủ 10 mã.** `doCoHoc` cho AC-38.1, 38.2, 38.3,
38.4, 38.6, 38.11 — ghi **`số vi phạm / tổng mẫu`** của từng vế, **cả tử lẫn mẫu**, rồi đòi tỉ lệ
**không tăng**. Giá: **≈ 3,3 giây** mỗi lượt chạy test (**R78**).

⚠️ **Sáu con số `249+104 / 23+3 / 62+312 / 1 / 280+144 / 22` KHÔNG phải nền** — chúng trộn hai
cỡ mẫu (năm con số từ `T742`, một con số từ `T816` trên **một** mã), nên dùng chúng là dựng một
cổng **vừa chết vừa đỏ sai**. Xem **D169**; `spec.md` mục 8 đã được sửa cùng ngày.

**0e. ❗ Ghim lại các con số tuyệt đối của `doCoHoc.test.ts`.** File ấy ghim **bằng đẳng thức**
hàng chục con số đo trên **một** mã, và D165 + D152 + trần tốc độ mới dời vị trí **từng mốc** nên
chúng đỏ. Không task nào sở hữu việc này trong bản trước của plan — xem **D171**. Phân loại từng
`toBe`: vế nào là **ngưỡng nợ** thì thành `toBeLessThanOrEqual` trên tỉ lệ, vế nào là **số mẫu**
thì ghim lại con số mới **kèm lý do**.

**0c. ✅ ❗ Bộ đếm lần rút THẬT — XONG 2026-11-29 (`T821`), cổng chặn đã mở.** Hằng số viết tay ở
`buocPhutLienTuc` được thay bằng `taoRngMoc(maTran, chiSoMoc)` — một lớp bọc `Rng` có đếm, **một
nguồn mỗi mốc**, chốt ở lối ra duy nhất của `thucTheTaiMoc`.
📊 **Đo được trên 10 mã, 60.340 mốc: đỉnh rút một mốc = 0**, trần 64 ⇒ **không nới**
`RUT_MOI_MOC`. Con số 0 là **nền**: `hatGiongMoc` và `hatGiongDong(ma, 2)` là hai cửa duy nhất
vào dòng 2 và trước spec 009 không mã sản phẩm nào gọi chúng. Cái đổi là cổng dải **cắn được**.
Bảng vân tay 10 mã khớp **từng ký tự** trước/sau, nên task này **không đổi một hành vi nào** —
đúng điều kiện của lát 0. Xem **D164** và **R79**.

**0f. Xuất `giaTriChiSo` — một dòng, và nó ở lát 0 vì nó KHÔNG đổi một hành vi nào.** Thêm từ
khoá `export` vào `function giaTriChiSo` (`sucManh.ts:66`), để hai công thức của mục 4.5 đọc
chỉ số qua **một** đường thay vì nhân bản tập chỉ số thủ môn và đường lui. Đây là **ngoại lệ duy
nhất** của cổng RA số 5, và **D172** ghi diff mong đợi từng ký tự: `git diff -U0`, sau khi loại
hai dòng đầu tệp `---`/`+++`, cho **đúng hai** dòng, dòng `+` bằng dòng `-` cộng đúng bảy ký
tự `export `. ⚠️ Nó ở lát 0 **đúng vì** lát
này không sửa hành vi: một ngoại lệ của cổng gác đường kết cục phải xảy ra ở chỗ **không có hành
vi nào đang đổi** để trộn lẫn vào.

**0d. Bốn con số nền của US-40 mà `spec.md` KHÔNG có.** AC-41.3/41.4/41.6/41.7 đều mang một dòng
*"hôm nay con số này là X"*; **AC-40.1/40.2/40.3/40.5 không mang dòng nào**. Đo chúng trên 10 mã
hiện tại và ghi bốn con số vào plan, đúng như spec đã làm cho US-41.

📌 **Dự báo bằng số học, và nó phải được kiểm chứ không được tin** — xem **D165**:

| AC | dự báo | **đo được** (10 mã, 2026-11-29, trong `vitest`) | vì sao / chênh |
|---|---|---|---|
| AC-40.1 dải dọc 30–40 m | ❌ **≈ 57,75 m** | ❌ **44,80 m** · trong dải ở **4 / 17.284** mốc = **0,023%** (cần ≥ 70%) | dự báo **thừa 12,95 m**: nó lấy dải chỗ-đứng `(0,9 − 0,35) × 105` mà **quên hệ số bám bóng**. `viTriMet.ts:71-76` viết sẵn đại số ấy: `đích_i = (1−p)·chỗ_i + p·bóng` co dải lại `(1−p)` lần, `PHAN_DICH_THEO_BONG = 0,25`. 44,80 / 57,75 = **0,776** |
| AC-40.2 dải ngang 35–45 m | ✅ **≈ 38,08 m** *("đạt sẵn")* | ❌ **29,33 m** · trong dải ở **0 / 17.284** mốc = **0,00%** | **DỰ BÁO BỊ BÁC — AC này KHÔNG đạt sẵn.** Cùng một lỗi: 29,33 / 38,08 = **0,770**, đúng cùng hệ số `(1−p)` với AC-40.1. Hai dự báo sai **cùng một thừa số**, nên đó là lỗi của **phương pháp dự báo**, không phải hai lần rủi |
| AC-40.3 tương quan ≥ 0,6 | ✅ **≈ 1** | ✅ **0,9310** (dải **0,9163–0,9481** trên 20 giá trị = 10 mã × 2 đội) | **đạt sẵn, và đây là AC duy nhất đạt sẵn.** Affine đúng như dự báo, nhưng `p_i` **khác nhau từng ô** (`BIEN_DO_PHAN_DICH = 0,06`) nên không đúng 1. Biến thể tâm = trung điểm min-max cho **0,9501** |
| AC-40.5 chênh ≥ 5 m | ❌ **0 m** | ❌ **−0,0901 m** · **19/20** giá trị **ÂM** (−0,2256 … +0,1004) | dự báo đúng về hạng, **sai về dấu**: khối **hẹp hơn** khi có bóng, nên khoảng cách tới đích không phải 5 m mà **5,09 m**. Có bóng 29,2948 m, không bóng 29,3849 m |
| AC-40.9 không nhảy quá 1 m/s | ✅ **≤ 0,86 m/s** | — *(ngoài phạm vi T823)* | `8,6 × 0,10` là bậc lớn nhất AC-40.8 sinh được — **đạt sẵn** |
| AC-41.6 tỉ lệ đứng im | ⏳ **28,2% hay 66,08%?** | ❌ **72,3130%** (**924.522 / 1.278.500** lượt) | **cả hai con số cũ đều sai.** Mẫu số chốt theo **D168** (mọi ô người ≠ `nguoi_giu` của mốc sau, cả hai đội, **kể cả thủ môn**), ngưỡng chốt theo **D173** (`tốc độ < NGUONG_DUNG_YEN = 0,3` m/s). Biến thể: **bỏ thủ môn** → 72,1143% (834.978/1.157.854); **loại ô giữ bóng ở cả hai mốc** → 72,3966% (924.364/1.276.806). Dải mờ `±LE_TOC = 0,04` m/s chỉ chứa **11.162 lượt = 0,87%** |

⚠️ **MỘT AC đạt sẵn, không phải hai — và việc ấy phải nói ra, không được nhận công.** Phép đo
khẳng định **AC-40.3** đạt **trước** spec 009; phép kiểm của nó ở lại làm **dây bẫy chống hồi
quy**, vì **D165** thay chính hai bảng tỉ lệ đang làm nó affine. **AC-40.2 thì KHÔNG đạt sẵn**:
29,33 m nằm **ngoài** dải 35–45 m ở **100%** số mốc, nên nó là một AC `T835` phải **chuyển từ
❌ sang ✅**, không phải một AC để canh hồi quy.

🐞 **Và đây là lỗi của chính mục này, `T823` tìm ra bằng phép đo ngày 2026-11-29.** Hai dự báo
❌57,75 và ✅38,08 đều bỏ quên **cùng một** thừa số, và hệ số ấy
nằm ngay trong khối đại số mà `viTriMet.ts:71-76` viết sẵn cho đúng mục đích này. Bài học ghi
lại: một dự báo bằng số học phải **đi qua mọi phép biến đổi** giữa hằng số và đại lượng đo được,
chứ không chỉ qua phép biến đổi dễ thấy nhất.

⚠️ **MẪU SỐ của AC-40.1 và AC-40.2 là một quyết định, không phải một phép đếm** — xem khối chú
thích đầu `doMucDich.ts`. Đọc *"đội không có bóng"* theo **cái chạm** (`nguoi_giu` của mốc) cho
**34 mốc trên cả 10 mã**, một mã cho **0**; đọc theo **pha** (lấp tiến đội của lần chạm gần nhất)
cho **17.284**. Cả hai con số được khẳng định trong `doMucDich.test.ts`, nên lựa chọn ấy bác được
bằng một dòng.

Cộng khung `doMucDich.ts` với các phép đo **đo được ngay hôm nay** (dải khối, số mục đích, nhóm
hướng, tỉ lệ đứng im, tỉ lệ việt vị, quãng đường), chạy và **ghi con số nền vào chú thích**.

**Xong khi:** `npm test` xanh · bảng vân tay 10 mã tồn tại và ghim · **tỉ lệ nợ 007 của MƯỜI
MỘT vế, cả tử lẫn mẫu**, ghi vào chú thích · các `toBe` tuyệt đối của `doCoHoc.test.ts` đã được phân loại
và ghim lại · bộ đếm rút báo một con số thật · bốn con số nền của US-40 ghi vào plan · bộ đo in
ra sáu con số nền khớp bảng `spec.md` mục 1 · `giaTriChiSo` đã xuất và diff đúng **hai** dòng.

### Lát 1 — mục đích, và 22 người đi bốn hướng khác nhau

`mucDich.ts` + `khoiDoiHinh.ts`, cắm vào `tranLienTuc.ts` thay đường
`dichNguoiKhongBong`/`phanDichCuaO`. Mở rộng `TrangThaiLienTuc.nguoi`.

Đây là lát **đổi nhiều nhất** và trả **năm AC nặng nhất**: AC-41.1, AC-41.3, AC-41.4, AC-41.7,
AC-41.14. Hết lát này người dùng mở trận là thấy ngay — hoặc thấy ngay là chưa được.

**Xong khi:** bộ đo cho ≥ 3 mục đích ở ≥ 80% mốc, ≥ 2 nhóm hướng ở ≥ 70% cặp mốc, việt vị
< 20%; tệp vàng **khớp từng ký tự**; sáu món nợ cơ học không tăng.

### Lát 2 — khối có hình dạng và phản ứng mất bóng

Hoàn thiện `khoiDoiHinh.ts`: dải dọc/ngang, tương quan theo bóng, giãn khi có bóng, cửa sổ 3–5 s
sau mất bóng, lùi khối khi đang dẫn ở 15 phút cuối.

**Xong khi:** AC-40.1 → 40.5 và AC-40.16 đo đạt; tệp vàng khớp.

### Lát 3 — thể lực cơ học và trần tốc độ theo chỉ số

`theLucCoHoc.ts`; gọi `tocDoToiDa(chiSoTocDo)` từ mã sản phẩm **lần đầu**; chấn thương.

Lát này là lần đầu **chỉ số tốc độ do người dùng nhập** ảnh hưởng tới chuyển động ở chế độ liên
tục — tức lần đầu giá trị cốt lõi ở hiến pháp mục 1 (*"kết quả phản ánh chỉ số do người dùng
nhập"*) đúng ở tầng vị trí.

**Xong khi:** AC-40.6 → 40.13, AC-40.17, AC-40.18 đo đạt; quãng đường trong 9–12 km (5–6 km thủ
môn); tệp vàng khớp.

### Lát 4 — hành động, bốn nhánh, và tệp xuất

`hanhDong.ts`; cột mã mục đích vào khối mỏng; điền `hanh_dong`/`muc_dich` khung dày; sửa hai
chú thích lạc hậu của `tepXuat.ts`.

**Xong khi:** AC-41.2, AC-41.8 → 41.13, AC-41.21, AC-41.22 đo đạt; kích thước tệp **báo số
trước/sau** và dưới 11.000.000 byte.

### Lát 5 — đo và báo số ngân sách, rồi hỏi

Đo thời gian một trận liên tục, đối chiếu 78,95 ms, **báo số**. Nếu vượt: **một câu hỏi cho
người dùng**, không phải một chỗ tự nới.

**Xong khi:** con số được ghi vào `plan.md` và người dùng đọc nó.

### Lát 6 — người dùng xem và phán

Lớp kiểm cuối của Definition of Done. Không code.

---

## 10. Việc cần người dùng chốt trước khi `/tasks`

**Một câu hỏi còn chờ, và nó KHÔNG chặn `/tasks`.** Năm việc, theo đúng khuôn mục 10 của plan 011:

- [x] **AC-40.17 nêu ví dụ một chỉ số thủ môn KHÔNG điền** → plan chọn ba chỉ số thủ môn thật sự
  có (**D156**). Là **ví dụ** trong ngoặc, không phải thân AC, nên plan xử được — chỉ báo.
- [x] **AC-41.22 nêu ví dụ một chỉ số KHÔNG TỒN TẠI** → plan dùng `nhan-quan` + `quyet-doan`
  (**D157**). Cũng là ví dụ — chỉ báo.
- [x] **"Một công thức ghi trong spec" — ghi ở đâu** → mục 4.5 của plan này (**D158**).
- [x] ❓ **AC-40.12 không có một phần tử nào để đo** → **người dùng chốt 2026-11-28: chuyển nội
  dung AC sang spec đầu tiên sở hữu huấn luyện viên máy**, giữ nguyên số và nguyên lời. Spec 009
  còn **36 AC**, và mục 6 phủ **hết**. Đã ghi vào Non-goals và Nhật ký làm rõ của `spec.md`.
- [x] ✅ **78,95 ms có phải ngân sách của chế độ liên tục không** → **KHÔNG**, người dùng chốt 2026-11-29. Ngân sách là **3.000 ms** (hiến pháp mục 3). Xem **10.4** và **D178**.
  **Cần người dùng chốt** — nhưng nó **không** chặn việc đo.

Ba việc đầu là **dữ kiện spec nói sai**, không phải lựa chọn: tôi đã chọn đường duy nhất còn lại
và ghi thành quyết định; chỗ này chỉ để người dùng biết. Việc thứ tư là một **câu hỏi thật** và
nó **đã được trả lời**, nên **`/tasks` chạy được**. Việc thứ năm cũng là một câu hỏi thật, nhưng
nó **không chặn** gì: lát 5 đo và báo số dù nó được trả lời thế nào.

### 10.1 ⚠️ Hai chỉ số mà ví dụ trong spec nêu KHÔNG tồn tại *(đã xử, chỉ báo)*

- AC-40.17 nêu ví dụ *"phản xạ và đọc tình huống"* cho thủ môn. `doc-tinh-huong` **không nằm
  trong 8 chỉ số chung mà thủ môn điền** (`attributes.ts:42-51`), nên nó rơi về giá trị lui và
  **mọi thủ môn sẽ ra một con số giống nhau** — tức AC-40.17 đỏ. → **D156** dùng
  `phan-xa` + `bat-bong` + `quyet-doan`.
- AC-41.22 nêu ví dụ *"tầm nhìn và bình tĩnh"*. **Không có chỉ số nào tên "bình tĩnh"** trong
  18 mã của `types.ts:58-76`. → **D157** dùng `nhan-quan` + `quyet-doan`.

Cả hai AC chỉ ràng *"suy ra từ các chỉ số đã có"*; phần trong ngoặc là **ví dụ**. Nên đây không
phải một lần sửa AC, và không cần người dùng chốt — nhưng nó phải được **nói ra**, vì nếu người
dùng đọc ví dụ ấy như một yêu cầu thì họ sẽ thấy plan làm khác.

### 10.2 ⚠️ *"Một công thức ghi trong spec"* — ghi ở đâu *(đã xử, chỉ báo)*

AC-40.17 và AC-41.22 đòi công thức *"ghi trong spec"*, nhưng `spec.md` mở đầu bằng một dòng cấm
mọi chi tiết kỹ thuật. **D158** đọc nó là *"ghi trong tài liệu đặc tả, không phát minh trong
code"* và đặt công thức ở `plan.md` mục 4.

### 10.3 ✅ AC-40.12 không có phần tử nào để đo — **người dùng chốt 2026-11-28: (b)**

> AC-40.12 — KHI một cầu thủ được thay ra THÌ người vào sân PHẢI có thể lực từ 90 trở lên và
> người rời sân PHẢI có thể lực từ 70 trở xuống, ở ít nhất **80% số lượt thay người do máy
> quyết định**.

**Dữ kiện đo được:** v6 **không có thay người do máy**. `kiemTraCanThiep` (`tran.ts:1095`) chặn
thẳng — `canThiep.doi !== tt.doiCuaNguoiDung` → `'khong-phai-doi-cua-ban'` — nên **đội đối
phương không bao giờ thay người**. Mọi lần thay người đều do **người dùng** bấm
(`TrangTran.tsx:729` → `useMatch.ts:335`) hoặc do phát lại bản ghi. Và `theLuc` **không xuất
hiện trong một điều kiện nào** của việc thay người.

Nên AC-40.12 có **mẫu rỗng**: `0/0`. Nó xanh một cách vô nghĩa, và phép kiểm chống rỗng mà mục
7.3 đòi sẽ làm nó **đỏ**.

**Ba đường, và cái giá của từng đường:**

| | Đường | Cái giá |
|---|---|---|
| **(a)** | **Dựng thay người do máy** trong spec 009 | Một lần thay người là một **dòng sự kiện mới** → **vỡ lời hứa nền** *"dòng sự kiện và tỉ số không đổi một ký tự"*, và vỡ nó ở đúng chỗ R69 canh. Còn phải mở cổng `kiemTraCanThiep` cho máy, tức đổi một hợp đồng của v6 |
| **(b)** | **Chuyển AC-40.12 sang spec sau** (nơi sở hữu huấn luyện viên máy) | Spec 009 mất một AC. Nhưng spec đã có một Non-goal cùng hướng — *"Huấn luyện viên máy đổi sơ đồ giữa trận… cần một tác nhân ra quyết định ở cấp **đội**, không phải cấp **người**. Để lại cho một spec sau"* — và thay người do máy là **đúng tác nhân ấy** |
| **(c)** | **Đọc lại AC là về thay người do NGƯỜI DÙNG**, và đo trên một chuỗi can thiệp dựng sẵn | AC đổi nghĩa: *"do máy quyết định"* thành *"do người dùng"*. Nó đo được, nhưng nó đo **người dùng chơi có hợp lý không**, không đo ứng dụng |

✅ **Người dùng chọn (b) ngày 2026-11-28.** Nội dung AC-40.12 chuyển sang **spec đầu tiên sở hữu
huấn luyện viên máy**, giữ **nguyên số** và **nguyên lời**.

**Đã làm, trong cùng một commit:**

- Gỡ AC-40.12 khỏi mục 4 của `spec.md`. Spec 009 còn **36 AC** (17 ở US-40, 19 ở US-41).
- Ghi nó thành một **món nợ có tên** trong Non-goals của `spec.md`, gắn vào đúng dòng Non-goal
  đã đẩy *"huấn luyện viên máy đổi sơ đồ giữa trận"* sang một spec sau — **cùng tác nhân cấp
  đội**, nên nó về cùng một chỗ thay vì mở một món nợ thứ hai.
- Ghi vào **Nhật ký làm rõ** của `spec.md`, lượt bốn, kèm cái giá: spec mất một AC, đổi lấy lời
  hứa 🔒 còn nguyên.
- Mục 6 của plan này nay phủ **36/36**.

⚠️ **Số `AC-40.12` coi như ĐÃ CẤP.** Nó **không được dùng lại** cho một nội dung khác; khi spec
kia tới, nó nhận lại đúng số này cùng đúng lời này. Đó là tiền lệ của **AC-40.4** — số spec 007
cấp cho *"3–5 giây phản pressing"* và spec 009 phải trả lại sau khi một bản nháp lấy mất nó.

📌 **Và một việc plan này KHÔNG làm:** nó không tự đặt số cho spec kia. Repo có 001–007, 009,
011; spec sở hữu huấn luyện viên máy **chưa có số**, và đoán một số là dựng ra một con trỏ tới
chỗ trống — đúng lỗi mà `spec.md` mục 4 đã phải ghi lại một lần.

### 10.4 ✅ **78,95 ms có phải ngân sách của chế độ liên tục không** — **người dùng chốt 2026-11-29: KHÔNG**

Con số **78,95 ms** không được viết ra ở đâu cả. Nó **suy ra** từ hiến pháp mục 3:

> *"một mùa 20 đội (380 trận) MUST mô phỏng xong trong < 30 giây"* → `30.000 / 380 = 78,947`

Nhưng đó là ngân sách của **mô phỏng mùa giải**, và mô phỏng một mùa **không cần toạ độ mét của
26 thực thể** — nó cần tỉ số. Engine v6 làm đúng việc ấy ở **9,0 ms** một trận, tức
`9,0 × 380 = 3,42 giây`, **dư 8,8 lần**.

Chế độ liên tục tồn tại để **người dùng xem một trận**. Ngân sách của *việc ấy* là một con số
khác, và nó cũng có trong hiến pháp mục 3: *"Giả lập trọn một trận ở chế độ chạy ngay: **< 3
giây**"*.

✅ **Người dùng chốt ngày 2026-11-29: ngân sách của chế độ liên tục là 3.000 ms.** Mùa giải chạy
**v6**, nên 78,95 ms **buộc v6**, không buộc chế độ liên tục.

Bảng dưới dùng **số đo thật ngày 2026-11-29**, không dùng con số dự báo của bản trước:

Mọi con số dưới đây đo **trong `vitest`** — công cụ mà bộ kiểm dùng. Đo bằng `vite-node` cho
con số khác **×1,66**, và một nền không ghi công cụ đo là một nền không so được với chính nó.

| | ngân sách | đo được | dự báo sau spec 009 | kết luận |
|---|---|---|---|---|
| **Mùa giải** 380 trận < 30 s, chạy **v6** | 78,95 ms/trận | **8,13 ms** | 8,13 *(spec 009 không chạm v6)* | ✅ dư **9,7 lần** |
| **Một trận xem được** < 3 s, chạy **liên tục** | 3.000 ms | **104,48 ms** | **≈ 117 ms** | ✅ dư **25,6 lần** |
| ~~Mùa giải chạy **chế độ liên tục**~~ | ~~78,95 ms~~ | ~~104,48~~ | ~~≈ 117~~ | ❌ ×1,48 — **nhưng không ai dùng lối này** |

📌 **Vì sao hàng thứ ba vẫn ở lại dù đã gạch:** nó ghi lại rằng con số *"×2,2 vượt"* có thật — nó
chỉ **không áp dụng**. Xoá hàng ấy là làm cho người đọc sau tưởng chưa ai từng lo.

⚠️ **Lát 5 (`T852`) VẪN đo và báo số, và PHẢI đo bằng `vitest`.** Một con số đã dư 25 lần không
miễn cho việc đo: **≈ 117 ms** là một **dự báo**. 📌 Trần thật của `T852` nay là **3.000 ms**,
nên chỉ một con số vượt **3.000** mới là câu hỏi cho người dùng — không phải vượt 78,95.

📌 **Và ghi lại cái học được đắt nhất ở đây:** hai lần trong cùng một ngày, một phép đo hiệu năng
bị báo sai — một lần vì **máy đang chạy mười agent**, một lần vì **đổi công cụ đo**. Cả hai lần
con số bị bác đều là con số **đúng**. Nên mọi nền hiệu năng của spec này ghi kèm **công cụ** và
**điều kiện máy**, và `T852` so với nền bằng **cùng cả hai**.
