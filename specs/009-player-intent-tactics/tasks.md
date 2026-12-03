# Tasks: Mỗi cầu thủ một mục đích — khối đội hình, thể lực cơ học và quyết định riêng

| | |
|---|---|
| **Spec** | `./spec.md` (Status `Planned`, **36 AC**: 17 ở US-40, 19 ở US-41) |
| **Plan** | `./plan.md` (Status `Draft`, D147–D194, R68–R89) |
| **Tiến độ** | 29/49 |
| **Nền đo** | commit `9c89a7d` · **87 file test / 1.859 phép kiểm xanh** · bộ kiểm chạy **178 giây** · một trận liên tục **110,84 ms** (ca xấu 129,44) · ca xấu tệp xuất **5.332.957 byte / 6.440 hàng mỏng** |

> Quy ước: `[P]` = có thể làm song song (khác file, không phụ thuộc nhau).
> Mỗi task phải: chạm file cụ thể + có cách kiểm chứng + đủ nhỏ để làm trong một lần.

> **Số task và số phase đi tiếp theo dãy của repo, không theo số spec.** Spec 001→T136,
> 002→T224, 003→T344, 004→T441, 005→T526, 006→T628, 007→T762, 011→T818 (T763–T811 của plan,
> cộng T812–T818 do `/implement` và các lượt xem của người dùng thêm). Nên spec 009 lấy
> **T819–T865** và **Phase 67–73** (spec 011 dừng ở Phase 66). `T860`–`T865` do `/implement` thêm ngày **2026-11-30**, sau khi người dùng chốt **D179**, **D181**, **D182**, **D183**, **D184** rồi **D185**.
>
> ⚠️ **Spec 009 đi SAU spec 011 về số nhưng TRƯỚC về số spec, và đó không phải lỗi.** Spec 008
> và 010 đã được dành **số spec** nhưng chưa dành số task; chúng lấy số còn trống lúc được
> viết. Đừng đọc thứ tự số task như thứ tự số spec.

> **49 task, 7 phase, ánh xạ 1-1 với bảy lát cắt của `plan.md` mục 9.**
>
> ❗❗ **`T847` và `T848` ĐÃ ĐƯỢC KÉO TỪ PHASE 71 (lát 4) SANG PHASE 68 (lát 1) ngày 2026-12-01 —
> người dùng chốt.** Lý do: bốn AC của `T830` (**AC-41.1, AC-41.3, AC-41.14, AC-41.15**) là mệnh
> đề về **mục đích một người đang mang**, mà cột mục đích của tệp xuất là việc của `T848`. Cạnh
> `T847 → T845` hoá ra là **thứ tự thừa**, không một phụ thuộc thật (**D187**), nên hai task đi
> lên được mà không kéo theo `T845`. `T849` thì **không** đi cùng: AC của nó gồm **AC-41.8**
> (hành động), và `hanh_dong` của khung dày cần từ vựng của `T844`/`T845` — một phụ thuộc **thật**.
> Bốn vế mục đích tách ra thành **`T866`**, task thứ 48.
>
> ⚠️ **`T857`, `T858` và `T859` KHÔNG nằm ở phase cuối, và đó là cố ý.** `T857` và `T859` ở
> **Phase 67** (lát 0) và `T858` ở **Phase 68** (ngay sau T829) — cả ba là task `/analyze` phải thêm —
> **T857**, **T858** ngày **2026-11-28** và **T859** ngày **2026-11-29** (**D171**, **D170**, **D172**), và chúng phải đi **trước** phần việc
> chúng gác. Đánh số tiếp nối rẻ hơn đánh số lại 38 task, và spec 007 cùng spec 011 (`T812`) đã
> có đúng tiền lệ này. **Đi theo tiêu đề phase, đừng đi theo số.**
>
> **Chuỗi phụ thuộc dài nhất: 31 task** —
> `T821 → T825 → T826 → T827 → T860 → T861 → T862 → T829 → T847 → T848 → T866 → T831 → T832 → T833 →
> T835 → T836 → T837 → T838 → T839 → T841 → T842 → T843 → T844 → T845 → T849 → T850 → T851 →
> T852 → T854 → T855 → T856`.
>
> 📌 **32 → 31, và nó NGẮN đi dù thêm một task** (2026-12-01): kéo `T847`/`T848` lên lát 1 gỡ
> cạnh `T845 → T847` khỏi chuỗi, và cạnh ấy nối **hai lát** với nhau. `T866` thay `T830` ở chuỗi
> vì nó là task phụ thuộc `T848`, còn `T830` nay nhánh ngang. Một cạnh thừa giữa hai lát đắt hơn
> một task. Nó dài vì **mỗi lát cắt phải xem được trước khi lát sau bắt đầu**
> (P6), và vì năm điều kiện RA chạy ở cuối mỗi lát. Đó là một lựa chọn, không phải một tai nạn:
> rút ngắn chuỗi là bỏ các chốt kiểm giữa đường.
>
> ⚠️ **27 → 30, và cả ba bước đều là SỬA MỘT LỖI, không phải thêm việc.** `T841` mất dấu `[P]`
> (**D176**); `T825` nay phụ thuộc `T821` vì **cổng chặn T821 phải là một cạnh trong đồ thị, chứ
> không chỉ một câu ở đầu file**; và `T830` nay phụ thuộc `T823` vì bản trước **không có đường
> nào** từ bảy task đo về `T822` — task **tạo ra** `doMucDich.ts` (**D177**). Nói cách khác: chuỗi cũ ngắn
> hơn vì nó **thiếu ba ràng buộc thật**, không vì nó hiệu quả hơn.
>
> **Chỉ 5 task chạy song song được:** `T820`, `T822`, `T859` (Phase 67), `T825` (Phase 68),
> `T840` (Phase 70). `T857` và `T858` **không** song song được: mỗi cái dùng chung file với task
> nó phụ thuộc (`doCoHoc.test.ts` với T820; `tranLienTuc.ts` với T829). Ít, vì spec này tập trung vào **ba file mới mà mọi thứ đi qua** —
> `mucDich.ts`, `khoiDoiHinh.ts`, `theLucCoHoc.ts`.
>
> ⚠️ **Ba cặp `[P]` đã bị gỡ sau khi kiểm bằng máy, và cặp thứ ba đổi cả chuỗi dài nhất:**
> T841–T842 cùng chạm `theLucCoHoc.ts`; T845–T846 cùng chạm `hanhDong.ts`; và **T839–T841 cùng
> chạm `theLucCoHoc.ts` VÀ `tranLienTuc.ts`** (**D176**) — nên `T841` nay phụ thuộc `T839`. Cặp
> thứ ba lọt qua hai lượt trước vì phép kiểm chỉ so các task **liền số**; nó phải so **mọi cặp
> không có quan hệ phụ thuộc**.
>
> Không số nào dùng thêm ngoài plan. Nếu `/implement` phát hiện một lỗ thì **dừng và cập nhật
> plan trước**, đúng Ghi chú thực thi ở cuối file.

> ## ⛔ T821 CHẶN mọi task dùng dòng rút 2
> Không task nào của **Phase 68–71** được bắt đầu khi `tranLienTuc.ts` còn dòng
> `const daRut = 0`.
>
> Lý do, và nó là một sự thật đo được chứ không phải một lo xa: `tranLienTuc.ts:896` gán
> `daRut` bằng một **hằng số viết tay**, nên cổng `if (daRut > RUT_MOI_MOC)` ngay dưới nó là
> **mã chết** — `0 > 64` không bao giờ đúng. Và phép kiểm ở `tranLienTuc.test.ts:224`, vốn
> được viết để *"cố ý đỏ khi chuyển động đến"*, thực ra đang khẳng định **chính hằng số ấy**:
> nó **không bao giờ đỏ được**. Nên dải 64 lần rút mỗi mốc hôm nay **không có ai canh**.
>
> Spec 009 là spec đầu tiên rút thật trên dòng 2 (**D147**). Viết một dòng rút trước khi bộ đếm
> tồn tại là viết vào một dải không ai đo — xem **D164** và **R79**.

> ## Điều kiện RA chung của mọi task
> Không task nào được tick nếu thiếu một trong năm điều này:
> 1. **`npx vitest run` xanh, và số phép kiểm KHÔNG GIẢM.** Nền của spec này là **87 file /
>    1.859**; **hết lát 0 là 89 file / 1.886** (T819 +4, T859 +1, T821 +3, T820/T857 +1,
>    T822/T823 +18). Mốc đối chiếu là con số **mới nhất đã ghi**, không phải 1.859 mãi mãi.
> 2. **Bảng vân tay 10 mã khớp TỪNG KÝ TỰ** (T819). Đây là lưới duy nhất giữ lời hứa 🔒
>    *"vị trí không quyết định kết cục"*, và nó là thứ phải chạy ở **mọi** phase, không chỉ
>    phase cuối — vì cái nó bắt là một **rò rỉ**, và rò rỉ vào sớm thì sửa rẻ (**R69**).
> 3. ✅ **Tỉ lệ `vi phạm / mẫu` của MƯỜI MỘT vế nợ cơ học KHÔNG tăng** so với nền mà **T820**
>    đã đo và ghim ngày **2026-11-29** (`NEN_10_MA` trong `doCoHoc.test.ts`) — **R78**, **D169**.
>    Nền ấy **đã có**, nên điều kiện này nay chạy được bằng một lệnh:
>    `npx vitest run src/engine/lienTuc/doCoHoc.test.ts`.
>    ⚠️ **Sáu con số `249+104 / 23+3 / 62+312 / 1 / 280+144 / 22` KHÔNG phải nền** — chúng trộn
>    hai cỡ mẫu. Phép đo của T820 **xác nhận điều đó bằng con số**: mẫu AC-38.1 trên 10 mã là
>    **1.508.250**, đúng bằng con số bảng T742 ghi ⇒ T742 là bảng **10 mã**, còn `280+144` là
>    bảng **một mã**. Và nợ đã **tốt lên** từ T742 (AC-38.1: `249+104` → `88+23`), nên sáu con
>    số ấy vừa sai cỡ mẫu vừa lạc hậu.
> 4. **Ba dây bẫy của spec 011 AC-49.6/49.7 còn xanh** — `src/ui/batBienSaBan.test.ts`. Hai AC
>    ấy người dùng đã **xem bằng mắt rồi phán đạt** ngày 2026-11-26, và lề chỉ hơn hai lần
>    (**R80**).
> 5. **`git diff --stat src/engine/tran.ts src/engine/theLuc.ts src/engine/sucManh.ts` rỗng.**
>    Ba file ấy là **đường kết cục**. Một dòng sửa ở đó là một task phải lùi (**D163**).
>    ⚠️ **Ngoại lệ DUY NHẤT của cả spec, và nó thuộc đúng một task:** `T859` thêm từ khoá
>    `export` vào `function giaTriChiSo` (`sucManh.ts:66`). Diff mong đợi, kiểm từng ký tự:
>    `git diff -U0 src/engine/sucManh.ts`, **sau khi loại hai dòng đầu tệp `--- a/…` và
>    `+++ b/…`**, cho **đúng hai** dòng `+`/`-`, và dòng `+` bằng dòng `-` cộng đúng bảy ký tự
>    `export `. 🐞 Thiếu mệnh đề loại-hai-dòng-đầu thì phép kiểm **không bao giờ xanh**: một
>    `grep -cE '^[-+]'` hồn nhiên cho **4**. Lệnh đã chạy thử cả hai phía ở `T859`. Mọi diff khác, ở `T859` hay ở task nào, vẫn là một task
>    phải lùi. Cần một ngoại lệ **thứ hai** thì **dừng và hỏi người dùng** (**D172**, **R81**).
>
> ⚠️ Bộ kiểm chạy **178 giây** và T820 cộng thêm **≈ 3,3 giây** — đừng chạy nó sau từng dòng
> sửa; chạy nó trước khi tick.

---

## Phase 67 — Lát 0: ba cái thước, không một hành vi nào đổi

> Lát này **không sửa một hành vi nào**. Nó là lát không được bỏ: một thước dựng **sau** khi sửa
> là một thước đo chính thứ mình vừa sửa.

- [x] **T819** — Bảng vân tay của **chế độ liên tục**: ghim dòng sự kiện và tỉ số của 10 mã `MA_TRAN_CO_DINH`, theo đúng khuôn `MOC_V6`.
  - File: `src/engine/lienTuc/vanTayLienTuc.test.ts` (**mới**)
  - Cách làm: với mỗi mã, `chayHetTranLienTuc` rồi băm dòng sự kiện + tỉ số thành một chuỗi ghim trong một mảng hằng, đúng khuôn `tuongThichEngine.test.ts` đã dùng cho chế độ cổ điển.
  - Xong khi: 10 vân tay ghim trong file; sửa một ký tự của một vân tay làm phép kiểm **đỏ** (ca ngược phải thử bằng tay một lần và ghi kết quả vào chú thích); `npx vitest run src/engine/lienTuc/vanTayLienTuc.test.ts` xanh.
  - ⚠️ Khuôn `MOC_V6` hôm nay **chỉ phủ chế độ cổ điển**, nên câu *"không đổi một ký tự"* hiện **không kiểm được**. Task này là điều kiện để câu ấy có nghĩa.
  - AC: — (hạ tầng cho điều kiện RA số 2 và cho 🔒 ở `spec.md` mục 1)
  - Phụ thuộc: —
  - ✅ **Xong 2026-11-29.** `src/engine/lienTuc/vanTayLienTuc.test.ts` — **4** phép kiểm xanh, `tsc --noEmit` sạch, bảng **793 dòng** ghim 10 mã (một dòng `ti-so|nhà-khách` cộng dòng sự kiện). Bảng được **sinh** bằng một script sống trong scratchpad, **ngoài** repo — `vite.config.ts` chỉ `include: ['src/**/*.test.ts']` nên script ấy không bao giờ bị `vitest` nhặt, đúng cách tránh lặp lại vụ `__tmpDo.test.ts`. Giá đo được: `it` 10 mã **1.113 ms** (`--reporter=verbose`), cả file ~1,2 giây.
  - 🐞 **Ca ngược được MÁY chạy, không chỉ thử tay:** `it` thứ ba sửa một ký tự của một vân tay rồi đòi **đúng một** dòng lệch. Một bằng chứng thử-tay-ghi-chú-thích hết hạn ngay sau lần sửa sau. (Vẫn thử tay một lần như task đòi: sửa `939`→`938` cho **đỏ**, báo `tổng 772 dòng khớp, 1 dòng lệch`.)
  - 🐞 **Và một chú thích của bản nháp nói SAI, đã sửa trước khi chép vào repo:** nó khai thiếu `timeout` thì phép kiểm *"đỏ vì hết giờ"*. Một `it` **đồng bộ** không bao giờ tự đỏ vì timeout (`coHoc.test.ts:798-805`, ghi từ T715 kèm số đo). `timeout` ở đây là **lời khai về giá**; thứ canh giá là con số ms trong chú thích cộng `--reporter=verbose`.

- [x] **T820** [P] — **Đo và ghi nền nợ cơ học bằng TỈ LỆ** — `vi phạm / mẫu` của từng vế, trên **đủ 10 mã**.
  - File: `src/engine/lienTuc/doCoHoc.test.ts`
  - Cách làm: mở rộng phép kiểm hiện có từ 2 mã lên 10 mã cho sáu AC — AC-38.1, 38.2, 38.3, 38.4, 38.6, 38.11 — tức **MƯỜI MỘT vế** của `CAC_VE` (`doCoHoc.ts:86-104`): năm AC đầu mỗi cái **hai** vế, AC-38.11 một vế. `doCoHoc` **đã** trả `soMau` theo từng vế, nên tỉ lệ tính được **không cần hạ tầng mới**.
  - 🐞 **"Sáu vế" là một phép đếm SAI của bản trước** (`/implement` 2026-11-29): sáu **AC**, mười một **vế**. Đếm theo AC là đúng cái bẫy mà `CAC_VE` đã tách vế ra để tránh. ⚠️ Và `AC-38.4(lùi)` có **`soMau = 0`** ở mã `M4T7K1XQ9B`, nên chống rỗng đặt trên **TỔNG** 10 mã, không trên từng mã.
  - Xong khi: với **từng** vế trong **11** vế, chú thích ghi **cả tử số và mẫu số** cộng tỉ lệ; phép kiểm đòi tỉ lệ **không tăng**; `it` khai `timeout` riêng; thời gian thật đo bằng `--reporter=verbose` và ghi vào chú thích.
  - 🐞 **`timeout` KHÔNG phải cái phanh ở đây** (**D160** đã sửa 2026-11-29): một `it` **đồng bộ** không bao giờ tự đỏ vì hết giờ — `coHoc.test.ts:798-805` ghi điều ấy từ T715 kèm số đo (một `it` **6.043 ms** vẫn **xanh**). Khai `timeout` như một **lời tuyên bố về giá**; thứ canh giá thật là **con số ms trong chú thích** cộng `--reporter=verbose`.
  - ⚠️ **KHÔNG dùng sáu con số `249+104 / 23+3 / 62+312 / 1 / 280+144 / 22` làm nền** (**D169**). Chúng trộn hai cỡ mẫu: năm con số từ bảng nợ **T742** của spec 007 (`specs/007/spec.md:611`), và `280+144` của AC-38.6 đo trên **MỘT** mã, từ `T816`. Bằng chứng: `soMau['AC-38.10(c)']` là **11.958** một mã so với **120.660** ở T742 ⇒ T742 đo ~10 mã; còn `280+144 = 424` đúng là **424 trong 450** vi phạm của một mã. Dùng chúng thì AC-38.1 thành **cổng chết** (đo được 8+1 một mã, ngưỡng 249 cho nợ tăng gấp ba vẫn xanh) và AC-38.6 thành **cổng đỏ sai** (10 mã ra ~2.800+1.440).
  - 📌 Repo đã **từ chối** giá 3 giây này một lần (`doCoHoc.test.ts:393`, 5 mã). Lần này trả, vì `spec.md` mục 8 ghim nó thành **điều kiện ra** (**R78**).
  - AC: — (hạ tầng cho điều kiện RA số 3)
  - Phụ thuộc: —
  - ✅ **Xong 2026-11-29.** `doCoHoc.test.ts` **52 → 53** `it`; bộ kiểm **88 file / 1.868** phép kiểm xanh; `tsc` sạch. Giá đo thật bằng `--reporter=verbose`, **trong `vitest`**: `it` 10 mã **3.061 ms**, cả file **5,02 giây** (trước: 367 ms). Trong 10 mã ấy `dungTepXuat` chiếm gần hết — `doCoHoc` riêng nó chỉ **≈ 0,8 giây**.
  - 📊 **NỀN THẬT, 11 vế, trên 10 mã — cả tử và mẫu:**
    | vế | tử / mẫu | tỉ lệ |
    |---|---|---|
    | AC-38.1(i) | 88 / 1.508.250 | 5,834576e-5 |
    | AC-38.1(ii) | 23 / 1.508.250 | 1,524946e-5 |
    | AC-38.2(tăng) | 8 / 1.508.000 | 5,305040e-6 |
    | AC-38.2(giảm) | 1 / 1.508.000 | 6,631300e-7 |
    | AC-38.3(i) | 10 / 177.231 | 5,642354e-5 |
    | AC-38.3(ii) | 190 / 177.231 | 1,072047e-3 |
    | AC-38.4(lùi) | 0 / 268 | 0 |
    | AC-38.4(ngang) | 0 / 22.713 | 0 |
    | AC-38.6(dải) | 2.652 / 9.280 | 2,857759e-1 |
    | AC-38.6(thời gian bay) | 1.478 / 1.879 | 7,865886e-1 |
    | AC-38.11 | 25 / 265.335 | 9,422051e-5 |
  - 🐞 **Phép đo xác nhận D169 bằng con số, không bằng suy luận:** mẫu AC-38.1 trên 10 mã là **1.508.250**, **đúng bằng** con số mà bảng nợ T742 của spec 007 ghi — nên T742 thật sự là một bảng **10 mã**, và `280+144` của AC-38.6 thật sự là một bảng **một mã**. Và nợ đã **tốt lên** từ T742: AC-38.1 từ `249+104` xuống `88+23`; AC-38.4 từ `1` xuống `0+0`. Sáu con số cũ vừa sai cỡ mẫu vừa lạc hậu.
  - 🐞 **Ba chỗ của bản thiết kế bị sửa trước khi dán**, cả ba do lượt thẩm đối kháng bắt: (1) nó khai *"`AC-38.5` chưa có mẫu"* — đúng cho **mã[0]**, sai cho 10 mã, nơi `AC-38.5(khống chế)` có **13** mẫu; (2) **năm trong năm** số dòng nó dẫn vào `doCoHoc.ts` đều sai (414/437/456/499/541 → **413/439/455/503/546**); (3) `lenhKiem` của nó dùng regex `[^)]*` **không khớp nổi tên vế có dấu ngoặc** như `AC-38.1(i)` — tức một cổng đo hẹp hơn nhiều mệnh đề nó khai. Cổng đúng ở dưới.
  - ⚠️ **`AC-38.4(lùi)` có `soMau = 0` ở mã `M4T7K1XQ9B`**, nên chống rỗng chỉ đặt trên **tổng** 10 mã; tử và mẫu cộng dồn rồi mới chia, không lấy trung bình của 10 tỉ lệ.

- [x] **T857** — ❗ Ghim lại **mọi con số tuyệt đối** của `doCoHoc.test.ts`, và phân loại chúng.
  - File: `src/engine/lienTuc/doCoHoc.test.ts`
  - Cách làm: liệt **toàn bộ** `toBe` ghim số đo trên một trận thật (`:129`, `:130`, `:248`, `:335`, `:374`-`:377`…), rồi chia hai loại: vế là **ngưỡng nợ** → `toBeLessThanOrEqual` trên **tỉ lệ** của T820; vế là **số mẫu** → ghim lại con số mới **kèm lý do vì sao nó đổi**.
  - Xong khi: không `toBe` nào còn ghim một **số đếm vi phạm** tuyệt đối; mỗi con số mẫu được ghim lại có một dòng lý do; `npx vitest run src/engine/lienTuc/doCoHoc.test.ts` xanh.
  - ⚠️ **Vì sao nó là một task riêng và đi TRƯỚC mọi lát sửa hành vi (D171):** **D165** đổi hai bảng tỉ lệ, **D152** đổi đích của 22 người, `T838` hạ trần tốc độ — cả ba dời vị trí **từng mốc**, nên các `toBe` ấy đỏ. Rải việc ghim lại ra bảy lát thì **không lát nào** biết con số cuối là gì, và người đọc sau không phân biệt được *"ghim lại vì mô hình đổi"* với *"ghim lại vì nợ xấu đi"*.
  - AC: — (hạ tầng cho điều kiện RA số 3)
  - Phụ thuộc: T820
  - ✅ **Xong 2026-11-29.** `grep -c '\.toBe('` **48 → 41**. **Cổng ra, đo bằng lệnh đúng:**
    ```
    grep -nE '(DEM\.get|viPham\.length)' src/engine/lienTuc/doCoHoc.test.ts | grep -E '\.toBe\([0-9]'
    ```
    cho **13 → 2** dòng, và **đúng** hai dòng ấy là danh sách trắng. ❗ **Lệnh mà bản thiết kế đề xuất KHÔNG dùng được:** regex `expect\(DEM\.get\([^)]*\)…` có `[^)]*` nên nó **không khớp** một tên vế nào có dấu ngoặc — tức gần hết (`AC-38.1(i)`, `AC-38.6(dải)`…). Nó in **1** dòng và trông như đã xong. Một cổng đo hẹp hơn mệnh đề nó khai là một cổng nói dối, nên nó bị thay.
  - 📌 **NGOẠI LỆ CÓ TÊN, không phải một chỗ trượt:** hai dòng `toBe(0)` được **giữ** — `:323` (vòng lặp **BỐN** vế: `AC-38.4(lùi)`, `AC-38.9`, `AC-38.10(c)`, `AC-38.10(d)`) và `:335` (`AC-38.10(c)`). Lý lẽ: `toBe(0)` và *"tỉ lệ ≤ 0"* là **cùng một mệnh đề**, và một số đếm **bằng không** không có vấn đề cỡ mẫu nào — không là không ở mọi mẫu số. Điều **D169** cấm là **trộn** hai cỡ mẫu trong một phép so, và `toBe(0)` không trộn gì. Ngoại lệ được khai ở `doCoHoc.test.ts:287` kèm lý lẽ, không để lặng lẽ trượt qua.
  - 🐞 **Và quyết định của tôi về ngoại lệ ấy đã bị bác một phần — tôi nói "ba vế", thật ra là BỐN.** `:323` nằm trong một vòng lặp bốn vế, và `AC-38.4(lùi)` là **một trong 11 vế nợ** — nó là vế duy nhất có số đếm ghim ở khối *"ĐẠT"* chứ không ở khối *"MÓN NỢ"*. Một danh sách trắng ba tên sẽ làm cổng đỏ.
  - 📌 **HAI bảng nền, và D169 không cấm điều đó:** `NEN_10_MA` cho cổng ra của spec 009, `NEN_MOT_MA` cho khối *"MÓN NỢ"* vốn kể mạch chuyện T813→T816 **trên mã[0]**. D169 cấm **trộn** hai cỡ mẫu trong **một** phép so, không cấm hai phép so. Tổng 450 của mã[0] thành một **trần** (`toBeLessThanOrEqual`) chứ không mất hẳn — nó là phép kiểm duy nhất canh **tổng**, và một vế mới mở mắt (như AC-38.6 ở T816, 424 vi phạm trong một hôm) sẽ không chạm một cổng vế nào.
  - 🐞 **Một con số trong chú thích cũ đã hết hạn và nay được sửa:** `:355` viết *"Một mốc trên 27.012 mẫu"* cho AC-38.11; đo lại là **0 mốc trên 25.787 mẫu**. Và tên `it` ở `:350` nói *"AC-38.11 còn đúng MỘT mốc"* — cũng sai, và nó là chỗ `--reporter=verbose` **in ra**, tức chỗ người đọc nhiều nhất. Đã sửa cả hai.
  - ✅ **Ca ngược đã thử tay:** hạ nền `AC-38.3(ii)` từ 190 xuống 189 ⇒ **ĐỎ**, thông báo nêu cả hai tỉ lệ: *"tỉ lệ nợ TĂNG — đo 190/177231, nền 189/177231"*. Đã hoàn nguyên.

- [x] **T821** — ❗ **TASK CHẶN** — thay `const daRut = 0` bằng một bộ đếm lần rút **thật**, rồi đo và báo số.
  - File: `src/engine/lienTuc/tranLienTuc.ts`, `src/engine/lienTuc/tranLienTuc.test.ts`
  - Cách làm: bọc `Rng` của dòng cơ học bằng một bộ đếm; `rutMoiMoc` nhận số **đo được**, không nhận hằng số. Sửa `tranLienTuc.test.ts:224` từ `toBe(0)` sang một trần đo được.
  - Xong khi: `grep -c 'const daRut = 0' src/engine/lienTuc/tranLienTuc.ts` = **0**; phép kiểm báo số lần rút **lớn nhất một mốc** trên 10 mã và so với `RUT_MOI_MOC = 64`; con số ấy ghi vào chú thích.
  - ⚠️ Nếu con số đo được **vượt 64**: nới `RUT_MOI_MOC` lên **256** (`11.508 × 256 ≪ 2^30`) **trước** khi một mốc nào được ghi, và ghi rõ rằng việc nới đổi `hatGiongMoc` của mọi mốc `k > 0` — nhưng **chỉ trên dòng 2**, nên nó đổi **vị trí** chứ không đổi **tỉ số**.
  - AC: — (hạ tầng cho **D147**, **D164**, **R79**)
  - Phụ thuộc: —
  - ✅ **Xong 2026-11-29 — CỔNG CHẶN ĐÃ MỞ.** `grep -c 'const daRut = 0' src/engine/lienTuc/tranLienTuc.ts` = **0**. `tsc` sạch; bộ kiểm **88 file / 1.867** phép kiểm xanh (1.864 − 1 `it` cũ + 4 `it` mới). Cơ chế: `taoRngMoc(maTran, chiSoMoc)` bọc `taoRngTuHatGiong(hatGiongMoc(...))` và đếm mỗi `next()`; `thucTheTaiMoc` tạo **một nguồn mỗi mốc** rồi chốt `soLanRut()` ở **lối ra duy nhất**, cộng một phép kiểm cấu trúc `demRutTheoMoc.length === lo.soMocDaGhi`.
  - 📊 **ĐO ĐƯỢC trên 10 mã, 60.340 mốc: đỉnh rút một mốc = 0**, trần `RUT_MOI_MOC = 64`. Mốc mỗi mã: 5.980 / 6.140 / 6.080 / 5.960 / 6.080 / 6.020 / 5.980 / 5.900 / 6.040 / 6.160. **Không phải nới `RUT_MOI_MOC`.**
  - 📌 **Con số 0 là NỀN, không phải thất bại.** `hatGiongMoc` và `hatGiongDong(ma, 2)` là **hai cửa duy nhất** vào dòng rút 2, và trước spec 009 **không một dòng mã sản phẩm nào** gọi chúng (`tranLienTuc.ts` chỉ gọi `hatGiongDong(ma, 1)`). Cái đổi là: con số ấy nay **đi qua một bộ đếm thật**, nên cổng dải **cắn được** ngay khi lát 1 rút lần đầu.
  - 🐞 **Phép kiểm cũ `toBe(0)` tự gọi mình là "cái bẫy CỐ Ý" mà không bao giờ bẫy được gì** — nó khẳng định chính hằng số viết tay. Thay bằng **bốn** mệnh đề: trần đo được · ⚠️ CHỐNG RỖNG (10 mã, > 50.000 mốc) · **ca ngược** (cổng cắn: rút 65 lần thì nó đúng — mệnh đề mà bản cũ *không thể* có) · **bộ đếm không đổi một giá trị rút nào** (so **từng số** của 40 lần rút trên 5 mốc với một `Rng` trần).
  - 🐞 **Và một bẫy của chính bản thiết kế, bắt được trước khi dán:** hai khối chú thích đề xuất **trích nguyên văn** chuỗi mà cổng `grep` của task này đang đếm, nên sau khi dán thì `grep` in **2** thay vì 0 — tức cổng chặn **không mở**. Đã viết lại hai khối ấy để nói cùng một điều mà không trích chuỗi.

- [x] **T822** [P] — Khung bộ đo `doMucDich.ts`, theo khuôn `doCoHoc.ts` nhưng **tách khỏi nó**.
  - File: `src/engine/lienTuc/doMucDich.ts` (**mới**), `src/engine/lienTuc/doMucDich.test.ts` (**mới**)
  - Cách làm: dùng lại ba khuôn của `doCoHoc.ts`: `CAC_VE` / `VE_CHUA_CO_MAU` (một vế 0 mẫu **phải** được khai kèm lý do), khuôn mệnh đề mức-trận của AC-38.9 (`o = 'TRAN'`, `giay = 0`), và `bangCot` tra cột **bằng tên** từ hàng tiêu đề.
  - Xong khi: `doMucDich(tep)` trả `{ viPham, soMau }`; có **ít nhất một** vế chạy được và một ca ngược; mỗi vế có `it` **⚠️ CHỐNG RỖNG** riêng (quy ước 37 lần trong 15 file).
  - 📌 Tách khỏi `doCoHoc.ts` vì file ấy **749 dòng**, xuất **đúng một** hàm đo và **không có registry vế** — nhồi 20 vế mới vào đó là làm cả hai bộ đo không đọc được (**D159**).
  - AC: — (hạ tầng cho 36 AC)
  - Phụ thuộc: —
  - ✅ **Xong 2026-11-29.** `doMucDich.ts` + `doMucDich.test.ts` mới, **18** `it` xanh, `tsc` sạch. Năm vế `CAC_VE_MUC_DICH`, `VE_CHUA_CO_MAU_MUC_DICH` **rỗng** (cả năm đều có mẫu), khuôn mệnh đề mức-trận của AC-38.9 (`o = 'TRAN'`, `giay = 0`) được một `it` canh. Giá: `it` bảng nền **2.130 ms**, cả file **3,62 giây**.
  - 📌 **`bangCot` được CHÉP, và `doCoHoc.ts` không bị sửa một ký tự** — `grep -c 'export function bangCot' src/engine/lienTuc/doCoHoc.ts` = **0**, mà T822 không có `doCoHoc.ts` trong danh sách file. Bản chép đòi **ít cột hơn** bản gốc (`['x','y','nguoi_giu']` thay vì `['x','y','z','nguoi_giu']`) vì bộ đo mục đích **không đọc** `z` và `huong_nguoi` — đòi một cột mình không dùng là dựng một phép kiểm đỏ vì lý do sai. Khác biệt ấy được **khai trong chú thích** và có một `it` canh.
  - 🐞 **Hai `it` mang nhãn ⚠️ CHỐNG RỖNG của bản thiết kế KHÔNG chống rỗng gì, và lượt thẩm chứng điều đó bằng cách chạy.** `soMau['AC-40.3']` và `soMau['AC-40.5']` đếm **mệnh đề** (một mỗi đội), không đếm mốc — nên trên một tệp **hai mốc**, nơi Pearson vô định, chúng vẫn báo **2** và `it` vẫn xanh (`r-nha = NaN`). Đã sửa: mẫu **nền** thật ghi ra `soDo['AC-40.3:soMoc-<đội>']` và `soDo['AC-40.5:soMocCoBong/KhongBong-<đội>']`, rồi **ghim bằng con số** trong test (5.980 / 5.980 và 3.191 / 2.787 / 2.787 / 3.191). Bốn `toBeGreaterThan(0)` trên bốn giá trị **trung bình** đã bị thay — chúng dương trên mọi tệp có một mốc mỗi nhánh, nên chúng không nói gì về cỡ mẫu.
  - 🐞 **Và một dải "đo được" trong chú thích SAI ở cả hai đầu:** bản thiết kế ghi `nguoi_giu ≥ 0` ở **1.764–1.916** mốc; đo lại trên đúng 10 mã ấy là **1.691–1.966**. Hai con số nó ghi **có** trong danh sách, nhưng là mã thứ 2 và thứ 3, không phải biên. Kết luận ≈30% không đổi, nhưng một dải không đo được bằng chính lệnh đã khai là một dải người đọc sau sẽ tin.

- [x] **T859** [P] — ❗ Xuất `giaTriChiSo` — **một dòng**, và nó là ngoại lệ duy nhất của cổng RA số 5.
  - File: `src/engine/sucManh.ts`, `src/engine/sucManh.test.ts`
  - Cách làm: thêm từ khoá `export` vào `function giaTriChiSo` (`sucManh.ts:66`). **Không** đổi thân hàm, **không** đổi chữ ký, **không** chạm dòng nào khác của file sản phẩm. Rồi thêm vào `sucManh.test.ts` **một** phép kiểm cho đúng thứ vừa đổi: gọi `giaTriChiSo` **từ ngoài module** và khẳng định ba vế — chỉ số sân đọc đúng, chỉ số thủ môn đọc đúng (nhánh `CHI_SO_THU_MON`), và hồ sơ khuyết trả `CHI_SO_MIN`.
  - Xong khi: `git diff -U0 src/engine/sucManh.ts` cho **đúng hai** dòng `+`/`-`, và dòng `+` bằng dòng `-` cộng **đúng bảy ký tự** `export `; `npx vitest run src/engine/sucManh.test.ts` xanh và **số phép kiểm tăng đúng 1**; bảng vân tay 10 mã (T819) khớp từng ký tự.
  - 📌 **Phép kiểm ấy không phải hình thức: nó là phép kiểm duy nhất có thể đỏ nếu việc này làm sai.** Thứ duy nhất đổi là **tầm nhìn**, nên thứ duy nhất đo được là *"gọi được từ ngoài"* — và nó cũng ghim luôn **đường lui `CHI_SO_MIN`** mà **D172** chọn, nên quy ước lui không còn là một câu trong plan.
  - ⚠️ **Vì sao nó là một task riêng chứ không nằm trong T840 (D172):** nó **nới một cổng do chính plan này viết**, và việc ấy phải thấy được ở **một** commit riêng, ở **lát 0** — nơi không có hành vi nào đang đổi để trộn lẫn vào. Lý lẽ để nới là lý lẽ của **D163**: cổng ấy gác **đường kết cục**, và `export` **không đổi một phép tính nào** — nó mở một phép **đọc một chiều**. Lý lẽ để không nới cũng thật, và nó là **R81**: một cổng có ngoại lệ là một cổng dễ có ngoại lệ thứ hai. Nên ngoại lệ ghi **diff mong đợi từng ký tự**, không ghi một nguyên tắc.
  - 📌 Phương án *"viết lại phép đọc chỉ số trong `mucDich.ts`"* bị loại: nó nhân bản **tập chỉ số thủ môn** (`CHI_SO_THU_MON`) và **đường lui**, mà repo đã có **hai** quy ước lui khác nhau (`sucManh.ts` lui về `CHI_SO_MIN`; `coHoc.ts` lui về giữa dải — `tocDoToiDa(undefined) === tocDoToiDa(10)`), nên bản thứ ba là một chỗ nữa để chọn sai.
  - AC: — (hạ tầng cho AC-40.17 và AC-41.22)
  - Phụ thuộc: —
  - ✅ **Xong 2026-11-29.** `tsc --noEmit` sạch; `sucManh.test.ts` **16 → 17** phép kiểm; cổng RA số 5 kiểm được: sau khi loại hai dòng đầu tệp `---`/`+++`, diff đúng **hai** dòng và dòng `+` bằng dòng `-` cộng đúng bảy ký tự `export `. 🐞 **Câu chữ của cổng thiếu một mệnh đề:** `git diff -U0` in **bốn** dòng mở đầu bằng `+`/`-` vì có thêm `--- a/…` và `+++ b/…`, nên phép kiểm phải loại hai dòng ấy trước khi đếm — đã sửa cách diễn đạt ở điều kiện RA số 5, D172 và R81.

- [x] **T823** — Đo **bốn con số nền của US-40** mà `spec.md` không có, cộng nền AC-41.6 sau khi `D168` chốt mẫu số.
  - File: `src/engine/lienTuc/doMucDich.test.ts`, `specs/009-player-intent-tactics/plan.md`
  - Cách làm: đo AC-40.1, 40.2, 40.3, 40.5 và AC-41.6 trên 10 mã **hiện tại**, rồi ghi năm con số vào `plan.md` mục 9 — đúng như spec đã làm cho AC-41.3/41.4/41.6/41.7.
  - Xong khi: bảng dự báo ở `plan.md` mục 9 có thêm một cột **"đo được"**; nếu AC-40.2 và AC-40.3 **đạt sẵn** thì mục 6 ghi đúng điều đó và phép kiểm của chúng ở lại làm **dây bẫy chống hồi quy**.
  - ⚠️ **Hai AC đạt sẵn thì phải nói ra, không được nhận công.** Và **D165** thay chính cái hằng số đang làm AC-40.2 đạt, nên nó rất có thể làm AC ấy đỏ ở Phase 69.
  - AC: AC-40.1, AC-40.2, AC-40.3, AC-40.5, AC-41.6 *(đo nền, chưa đạt)*
  - Phụ thuộc: T822
  - ✅ **Xong 2026-11-29.** `plan.md` mục 9 có thêm cột **"đo được"**; mục 4 khối *"Ngưỡng đứng yên"* viết lại theo **D173**; mục 6 ghi AC-40.3 **đạt sẵn** và AC-40.2 **KHÔNG** đạt sẵn.
  - 📊 **NĂM CON SỐ NỀN, đo trong `vitest` trên 10 mã:**

    | AC | dự báo của plan | **đo được** | kết luận |
    |---|---|---|---|
    | AC-40.1 dải dọc 30–40 m | ❌ ≈ 57,75 m | ❌ **44,80 m**, trong dải ở **4/17.284** mốc = 0,023% | dự báo **thừa 12,95 m** |
    | AC-40.2 dải ngang 35–45 m | ✅ ≈ 38,08 m *(đạt sẵn)* | ❌ **29,33 m**, trong dải ở **0/17.284** mốc | **DỰ BÁO BỊ BÁC** |
    | AC-40.3 tương quan ≥ 0,6 | ✅ ≈ 1 | ✅ **0,9310** (0,9163–0,9481, 20 giá trị) | **AC duy nhất đạt sẵn** |
    | AC-40.5 chênh ≥ 5 m | ❌ 0 m | ❌ **−0,0901 m**, **19/20** giá trị **ÂM** | đúng hạng, **sai dấu** |
    | AC-41.6 tỉ lệ đứng im | ⏳ 28,2% hay 66,08% | ❌ **72,3130%** (924.522/1.278.500 lượt) | **cả hai số cũ đều sai** |

  - 🐞 **Lỗi của chính `plan.md`, phép đo tìm ra:** hai dự báo ❌57,75 và ✅38,08 **bỏ quên cùng một thừa số** — hệ số bám bóng mà `viTriMet.ts:71-76` viết sẵn (`đích_i = (1−p)·chỗ_i + p·bóng` co dải lại). Tỉ số đo/dự báo là **0,776** và **0,770** — gần như nhau, nên đó là lỗi của **phương pháp dự báo**, không phải hai lần rủi. Bài học: một dự báo bằng số học phải đi qua **mọi** phép biến đổi giữa hằng số và đại lượng đo được, không chỉ phép dễ thấy nhất.
  - ❗ **MỘT AC đạt sẵn, không phải hai** — và điều ấy đổi việc của `T835`: AC-40.2 là một AC phải **chuyển từ ❌ sang ✅**, không phải một AC để canh hồi quy. Chỉ AC-40.3 là dây bẫy.
  - 📌 **Mẫu số của AC-40.1/40.2 là một QUYẾT ĐỊNH, không phải một phép đếm**, và cả hai con số đều được khẳng định trong test: đọc *"đội không có bóng"* theo **cái chạm** (`nguoi_giu` của mốc) cho **34 mốc trên cả 10 mã** và **một mã cho 0**; đọc theo **pha** (lấp tiến đội của lần chạm gần nhất) cho **17.284**. Một AC đo trên 34 mốc là một AC xanh đỏ vì ngẫu nhiên.
  - ⚠️ **Cái giá của phép SUY tốc độ cho AC-41.6, đã đo chứ không nới:** khối mỏng **không có cột tốc độ**, nên tốc độ suy từ hai mốc và mang `LE_TOC = 0,04` m/s — **13,3%** của ngưỡng 0,3. Bộ đo **không** nới ngưỡng thêm lề; nó **đếm riêng** số lượt rơi vào dải mờ: **11.162/1.278.500 = 0,87%**, nhỏ hơn khoảng cách từ 72,31% tới 10% **tám mươi lần**.
  - 📌 **Và một chi tiết làm mẫu số dịch, ghi lại vì nó sẽ còn quay lại:** `khoi_dau.o` là ảnh chụp lúc **hết trận**, nên một thẻ đỏ làm ô ấy rỗng ở **mọi** mốc kể cả lúc anh ta còn đá. 4/10 mã chỉ có **20–21** ô người, không 22.
  - 🐞 **Neo dán của bản thiết kế lệch MỘT dòng** (771 thay vì 772), và dán theo nó sẽ **xoá** dòng dẫn nhập bảng — tức xoá dẫn chứng **D165** duy nhất của mục ấy. Đã dán theo **neo văn bản**, không theo số dòng.

---

## Phase 68 — Lát 1: mục đích, và 22 người đi bốn hướng khác nhau

> Lát **đổi nhiều nhất**, và trả **năm AC nặng nhất**. Hết lát này người dùng mở trận là thấy
> ngay — hoặc thấy ngay là chưa được, nên **T831 cho người dùng xem** chứ không đợi Phase 73.

- [x] **T824** — `mucDich.ts`: hai danh mục đóng thành hai union, cộng `maMucDich`.
  - File: `src/engine/lienTuc/mucDich.ts` (**mới**), `src/engine/lienTuc/mucDich.test.ts` (**mới**)
  - Cách làm: `MucDich` = `'giu-vi-tri' | 'chay-cho-sau-lung' | 'kem-nguoi' | 'lui-ve-giu-khoi' | 'giu-khung' | 'bo-tro-hang-thu'`; `maMucDich: Record<MucDich, number>` nên **thiếu một mục là lỗi biên dịch**.
  - Xong khi: `npx tsc --noEmit` xanh; phép kiểm khẳng định sáu mã **đôi một khác nhau**, nằm trong `0..5`, và `maMucDich['giu-vi-tri']` **đúng bằng 0**; xoá một dòng của `maMucDich` làm `tsc` **đỏ** (thử bằng tay một lần, ghi vào chú thích).
  - 📌 **`giu-vi-tri` = 0 là một ràng buộc, không phải một thứ tự tuỳ ý** (**D175**): `oMucDich` là `Int8Array` nên ô chưa ghi đọc ra **0**, và nhánh `dienPha.ts` không có `thucTheCuaMoc` cũng ghi 0. Mã 0 vì thế phải là mục đích **có nghĩa khi chưa ai quyết định gì** — và đó đúng là *"giữ vị trí"*.
  - AC: AC-41.1 *(một phần — danh mục)*
  - Phụ thuộc: —
  - ✅ **Xong 2026-11-30 (cùng T826, T827 — một module, một lượt).** `mucDich.ts` + `mucDich.test.ts` mới, **41** `it` xanh, `tsc` sạch. Bộ kiểm **89/1.896 → 90/1.937**.
  - 📌 **Ba cái thước KHÔNG THỂ đổi, và đó là một mệnh đề cấu trúc chứ không phải một phép đo may mắn:** `grep -rn "from './mucDich'" src --include=*.ts` (trừ file kiểm) trả **rỗng** — module này là một **lá**, nó nhập chứ không ai nhập nó. `T829` mới cắm nó vào vòng mốc. Bảng vân tay, 11 tỉ lệ nợ và năm nền `doMucDich` đều y nguyên.
  - 🐞 **Một phép kiểm của bản thiết kế là TRÙNG NGÔN, không bao giờ đỏ được, và đã bị gỡ:** nó so `Object.keys(maMucDich).length` với `CAC_MUC_DICH.length`, mà `CAC_MUC_DICH` **chính là** `Object.keys(maMucDich)`. Lượt thẩm chứng bằng cách xoá dòng `'kem-nguoi': 2` — bốn phép kiểm khác đỏ, phép kiểm ấy **vẫn xanh**. Thay bằng một `it` ghim **sáu** giá trị, sáu mã đôi một khác nhau trong `0..5`, và `maMucDich['giu-vi-tri'] === 0` (**D175**). Cái mà phép kiểm cũ định canh thì `Record<MucDich, number>` đã canh ở tầng **kiểu**: thiếu một mục là lỗi **biên dịch**.

- [x] **T825** [P] — `hangThuCuoiNgoaiThuMon` dùng chung, thay **hai bản chép tay** đang có.
  - File: `src/engine/lienTuc/coHoc.ts`, `src/engine/lienTuc/coHoc.test.ts`, `src/engine/lienTuc/tranLienTuc.ts`, `src/engine/lienTuc/doCoHoc.ts`
  - Cách làm: xuất một hàm thuần; `tranLienTuc.ts:455` (`hangThuCuoiCua`, `function` nội bộ **không xuất**) và `doCoHoc.ts:627-640` (viết **thẳng trong thân vòng lặp**) cùng gọi nó.
  - Xong khi: `grep -c 'function hangThuCuoiCua' src/engine/lienTuc/tranLienTuc.ts` = **0**; ba nơi gọi **một** hàm; có ca ngược cho đội dưới 2 người ngoài thủ môn; `doCoHoc.test.ts` vẫn cho **đúng** sáu con số nợ của T820.
  - 📌 AC-41.7 là **con số đầu bài của cả spec** (99,6%), nên định nghĩa *"người cuối ngoài thủ môn"* phải sống ở **một** chỗ. Hai bản chép tay là hai chỗ để trôi khỏi nhau — và khi trôi thì AC-41.7 **báo đạt ở bộ đo mà sai trên sân**.
  - 🐞 **Vì sao phụ thuộc T821:** task này ở **Phase 68** và chạm `tranLienTuc.ts`, nên nó rơi đúng vào **cổng chặn T821** ghi ở đầu file — *"không task nào của Phase 68–71 được bắt đầu khi `tranLienTuc.ts` còn `const daRut = 0`"*. Bản trước khai `Phụ thuộc: —`, tức cổng ấy **chỉ là một câu**, không phải một cạnh trong đồ thị. Lỗi này do phép kiểm `[P]` mới tìm ra.
  - AC: AC-41.7 *(một phần — định nghĩa)*
  - Phụ thuộc: T821
  - ✅ **Xong 2026-11-30.** `grep -c 'function hangThuCuoiCua' src/engine/lienTuc/tranLienTuc.ts` = **0**. Bộ kiểm **89 file / 1.896** phép kiểm xanh (1.886 + 10), `tsc` sạch. **Ba cái thước đều khớp:** bảng vân tay 10 mã **từng ký tự**, 11 tỉ lệ nợ **không đổi một con số nào**, năm nền `doMucDich` y nguyên — nên task này **không đổi một hành vi nào**.
  - 🐞 **Điều kiện ra của task này nói chưa đủ chính xác, và chỗ ấy quan trọng.** Nó viết *"ca ngược cho đội **dưới 2 người** ngoài thủ môn"* như **một** ca; thật ra là **HAI** ca. Cả hai bản chép tay đều có tầng `?? x[0]`, nên với **một** người cả hai trả chính người ấy; chúng chỉ rẽ đường ở danh sách **RỖNG** — `tranLienTuc.ts` lui về `TAM_X`, `doCoHoc.ts` **bỏ qua lượt đo**. Lẫn hai ca ấy vào nhau là đổi hành vi của **cả hai** nơi gọi. Cả hai ca nay có `it` riêng.
  - 📌 **Chữ ký lệch với `plan.md` mục 5, có chủ ý:** plan khai `Output: number` lui về *"vạch vôi của họ"*; thực hiện là `number | undefined`. Hàm trả **đại lượng**, mỗi nơi gọi giữ **đường lui của mình** — một chữ ký trả `number` kèm đường lui dựng sẵn ép cả hai dùng một đường lui, và một trong hai mất đúng hành vi cũ.
  - 🐞 **Nhưng lý lẽ của bản thiết kế cho chữ ký ấy thì SAI, và lượt thẩm bác bằng cách thử.** Nó khai gộp hai đường lui *"làm bẩn con số 11.958 mà `doCoHoc.test.ts` ghim"*. Không đúng **hôm nay**: đếm bằng máy trên 10 mã, **241.360/241.360** lượt gọi có đủ 11 ô và **0** lượt rỗng, nên nhánh ấy chưa bao giờ được chạm — lượt thẩm gỡ hẳn nhánh lui của bộ đo và `tsc` sạch, bộ kiểm xanh, 11.958 y nguyên. Nên lý lẽ là **rủi ro tương lai**, không phải thiệt hại hiện tại, và chú thích đã được sửa để nói đúng mức ấy.
  - ❗ **Hai cổng được thêm vì lượt thẩm chứng rằng chúng thiếu — và cả hai đã được thử phá:**
    1. **Bản chép tay thứ ba dưới một cái tên khác.** Hai `it` đầu chỉ cấm hai *cái tên*; lượt thẩm cắm `hangThuSauNhiCuaToi` y hệt và cả hai vẫn xanh. Cổng mới cấm **hình dạng**: `[1] ??` phải đếm **1** ở `coHoc.ts` và **0** ở hai file kia (trước T825 nó là **2/2**). Thử phá: ĐỎ.
    2. **Hai đường lui không ai canh.** Cả chữ ký `number | undefined` tồn tại để mỗi nơi gọi giữ đường lui của mình, mà không phép kiểm nào đỏ khi ai sửa một trong hai — lượt thẩm gỡ dòng guard của bộ đo và **114 phép kiểm vẫn xanh**. Cổng mới canh trên **MÃ** (vì nhánh ấy không có mẫu để canh bằng hành vi): engine phải còn `?? TAM_X` ở **cả hai** vế, bộ đo phải còn `hangThu === undefined`. Thử phá: ĐỎ.
  - 🐞 **Và một con số mong đợi của chính tôi bị đoán, đỏ ngay lượt chạy đầu:** cổng *"engine giữ đường lui"* ban đầu đếm chuỗi `?? TAM_X` trần và đòi **2**; `tranLienTuc.ts` đã có một `?? TAM_X` **không liên quan** từ trước (`oBongVao?.x ?? TAM_X`) nên nó là **3**. Đã đổi sang neo `'nha') ?? TAM_X` và `'khach') ?? TAM_X`, mỗi cái **1**.

- [x] **T826** — `dichTheoMucDich` cho bốn mục đích sân, cộng `kepSauHangThu`.
  - File: `src/engine/lienTuc/mucDich.ts`, `src/engine/lienTuc/mucDich.test.ts`
  - Cách làm: mỗi mục đích cho **một đích khác hướng**; `chay-cho-sau-lung` bị `kepSauHangThu` kẹp về phía sân mình so với người cuối ngoài thủ môn của đối phương — đây là chỗ **nhận thức chéo hai đội** vào engine lần đầu.
  - Xong khi: phép kiểm cho **bốn** mục đích ở cùng bối cảnh ra **bốn** đích khác nhau; `chay-cho-sau-lung` **không bao giờ** cho toạ độ dọc vượt `hangThuCuoiNgoaiThuMon`; mọi đích nằm `trongSan`.
  - AC: AC-41.4, AC-41.6, AC-41.7
  - Phụ thuộc: T824, T825
  - ✅ **Xong 2026-11-30.** Bốn mục đích sân cho bốn đích; `kepSauHangThu` kẹp về phía sân mình so với `hangThuCuoiNgoaiThuMon` của đối phương — **lần đầu nhận thức chéo hai đội vào engine**. Mọi đích qua `trongSan`.
  - ❗ **Để trả AC-41.7 phải kẹp việt vị cho `giu-vi-tri` và `lui-ve-giu-khoi`, không chỉ `chay-cho-sau-lung` như task viết.** Bằng chứng buộc phải thế: chỉ kẹp `chay-cho-sau-lung` thì người cao nhất của bên tấn công vẫn vượt **5,25 / 7,13 / 13,38 m** ở ba trong bốn bối cảnh thử — vì người cao nhất **không** phải người chạy chỗ. Bản thiết kế gọi đây là *"vỡ lời hứa mã 0 = chuyển động hôm nay"*; **lời hứa ấy chưa bao giờ là một AC** — **D175** chỉ đòi mã 0 **có nghĩa** khi chưa ai quyết định gì, và *"giữ vị trí"* vẫn có nghĩa. AC-41.7 là AC có số và đã chốt, nên nó thắng. Có một `it` ca ngược ghim đúng 5,25 m ấy.
  - ❗ **Thủ môn: `bo-tro-hang-thu` đặt NÔNG — người dùng chốt 2026-11-30.** Bản thiết kế nhắm ra rìa một phần ba sân (**35 m**), nên thủ môn đi đi về về mỗi lần bóng đổi chủ — 297 lần một trận theo **D161**, tức `297 × 2 × 33 m ≈ 19,6 km`, gần **ba lần** trần 6 km của **AC-40.11**. Nay là `SAU_BO_TRO = SAU_VONG_CAM` (16,5 m): `≈ 8,6 km`, **vẫn trên** trần nên **T840** còn việc, nhưng vượt **1,4 lần** thay vì **3,3 lần**. 📌 Chọn `SAU_VONG_CAM` vì nó là biên **có nghĩa** (chỗ xa nhất thủ môn còn được dùng tay), không phải một con số chọn cho vừa.
  - 🐞 **`LE_SAU_HANG_THU` mang TOÀN BỘ lề việt vị của AC-41.7 mà không bị ràng — lỗ đã được chứng minh bằng cách bơm.** Lượt thẩm đặt nó bằng `0.001` và **39/39 vẫn xanh**, vì mọi khẳng định đều viết lại chính ký hiệu ấy. Nay có một `it` ràng đúng **tính chất** nó phải thoả: `≥ BAN_KINH_TRANH / 2`, vì `tachChen` đẩy mọi cặp người về `BAN_KINH_TRANH` nên một lề nhỏ hơn nửa khoảng ấy có thể bị **chính phép tách** đẩy ngược qua hàng thủ. Thử phá: ĐỎ.
  - 🐞 **Và một đầu vào không hữu hạn nay NÉM.** Lượt thẩm gọi `dichTheoMucDich('chay-cho-sau-lung', { … hangThuDoiPhuong: NaN })` và nhận `{ x: NaN, y: 29 }` — không ném, không bị bắt, vì phép kiểm *"mọi đích trongSan"* chỉ quét đầu vào hữu hạn. Một `NaN` đi vào toạ độ mốc là một `NaN` đi vào tệp xuất rồi vào bộ đo, nơi mọi phép so **im lặng sai** thay vì đỏ.
  - 📌 **AC-41.4 KHÔNG đạt được từ bốn lựa chọn của MỘT người** — nó là tính chất của phép **phân công trên 22 người**. Đo được: ở bối cảnh ô 9 (`ST` đã vượt hàng thủ 14,25 m) **ba trong bốn** đích trùng `x` và bốn hướng co về trong **4,69°**, vì với một người việt vị thì trên trục dọc chỉ có **đúng một** chỗ hợp lệ để nhắm. Không phải lỗi — nhưng nó nói rằng vế đo của **T830** phải đo **vectơ dịch chuyển của 22 người giữa hai mốc**, đúng như AC viết, và `tasks.md` T830 vốn đã viết thế (*"≥ 2 nhóm hướng cách > 90° ở ≥ 70% **cặp mốc**"*). Đo trên vectơ đích của 22 người thì **ĐẠT** (lệch lớn nhất 180,00° ở cả ba bối cảnh thử).

- [x] **T827** — `phanMucDich`: phép **phân công cấp đội**, tất định, **không tiêu một lần rút nào**.
  - File: `src/engine/lienTuc/mucDich.ts`, `src/engine/lienTuc/mucDich.test.ts`
  - Cách làm: nhận cả đội, trả 11 mục đích. Xếp theo **chỉ số ô đội hình** (0..10) nên hàm tất định, đúng khuôn `choDungDoiHinhMet` đã làm. Bảo đảm theo cấu trúc: đối phương cầm bóng ⇒ người gần nhất nhận `kem-nguoi` nhắm người cầm bóng.
  - Xong khi: gọi hai lần cùng đầu vào cho **đúng từng phần tử** (**R73**); phép kiểm khẳng định **không hai người cùng kèm một đối thủ** và **chỉ một người** nhắm một khoảng trống; ném khi đội hình khác 11 ô.
  - 📌 Phân công **cấp đội**, không phải 11 lựa chọn độc lập: ba AC và hai trường hợp biên đòi một tính chất của **tập hợp** (**D152**). *"Mỗi cầu thủ có suy nghĩ riêng"* vẫn đúng — thứ ở cấp đội là **việc chia vai**.
  - AC: AC-41.1, AC-41.3, AC-41.14 *(AC-41.15 KHÔNG trả ở đây — xem dưới)*
  - Phụ thuộc: T826
  - ✅ **Xong 2026-11-30.** Nhận cả đội, trả 11 mục đích, tất định (gọi hai lần cho **đúng từng phần tử**); ném khi đội hình khác 11 ô; **không gọi `Math.random` một lần nào** ở cả hai nhánh, có `it` canh. Ba bảo đảm cấp tập hợp đều có **ca ngược bơm được**: không hai người kèm một đối thủ, chỉ một người vào một khoảng trống, mỗi ô đúng một mục đích.
  - ❗ **CỔNG CHỐNG MỘT VAI BIẾN MẤT — lỗ đã được chứng minh bằng cách bơm.** Lượt thẩm thay `ra[o]!.mucDich = 'lui-ve-giu-khoi'` thành `'giu-vi-tri'`, tức xoá **hoàn toàn** vai của **6 trong 11** người bên phòng ngự — và **39/39 phép kiểm vẫn xanh**, vì ba khẳng định liên quan đều là `toBeGreaterThanOrEqual(1)` hay `toBeLessThanOrEqual(...)`, không cái nào đòi một vai **có mặt**. Nay ba vai được đòi **đích danh** ở mọi bối cảnh thử. Thử phá: ĐỎ, kèm thông báo nêu `oCam` và toạ độ bóng.
  - 📌 **`SO_NGUOI_MOT_VAI = 3` — người dùng chốt giữ 3 ngày 2026-11-30, và sẽ phán lại ở T831.** Mất bóng: **3** kèm + **6** lùi khối. Cầm bóng: **3** chạy chỗ + **7** giữ vị trí. Con số suy từ ba cột của `TI_LE_COT_MET`, và **AC-41.14 chỉ đòi ít nhất một** người kèm — nên 3 là một **lựa chọn chiến thuật**, không phải một ràng buộc. Đúng thứ **R77** nói là không giảm được bằng máy.
  - 🐞 **AC-41.15 ra khỏi cột "dựng ở" của task này.** Nó đo khoảng cách tới người cầm bóng **giảm đơn điệu qua các mốc** — một tính chất của **chuỗi mốc**, mà lát 1 chưa có vòng mốc nào: `mucDich.ts` chỉ cho **một** đích. Cơ chế mà **D161** đòi thì đã dựng (`oKem` trả ra để `T828` giữ qua các mốc, còn **đích** đọc lại chỗ người bị kèm mỗi mốc), nhưng vế đo thật là của **T828 + T829 + T830**. Bảng phủ AC đã sửa theo.
  - 📌 **Người cầm bóng của đội mình cũng nhận một mục đích**, vì chữ ký không nhận `oCamBongCuaTa`. **T829 ghi đè đích của ô ấy** — khớp với **T858** (*"đích của người dẫn là điểm đến của đoạn"*). Chọn đường này thay vì cho `phanMucDich` biết thêm một tham số: mã 0 nghĩa là *"chưa ai quyết định gì"*, không phải *"anh ta đang cầm bóng"*, nên gán mã 0 cho người cầm bóng là nói sai trong dữ liệu trận.

- [x] **T860** — ❗ `SAN_GIAN_NGUOI` = 3,1 m: sàn giãn người **riêng**, để AC-49.6 của spec 011 đúng **theo cấu trúc**.
  - File: `src/engine/lienTuc/coHoc.ts`, `src/engine/lienTuc/coHoc.test.ts`, `src/engine/lienTuc/doCoHoc.test.ts`, `src/engine/lienTuc/doMucDich.test.ts`
  - Cách làm: thêm `SAN_GIAN_NGUOI` (> 3,01 m, tức > một bán kính đĩa vẽ) và dùng nó **chỉ trong `tachChen`**. `BAN_KINH_TRANH = 2,0` m **không đổi** — nó còn nuôi `TAM_CHAM_BONG` (dẫn xuất, `2r ≤ BAN_KINH_TRANH`) và bán kính cản đường của `tranhNguoi`. Rồi **ghim lại** ngưỡng nợ và năm nền, mỗi cái **một dòng lý do trỏ vào D179**.
  - Xong khi: `src/ui/batBienSaBan.test.ts` **cả 11 phép kiểm xanh** (hai vế AC-49.6 gồm trong đó); bảng vân tay 10 mã khớp **từng ký tự**; một `it` khẳng định `SAN_GIAN_NGUOI > BAN_KINH_DIA_VE` **bằng ký hiệu**, không bằng hai con số rời; một `it` khẳng định `TAM_CHAM_BONG` **không đổi** (nó là dẫn xuất của `BAN_KINH_TRANH`, không của sàn giãn); `tachChen` **hội tụ** trong `SO_VONG_TACH = 24` vòng ở sàn mới — **đo và báo số vòng lớn nhất**.
  - ❗ **Người dùng chốt 2026-11-30** (**D179**). Hai con số của chính họ chống nhau: AC-40.1 đòi khối **30–40 m**, còn thứ chữa được AC-49.6 ở T814 là **giãn chỗ đứng 6,0 m**. Gỡ hẳn vai `kem-nguoi` chỉ đưa 1,7786% về **1,4035%**, nên **khối chật lại** mới là nguyên nhân chính — và nới lề kèm người **không chữa được** (6,0 m vẫn cho 1,0350%, và làm đỏ thêm một phép kiểm thứ ba).
  - 📊 **ĐÃ ĐO CÔ LẬP ở sàn 3,1 m, trên cây chưa có T829:** vân tay **xanh** · `batBienSaBan` **11/11 xanh** · nợ cơ học **tăng 1,3%** (mã[0] 450 → **456**) · năm nền lệch nhỏ (17.284→17.280 · 1.748→1.747 · 3.191→3.190 · 129.710→129.709).
  - ⚠️ **Nó VỠ điều kiện RA số 3, và việc ấy phải nói ra chứ không lách.** Ngưỡng nợ được **ghim lại kèm lý do**: đây là một **đổi mô hình người dùng chốt**, không phải một hồi quy, và **D169** được viết để chặn nợ **tệ đi trong im lặng** — không để chặn một đánh đổi đã nói ra. Mỗi vế ghim lại mang một dòng trỏ vào **D179**.
  - AC: — (hạ tầng cho AC-40.1; và nó giữ một AC của **spec 011** — ngoài spec này, nên không vào bảng phủ; xem **D179**)
  - Phụ thuộc: T827, T823, T857 — hai cái sau vì task này **ghim lại** nền của `doMucDich.test.ts` (T823 đo) và ngưỡng nợ của `doCoHoc.test.ts` (T820 đo, T857 phân loại). Ghim lại một con số trước khi nó được đo là ghim một con số không có nguồn.
  - ✅ **Xong 2026-11-30.** `coHoc.test.ts` **63 → 69** `it`; bộ kiểm **90 file / 1.943** phép kiểm xanh; `tsc` sạch. `src/ui/batBienSaBan.test.ts` **11/11 xanh** gồm hai vế AC-49.6; bảng vân tay 10 mã khớp **từng ký tự**; `tachModule` giữ nguyên `TAM_CHAM_BONG = 1,0`.
  - 🐞 **Con số 3,01 m trong đề bài là SAI, và nó là con số tôi chép.** Nó ở chú thích của `batBienSaBan.test.ts` và được chép lại một lượt mà không ai tính lại. Tính từ hai hằng của lớp vẽ (đĩa **2,6 đơn vị**, tỉ lệ `64/68 = 0,9412` đơn vị/mét): ngưỡng **sân 2D** là `2,6 / 0,9412 =` **2,7625 m**, ngưỡng **sa bàn theo trục `y`** là `2,6 / (0,9412 · sin 50°) =` **3,6062 m**.
  - ⚠️ **Nên nói cho đúng mức: 3,1 m vượt ngưỡng sân 2D và CHƯA vượt ngưỡng sa bàn.** AC-49.6 xanh nhờ *"dưới 1% số cặp"*, không nhờ *"không còn cặp nào"*. Một `it` ghim đúng điều ấy (`SAN_GIAN_NGUOI < NGUONG_SA_BAN_MET`), nên ngày ai nâng sàn lên trên 3,6062 m thì dòng ấy đỏ và người sửa đọc được rằng khi ấy AC đúng **theo cấu trúc** và cái giá là nợ cơ học.
  - 📊 **Người dùng xem đánh đổi đã đo rồi chốt 3,1 m ngày 2026-11-30:** sàn **3,1 m** cho `batBienSaBan` 11/11 xanh và **6 trong 11** tỉ lệ nợ tăng, tệ nhất **×2,50**; sàn **3,7 m** làm AC-49.6 đúng **theo cấu trúc** (22 người dồn một chỗ vẫn ra đúng 3,7000 m, hội tụ **9/24** vòng) nhưng đẩy **8 trong 11** lên, tệ nhất **×8,0**.
  - 🐞 **Và một con số tôi đưa người dùng đã làm đánh đổi trông nhẹ hơn thực tế:** tôi nói *"+1,3%"* — đó là **tổng của mã[0]** (450→456). Từng vế trên 10 mã thì AC-38.2(tăng) **×2,50** và AC-38.1(i) **×2,45**. Lựa chọn vẫn tốt hơn 3,7 m **3,2 lần**, nhưng con số đã nói sai mức.
  - 📌 **Vì sao một hằng RIÊNG chứ không nâng `BAN_KINH_TRANH`:** hằng ấy nuôi **ba** thứ — phép tách chen, phép suy `TAM_CHAM_BONG` (`2r ≤ BAN_KINH_TRANH`), và bán kính **cản đường** của `tranhNguoi`. Nâng nó là đổi **ai được gọi là đang giữ bóng** (AC-37.6, thứ `nguoi_giu` của tệp xuất ghi) cộng đổi xác suất một đường chuyền bị cản. Một hằng riêng chạm **đúng một** thứ. Có một `it` ghim `TAM_CHAM_BONG === BAN_KINH_TRANH / 2` **và** `!== SAN_GIAN_NGUOI / 2`.
  - ⚠️ **Ngưỡng nợ được ghim LÊN, và đây là lần đầu điều đó xảy ra trong spec này.** Khối lý do nằm cạnh `NEN_10_MA` ở `doCoHoc.test.ts` và nêu ba điều kiện để một lần ghim lại là hợp lệ: con số mới **đo được**, **lý do** trỏ vào một quyết định có số, và những vế **không** dính vẫn giữ con số cũ — nên hồi quy ở chúng vẫn đỏ. Ba vế không đổi một con số (AC-38.1(ii), AC-38.6 cả hai vế) và hai vế vẫn **bằng 0** (AC-38.4 cả hai).
  - 📌 **Nguyên nhân nợ tăng không phải một lỗi mới:** `tachChen` **sửa kết quả** — nó dời người sau khi phép bước đã xong và **không đi qua trần tốc độ**, nên sàn rộng hơn là cú dời lớn hơn, và `doCoHoc` đếm đúng những cú dời ấy. Căng thẳng này có từ **R58**/**D154**; T860 chỉ làm nó lớn hơn.
  - 📌 **Một phần thưởng nhỏ, đã đo:** sàn giãn tự nó bớt **0,08 điểm** của AC-41.6 (72,3130% → 72,2329%) — người bị đẩy rời nhau thì có thêm một chút dịch chuyển.
  - ✅ **Hai cổng đã thử phá:** hạ sàn về 2,5 m (dưới ngưỡng sân 2D) ⇒ **3 phép kiểm đỏ**; cho `TAM_CHAM_BONG = 1,55` (tức đi theo sàn giãn) ⇒ **đỏ**.

- [x] **T828** — Mở rộng `TrangThaiLienTuc` với trạng thái người, mang qua biên phút; cổng 0,5 giây của AC-41.19.
  - File: `src/engine/lienTuc/tranLienTuc.ts`, `src/engine/lienTuc/tranLienTuc.test.ts`
  - Cách làm: thêm `nguoi: readonly TrangThaiNguoiLienTuc[]` (mục đích, `mocChonMucDich`, `oDangKem`, `theLucCoHoc`, `quangDuong`, `chanThuong`), mang sang phút sau đúng như `coHoc`. `phanMucDich` chỉ chạy khi `chiSoMoc − mocChonTruoc >= 1`.
  - Xong khi: cùng mã trận + cùng chuỗi can thiệp cho **đúng từng khung hình** (AC-41.20); phép kiểm khẳng định mục đích **không đổi** giữa hai lần chọn.
  - ⚠️ **AC-41.19 mua ĐÚNG 0,00 ms** (**D153**) — thực thi nó vì AC đòi, **không** tính nó là một khoản tiết kiệm. Chỗ gọi là **6.440** lần một trận so với trần **11.880** của AC: **54,2%**.
  - AC: AC-41.19, AC-41.20
  - Phụ thuộc: T821, T827
  - ✅ **Xong 2026-11-30.** `tranLienTuc.test.ts` **34 → 40** `it`; bộ kiểm **90 file / 1.949** phép kiểm xanh; `tsc` sạch. `TrangThaiNguoiLienTuc` sáu trường, 22 ô, mang qua biên phút **đúng khuôn `coHoc`**. Task này **chưa đọc** trạng thái ấy để tính đích — T829 mới làm — nên nó không đổi một hành vi nào.
  - ❗ **CỔNG CHỌN LẠI VAI CÓ HAI ĐIỀU KIỆN, KHÔNG MỘT — và đây là chỗ bản thiết kế bị bác đã sai.** `nenChonLaiMucDich(chiSoMoc, mocChonTruoc, doiChuSoHuu)` đòi **cả** (1) bóng đã đổi chủ — nhịp mà **D161** chốt, **297** lần một trận — **và** (2) đã qua `MOC_MOI_LAN_CHON` mốc, tức trần của **AC-41.19**. Bản thiết kế chỉ thực hiện (2), tức chia lại vai ở **mọi mốc được ghi** (6.440 lần), và hai thứ vỡ theo: **nợ cơ học bùng lên tới ×182** (đổi vai dời đích hàng chục mét, `doCoHoc` đo gia tốc/đổi hướng **trên dịch chuyển**), và **AC-41.15 không tồn tại được** (đo được **10,30%** số lần kèm đổi hẳn mục tiêu giữa hai mốc liền nhau). Xem **D180**.
  - 📌 **`MOC_MOI_LAN_CHON` dẫn xuất từ `DT_MOC`, không gõ tay số 1** — AC viết *"mỗi 0,5 giây trận"* và một mốc dài `DT_MOC` giây, nên con số phải đổi theo lưới mốc chứ không đứng một mình.
  - 🐞 **Ca biên MỐC 0, và nó im lặng nếu làm sai:** `mocChonMucDich` khởi tạo bằng **`-1`**, không `0`. Mốc đầu trận có `chiSoMoc = 0`; với `0` thì hiệu bằng 0 và cổng **chặn chính lần chọn đầu tiên** — cả 22 người đi hết pha bóng đầu với mã 0 mà **không gì đỏ**. Có một `it` ghim đúng điều ấy, và thử phá (`-1` → `0`) cho **đỏ**.
  - ❗ **Phép mang qua biên phút được kiểm bằng một DẤU, không bằng độ dài.** Đếm `toHaveLength(22)` là không đủ: một mảng **dựng lại** mỗi phút cũng dài 22. Nên `it` bơm `quangDuong = 1234,5` vào ô 7 ở phút trước rồi đòi phút sau **thấy** nó, cộng một `it` ca ngược chứng rằng mệnh đề ấy **phân biệt được** hai cách viết. Thử phá (thay `[...ttVao.nguoi]` bằng `nguoiXuatPhat()`) cho **đỏ** đúng dòng ấy.
  - 📌 **Ba trường `theLucCoHoc`, `quangDuong`, `chanThuong` là của LÁT 3** (T837–T842): ở đây chúng chỉ được **khai và mang đi**, chưa ai làm chúng đổi. Khai sớm vì chúng đi cùng một đường mang; dựng cơ học của chúng ở đây là làm việc của lát sau.
  - 📌 **Và nó KHÔNG nằm trong `TrangThaiTran`** — **D163** phát biểu bất biến giữ lời hứa 🔒: spec 009 không đổi một trường nào của trạng thái trận mà v6 đọc.

- [x] **T861** — ❗❗ Cho `tachChen` **tôn trọng trần gia tốc**: rải cú dời ra nhiều mốc.
  - File: `src/engine/lienTuc/coHoc.ts`, `src/engine/lienTuc/coHoc.test.ts`, `src/engine/lienTuc/tranLienTuc.ts`
  - Cách làm: phép tách thôi **sửa vị trí một lần**; cú dời của nó đi qua chính trần mà `buocCoHoc` dùng (`GIA_TOC_TOI_DA`, `TRAN_TOC_DO_TUYET_DOI`), nên hai người chồng nhau **tách dần qua vài mốc** thay vì giật ra tức thì.
  - Xong khi: 11 tỉ lệ nợ cơ học **KHÔNG tăng** so với nền của **T860** — đó là điều kiện ra thật, và là thứ task này tồn tại để trả; `src/ui/batBienSaBan.test.ts` **11/11 xanh**; bảng vân tay 10 mã khớp **từng ký tự**; **đo và báo** số mốc trung bình để một cặp chồng nhau tách xong.
  - ❗ **Người dùng chốt 2026-11-30** (**D181**), sau khi phép đo chỉ ra nguyên nhân gốc.
  - 🐞 **Chẩn đoán, đo chứ không đoán:** `buocCoHoc` **có** trần gia tốc `GIA_TOC_TOI_DA = 5,2` (`coHoc.ts:107`), còn `doCoHoc` cho tới `TRAN_GIA_TOC_AC_38_2 = 6` (`coHoc.ts:121`) — engine **chặt hơn** phép đo. Nên một gia tốc đo được **vượt 6** chỉ có thể đến từ thứ **không đi qua** `buocCoHoc`, và `tachChen` là ứng viên duy nhất: nó **sửa kết quả** sau phép bước, không qua trần nào.
  - 📊 **Phép đo phân tách hai nguyên nhân** — giữ T829, chỉ đổi sàn giãn (mã[0]): AC-38.3(i) **210 → 28** (×7,5) · AC-38.2(tăng) **152 → 42** (×3,6) · AC-38.1(i) **66 → 14** (×4,7, **về đúng nền T860**). Nên **sàn 3,1 m gánh 4–7 lần** mức bùng, và **T829 tự nó gánh ~×9–15**. Cả hai qua **cùng một cơ chế**.
  - 📊 **Phân bố vi phạm trong một pha, 3 mã, 4.340 vi phạm:** mốc 0–8 gánh **~53%** (một **chớp** sau mỗi lần chia vai), phần còn lại rải tới hết pha. Và vi phạm dồn vào mốc **chẵn** — tức bước **1 giây**, nơi dịch chuyển mỗi mốc lớn nhất. Một cú dời không qua trần ở bước dài là một cú dời bị đếm.
  - 🐞 **D180 đoán SAI, và phép đo bác nó.** D180 khai rằng ×182 là do bản thiết kế chia lại vai ở **mọi mốc** thay vì mỗi lần bóng đổi chủ. Thực hiện **đúng D161** (297 lần thay vì 6.440) chỉ hạ ×182 xuống **×135** — tốt hơn **1,35 lần**, không phải xử xong. Nhịp chia vai là **một** nguyên nhân, không phải nguyên nhân chính.
  - ⚠️ **Cái giá, nói trước và phải ĐO:** rải cú dời nghĩa là sàn giãn **không còn được thi hành tức thì**, nên tính chất *"22 người dồn một chỗ vẫn ra đúng 3,7000 m"* mà `T860` đo được sẽ **mất**, và AC-49.6 lại là một mệnh đề **thống kê**. `T860` có một `it` ghim đúng tính chất ấy — nó sẽ phải được **ghim lại kèm lý do**, hoặc task này phải chứng minh tính chất vẫn còn.
  - 📌 **Nếu nó làm được:** sàn có thể lên **3,7 m** (AC-49.6 đúng **theo cấu trúc**) **và** nợ cơ học không tăng — xử được cả hai thứ mà hôm nay phải chọn một.
  - ⚠️ **Nó sửa cơ học của spec 007**, nên bảng vân tay là cổng **đầu tiên** phải đo, không phải cổng cuối.
  - AC: — (hạ tầng: giữ món nợ cơ học của spec 007 trong khi lát 1 cho 22 người đi bốn hướng)
  - Phụ thuộc: T860
  - ✅ **Xong 2026-11-30.** `coHoc.test.ts` **69 → 73** `it`; bộ kiểm **90 file / 1.953** phép kiểm xanh; `tsc` sạch. Bảng vân tay khớp **từng ký tự**; `batBienSaBan.test.ts` **11/11 xanh**.
  - 📊 **NÓ TRẢ NHIỀU HƠN KHOẢN T860 ĐÃ VAY.** Trên 10 mã: AC-38.1(i) **216 → 0** · AC-38.2(tăng) **20 → 7** · AC-38.2(giảm) **2 → 0** · AC-38.3(i) **15 → 13** · AC-38.3(ii) **223 → 200**. Tổng vi phạm mã[0] **456 → 440**, tức **thấp hơn cả 450** của nền trước T860. Nên ngưỡng nợ được ghim **XUỐNG**, không giữ ở mức cũ: một cổng để ở mức cũ sau khi nợ đã giảm là một cổng cho phép hồi quy **miễn phí** về mức ấy.
  - ❗ **`AC-38.1(i)` về 0 là kết luận của cả task.** Nó nói rằng **mọi** vi phạm trần tốc độ từng đo được đều đến từ cú dời **không qua trần** của phép tách, **không** từ phép bước. `buocCoHoc` vốn đã đúng.
  - 🧮 **Ngân sách DẪN XUẤT, không chọn tay.** `doCoHoc` suy `toc = |Δvị trí| / dt` (`doCoHoc.ts:389`), nên một cú dời `δ` cộng `δ/dt` vào tốc độ đo và `δ/dt²` vào gia tốc đo. Hai phần dư: tốc độ `TRAN_TOC_DO_TUYET_DOI · dt − quãng đã đi`, gia tốc `(TRAN_GIA_TOC_AC_38_2 − GIA_TOC_TOI_DA) · dt²` = **0,8 · dt²**. 📌 Chiều giảm tốc cho **đúng cùng 0,8** (`GIAM_TOC_TOI_DA = 7,2`, trần đo 8), nên ngân sách đối xứng mà không phải lấy `min` của hai số khác nhau. Lấy `min` hai phần dư ⇒ **không cú dời nào** đẩy một vế của AC-38.1/38.2 qua trần, **theo cấu trúc**.
  - 📌 **`LE_TOC`/`LE_GIA_TOC` của `doCoHoc.ts` KHÔNG được dùng** dù chúng cho ngân sách rộng hơn: `doCoHoc.ts` nhập từ `coHoc.ts`, nên nhập ngược là một **vòng phụ thuộc**. Bỏ chúng làm ngân sách chặt hơn cần thiết — chiều sai an toàn.
  - 📊 **Cái giá đã ĐO, đúng như D181 đòi:** một cặp **trùng khít** tách xong sau **2 mốc** (cần `3,1 / 2 = 1,55` m mỗi phía ở `0,8` m mỗi mốc), tức **một giây trận**. Con số được ghim bằng đẳng thức, không bằng một dải.
  - 📌 **Hai dạng gọi phân biệt được, và `T860` vẫn giữ được tính chất hình học của nó:** gọi **không** ngân sách thì phép tách giữ hợp đồng cũ (tách tức thì) — và đó là dạng `coHoc.test.ts` dùng để ghim *"22 người dồn một chỗ vẫn ra ≥ sàn"*. Nơi gọi **sản phẩm** thì có ngân sách. Nên cái giá mà D181 lo — *"tính chất ấy sẽ mất"* — **không xảy ra**: nó chuyển từ một tính chất của **production** thành một tính chất của **hàm**, và cả hai đều có phép kiểm.
  - ✅ **Cổng đã thử phá:** gỡ ngân sách khỏi nơi gọi sản phẩm ⇒ **5 phép kiểm đỏ**, thông báo nêu đúng tỉ lệ (*"AC-38.1(i): tỉ lệ nợ TĂNG — đo 216/1508250, nền 0/1508250"*).

- [x] **T862** — ❗❗ Ngân sách của `tachChen` thiếu HAI thứ: hệ số 2, và vế **góc**.
  - File: `src/engine/lienTuc/coHoc.ts`, `src/engine/lienTuc/coHoc.test.ts`, `src/engine/lienTuc/doCoHoc.ts`, `src/engine/lienTuc/doCoHoc.test.ts`, `src/engine/lienTuc/doMucDich.test.ts`
  - Cách làm, hai phần:
    1. **Hệ số 2.** `nganSachTach` lấy `(TRAN_GIA_TOC_AC_38_2 − GIA_TOC_TOI_DA) · dt²`; nó phải là **một nửa**, vì cú dời xảy ra ở **mỗi** mốc và AC-38.2 so **hai** mốc với nhau.
    2. **Vế góc.** Thêm một vế thứ ba vào `min`: khi quãng `≥ QUANG_TOI_THIEU_GOC` thì `δ ≤ q · (TI_LE_CON_LAI_38_3 − HE_SO_SAU_QUAY) / (1 + TI_LE_CON_LAI_38_3)` = `q · 0,01875`; khi quãng `< QUANG_TOI_THIEU_GOC` thì `δ ≤ QUANG_TOI_THIEU_GOC − q`, tức **giữ dưới ngưỡng lấy mẫu** của vế góc.
    3. **Dời `QUANG_TOI_THIEU_GOC` và `TI_LE_CON_LAI_38_3` từ `doCoHoc.ts` sang `coHoc.ts`** rồi cho `doCoHoc.ts` nhập lại. `doCoHoc` đã nhập từ `coHoc`, nên chiều ngược là một **vòng phụ thuộc** — và nhân bản hai hằng ấy là dựng hai nguồn sự thật cho một con số của AC.
  - Xong khi: 11 tỉ lệ nợ **KHÔNG tăng** so với nền T861 **khi T829 đã được cắm** — đó là điều kiện ra thật; `batBienSaBan.test.ts` **11/11 xanh**; bảng vân tay khớp **từng ký tự**; **đo và báo** số mốc để một cặp trùng khít tách xong ở ngân sách mới.
  - ❗ **Người dùng chốt 2026-11-30**: *"sửa nguyên nhân gốc, task riêng"*. 🐞 **Nhưng ĐỊA CHỈ mà tôi đưa họ là SAI.** Tôi xin task để sửa `buocCoHoc`, với lý lẽ rằng nó *"cho người đảo chiều khi đang nhanh"*. Không đúng: nó **đã có** trần quay (`gocQuayToiDa`) **và** mất-tốc-sau-quay `HE_SO_SAU_QUAY = 0,57`, **chặt hơn** `TI_LE_CON_LAI_38_3 = 0,60`. Quyết định của người dùng không đổi; chỉ địa chỉ đổi, từ `buocCoHoc` sang `tachChen`.
  - 📊 **Phép đo settle việc ấy — áp T829 rồi TẮT HẲN `tachChen`** (mã[0]): AC-38.2(tăng) **36 → 0** · AC-38.2(giảm) **1 → 0** · AC-38.3(i) **82 → 0** · AC-38.3(ii) **284 → 14** (nền 13). **Toàn bộ** phần nợ còn lại là của phép tách.
  - 🧮 **Hệ số 2:** dời `+0,8·dt²` ở mốc `a` rồi `−0,8·dt²` ở mốc `b` cho chênh lệch quãng `1,6·dt²` ⇒ gia tốc lệch **1,6**, **gấp đôi** phần dư thật `0,8`.
  - 🧮 **Vế góc:** một cú dời `0,8` m trên dịch chuyển `1` m quay hướng tới **38°**, và `doCoHoc` đo góc giữa hai **dịch chuyển** chứ không giữa hai vận tốc. Lề hẹp: `(0,57q + δ)/(q − δ) ≤ 0,60` ⇒ `δ ≤ 0,01875 · q`.
  - 📌 **Và vì sao một lề góc THUẦN sẽ giết phép tách:** với người đang đứng (`q ≈ 0`) nó cho `δ ≈ 0`, tức không tách gì — mà người đang đứng đúng là người dồn vào nhau. Chỗ thoát nằm trong chính `doCoHoc`: vế góc **chỉ lấy mẫu** khi **cả hai** quãng `≥ 1` m. Nên người đứng vẫn được tách gần một mét, người đang chạy thì gần như không bị dời.
  - ⚠️ Nó sửa cơ học của spec 007, nên bảng vân tay là cổng **đầu tiên** phải đo.
  - AC: — (hạ tầng: giữ món nợ cơ học của spec 007 khi lát 1 đã được cắm)
  - Phụ thuộc: T861
  - ✅ **Xong 2026-11-30.** Bộ kiểm **90 file / 1.953** phép kiểm xanh; `tsc` sạch; bảng vân tay khớp **từng ký tự**; `batBienSaBan.test.ts` **11/11 xanh**.
  - 📊 **Và nó đưa BA vế về SẠCH HẲN.** Trên 10 mã, so nền T861: AC-38.1(i) **0 → 0** · AC-38.2(tăng) **7 → 0** · AC-38.2(giảm) **0 → 0** · AC-38.3(i) **13 → 0** · AC-38.3(ii) **200 → 151**. Tổng vi phạm mã[0] **440 → 434**. Nên **bốn** trong 11 vế nay có tử số **0**, và ngưỡng được ghim **XUỐNG** mức ấy.
  - 🧮 **Phần (1) — hệ số 2:** `nganSachTach` lấy cả `0,8 · dt²` cho **một** mốc, nhưng cú dời xảy ra ở **mỗi** mốc và AC-38.2 so **hai** mốc: `+δ` ở `a` rồi `−δ` ở `b` cho chênh lệch quãng `2δ`. Nay là `0,4 · dt²`.
  - 🧮 **Phần (2) — vế góc, `LE_DOI_GOC_TACH = 0,01875`:** engine hạ tốc về `HE_SO_SAU_QUAY = 0,57` còn AC cho tới `TI_LE_CON_LAI_38_3 = 0,60`, nên `(0,57q + δ)/(q − δ) ≤ 0,60` ⇒ `δ ≤ q · (0,60 − 0,57)/(1 + 0,60)`. Dẫn xuất từ hai hằng đã có, không chọn tay.
  - ❗ **Và chỗ thoát cho người ĐANG ĐỨNG nằm trong chính phép đo.** Một lề góc thuần cho `δ ≈ 0` khi `q ≈ 0` — tức không tách gì, mà người đang đứng đúng là người dồn vào nhau. Vế góc của `doCoHoc` **chỉ lấy mẫu** khi quãng `≥ QUANG_TOI_THIEU_GOC = 1` m, nên dưới ngưỡng ấy ngân sách chỉ cần **giữ quãng ở dưới ngưỡng**: `δ ≤ 1 − q`. Người đứng vẫn được tách gần một mét; người đang chạy gần như không bị dời.
  - 📌 **Hai hằng được DỜI, không nhân bản:** `QUANG_TOI_THIEU_GOC` và `TI_LE_CON_LAI_38_3` đi từ `doCoHoc.ts` sang `coHoc.ts`, rồi `doCoHoc.ts` **nhập lại và xuất lại** chúng. Chúng nay là đầu vào của **engine**, không chỉ của phép đo; để ở `doCoHoc.ts` rồi nhập ngược là một **vòng phụ thuộc**, và nhân bản là dựng hai nguồn sự thật cho một con số của AC. Nhờ xuất lại, **không nơi gọi cũ nào đổi một dòng**.
  - 📊 **Cái giá đã ĐO:** một cặp trùng khít tách xong sau **4 mốc** (1,55 m mỗi phía ở 0,4 m mỗi mốc), tức **hai giây trận** — gấp đôi con số của T861, đúng vì ngân sách chia hai. Con số được ghim bằng đẳng thức.
  - ✅ **Ba phép kiểm của T861 ĐỎ đúng lúc T862 đổi ngân sách** — đó là việc chúng tồn tại để làm, và cả ba được ghim lại kèm lý do thay vì bị nới.
  - ✅ **Hai cổng đã thử phá:** bỏ phép chia hai ⇒ **1 đỏ** (AC-38.3(ii) 151 → 153); bỏ vế góc khỏi `min` ⇒ **4 đỏ**, AC-38.3(i) đi từ **0 lên 14**.

- [x] **T829** — Cắm `phanMucDich` + `dichTheoMucDich` vào vòng mốc, **thay** đường cũ và **gỡ** ba ký hiệu của nó.
  - File: `src/engine/lienTuc/tranLienTuc.ts`, `src/engine/lienTuc/viTriMet.ts`, `src/engine/lienTuc/viTriMet.test.ts`
  - Cách làm: thay `dichNguoiKhongBong(choDung[o], dBong, phanDichCuaO(o))`; gỡ `PHAN_DICH_THEO_BONG`, `phanDichCuaO`, `BIEN_DO_PHAN_DICH`, `dichNguoiKhongBong` cùng phép kiểm của chúng. **Giữ** `tamVungMet` — `nhatKy.ts` đọc nó.
  - Xong khi: `grep -c 'phanDichCuaO' src/engine/lienTuc/` = **0**; `grep -c 'tamVungMet' src/engine/lienTuc/nhatKy.ts` ≥ **1**; `npx tsc --noEmit` xanh; bảng vân tay T819 **khớp từng ký tự**.
  - 📌 `viTriMet.ts` đã **ghi trước** điều này: *"khi ấy hàm này bị **thay**, không phải cộng thêm"*.
  - 📌 **Vì sao phụ thuộc T857:** đây là task **đầu tiên dời vị trí**, nên các con số tuyệt đối của `doCoHoc.test.ts` phải được ghim lại **trước** (**D171**).
  - AC: AC-41.5
  - 🐞 **Vì sao nay còn phụ thuộc T861:** T829 cho 22 người đích mới, và nếu `tachChen` còn đi vòng qua trần gia tốc thì nợ cơ học bùng lên **×135** — điều kiện RA số 3 vỡ. Đã dựng thử một lần ngày **2026-11-30**: bảng vân tay **xanh từng ký tự** (lời hứa 🔒 đứng), nhưng **11 phép kiểm nợ đỏ**, nên bản ấy **không được commit**. Xem **D181**.
  - Phụ thuộc: T828, T857, T862

- [x] **T858** — ❗ **Dựng AC-41.9: trong một đoạn dẫn, quả bóng ĐI THEO NGƯỜI.**
  - File: `src/engine/lienTuc/tranLienTuc.ts`, `src/engine/lienTuc/tranLienTuc.test.ts`
  - Cách làm: với đoạn `loai === 're-bong'`, vị trí bóng **dẫn xuất từ vị trí người dẫn** (lệch nhiều nhất `TAM_CHAM_BONG`) thay vì nội suy theo đoạn; **đích của người dẫn** là điểm đến của đoạn. Người dẫn vì thế **không** còn rơi về `dichNguoiKhongBong`.
  - Xong khi: khoảng cách người dẫn ↔ bóng **< 2 m ở MỌI mốc** của mọi pha dẫn trên 10 mã; một ca ngược (buộc bóng rời người) làm phép kiểm đỏ; `nguoi_giu` của mốc **nêu tên người dẫn** trong pha dẫn, không phải `-1`.
  - 🐞 **Bản trước của bảng phủ AC ghi *"đã đúng từ T816"* — SAI theo cấu trúc.** `cacDiemCuaPha` (`tranLienTuc.ts:288`) quy **mọi** hành động thành một điểm vùng, kể cả `'re-bong'`, nên một đoạn dẫn có `quang > 0` ⇒ `dangBay = true` ⇒ `giuThucSu = KHONG_AI_GIU` ⇒ người dẫn **đi về chỗ đứng sơ đồ trong khi quả bóng đi**. Xem **D170**.
  - ⚠️ **Hai cái giá phải ĐO, không đoán:** (1) tốc độ bóng trong pha dẫn nay bị kẹp bởi trần tốc độ **của người** (6,4–8,6 m/s), nên nó **có thể** chạm vế dải tốc độ của **AC-38.6** — kiểm vế ấy có lọc theo loại hành động không, và **báo số**; (2) `dangBay` còn nuôi neo trọng tài và `duongChuyen` của AC-38.10(b), nên cả hai đổi nghĩa cho pha dẫn — theo chiều **đúng hơn**, nhưng phải chạy lại `doCoHoc` và báo số.
  - ✅ **Xong 2026-12-01 (D188).** Bảng vân tay **772 dòng khớp từng ký tự**; `tsc` sạch.
  - ❗❗ **Mô hình cuối KHÁC thứ task này và D170 mô tả, và nó khác vì HAI PHÉP KIỂM bác hai bản trước.** `tasks.md` viết *"vị trí bóng dẫn xuất từ vị trí người dẫn"*. Làm đúng chữ ấy cho quả bóng **nhảy 70,29 m**: `nguoiGiu` là người sở hữu **pha**, và suốt đoạn **trước** quả bóng bay nên `giuThucSu = KHONG_AI_GIU` và anh ta **không** đuổi theo nó (đúng chủ ý **T816**) — tới đầu đoạn dẫn anh ta ở cách nó hàng chục mét. Thêm cổng *"đã tới chỗ bóng"* thì hết nhảy nhưng **giết luôn phép dẫn**: `1.090 → 105` mốc, và 937 tốc độ 9 m/s dưới sàn 12 m/s vẫn còn.
  - ✅ **Mô hình đã chọn:** trong một đoạn `'re-bong'` quả bóng **KHÔNG được phát**. Nó **nằm chờ**, người dẫn chạy tới (đích của anh ta là chính quả bóng), rồi từ đó bóng **đi theo chân** — lệch `TAM_CHAM_BONG / 2 = 0,5` m về phía điểm đến của đoạn.
  - 🐞 **Và nó cần BA phép chặn mà phép kiểm tìm ra, không phải tôi:**
    1. `laDoanDan` hỏi **chỉ** `loai`, không hỏi có ô chủ sở hữu — nếu không, một pha không có ô chủ vẫn phát bóng dẫn đi 9 m/s: đo được đúng **1** mốc trên 60.340.
    2. Cú dời của bóng bị **kẹp** vào `TRAN_TOC_DO_TUYET_DOI · dt` — nếu không, **4** cặp mốc có bóng đi nhanh hơn mọi người mà vẫn trong chân ai.
    3. Khi phép kẹp **bó** thì đích đổi sang **chân** chứ không chân+lệch — nếu không, bóng lag quá `TAM_CHAM_BONG` và `nguoiChamBong` thôi nêu tên người dẫn, lại cho **1** mốc bóng tự do dưới sàn. Chặn này **chứng minh được**: bóng ở `chân_trước + 0,5`, chân dời không quá `tran`, nên thiếu nhiều nhất `0,5` m.
  - 🐞 **HAI phép kiểm có phép LỌC sai, và tôi sửa phép lọc chứ không ghim con số:**
    - `tranLienTuc.test.ts` miễn trừ bóng dẫn bằng **đẳng thức float quanh đúng 9 m/s** (lề 4 ULP) — nó chỉ đúng vì `tocDoDuongBong('re-bong')` **tình cờ** trả đúng trần. Nay lọc bằng `nguoi_giu`, đúng nguyên tắc mà `doCoHoc.ts:552` tự viết: *"lọc nó ra bằng tốc độ là lấy kết luận làm tiền đề"*.
    - `tepXuat.test.ts` lọc *"đang bay"* bằng **bước > 5 m** — mà 5 m trong 1 giây chỉ là 5 m/s, chậm hơn người đi bộ. Nay lọc bằng **tốc độ vượt trần người**, một mệnh đề về **cấu trúc** và **chặt hơn** bản cũ.
  - 📊 **AC-41.9 ĐẠT: khoảng cách xa nhất `0,50` m so với ngưỡng `2` m — lề gấp bốn, trên `180` mốc dẫn của 10 mã.** ⚠️ Mẫu **mỏng** — một đoạn dẫn dài 2,0 giây và phần lớn quãng ấy là chặng **tiếp cận**; chỉ một hai mốc cuối là chặng dẫn thật. Nới nó ra đòi một vai **"người đón"** ở điểm rơi, thứ `T816` đã ghi là **chưa dựng** và thuộc US-40.
  - 📌 **BA quyết định thêm trong cùng ngày, mỗi cái vì MỘT phép kiểm — và HAI trong ba không chạm được thứ chúng được gọi tới để chạm:**
    1. **Đích của người dẫn đi qua `tranhNguoi`**: `viTriVe.test.ts` (AC-38.8 ở lớp vẽ) đo `61,08°` so với trần `45°`; `tranhNguoi` hạ về `48,93°`. 🐞 Và `tranhNguoi` là **mã chết** cho tới dòng ấy — helper **thứ ba** của spec này tìm được nơi gọi, sau `kepDichThuMon` (T813) và `kepTrongSan` (T863).
    2. **`TRAN_TOC_DO_DAN = TOC_DO_TOI_DA_THAP = 6,4` m/s.** ⚠️ **Không được là 6:** chú thích của `TOC_DO_TOI_DA_THAP` ra luật rằng `6,4` được chọn **trên** ngưỡng `6` m/s mà AC-38.8 canh, *"thì mọi cầu thủ mới có mặt trong tập mà AC đó đo"*. Trần ấy làm **chín trong 11** vế nợ tốt lên, và `AC-38.4(lùi)` từ `+74,4%` về `+31,0%`.
    3. **Một mẫu còn vượt trần → NGOẠI LỆ CÓ TÊN, ĐẾM ĐƯỢC** (mã `K7M2R9XQ4B`, ô 6, mốc 10.451, `48,93°`). 🐞 **Phép đo bác hai giả thuyết của tôi:** ô 6 **không** phải người giữ bóng, cách bóng `21,66` m, và quả bóng **đứng yên** — nên (1) và (2), vốn nhắm người dẫn, để con số ấy **y hệt đến từng chữ số**. Nó là **hệ quả lan**: bóng nằm chờ ⇒ `dBong` khác ⇒ đích của 21 người khác. ⚠️ Lề `GOC_LECH_TACH_CHEN` **không nới được**, nên nâng lề là giấu cả một lớp để che một mẫu; mẫu **thứ hai** làm phép kiểm đỏ.
  - ⚠️ **CÁI GIÁ, người dùng chốt trả ngày 2026-12-01 sau khi xem bảng (D188):** **NĂM** trong 11 tỉ lệ nợ cơ học **tốt lên**, **SÁU tệ đi** (sau cả ba quyết định trên; trước `TRAN_TOC_DO_DAN` là bốn/bảy). `AC-38.6(dải)` **2.665/9.291 → 2.087/8.755 = −16,9%**; `AC-38.4(lùi)` **8/3.328 → 11/3.492 = +31,0%**. ❗ `AC-38.4(lùi)` là vế **cuối cùng** còn sạch hẳn trên mã[0] (`0/334 → 4/361`), nên sau T858 **không một vế nợ nào còn sạch**.
  - 🐞 **Cái giá (1) mà task này nêu là SAI như đã phát biểu:** nó viết *"tốc độ bóng nay bị kẹp bởi trần tốc độ của người (6,4–8,6 m/s)"*. `tocDoToiDa` là **mã chết** — chưa một nơi gọi sản phẩm nào dùng — nên trần người **đang thi hành** là đúng `9` m/s, **bằng** `tocDoDuongBong('re-bong')`. Thứ hạ tốc độ bóng dẫn là **kẹp gia tốc** `5,2` m/s².
  - ⚠️ **Cái giá (2) thì đúng, và nó có số: lề trợ lý trọng tài `23,8165 → 24,5173` m**, ghim `24 → 24,6`, còn **0,48 m** tới con số 25 của AC-38.10. Lần nêu lại **thứ tư** liên tiếp — xem **R85**.
  - AC: AC-41.9
  - Phụ thuộc: T829

- [x] **T863** — ❗❗ `tachChen` **chưa bao giờ kẹp sân**, và lát 1 là thứ đầu tiên làm lỗ ấy nổ.
  - File: `src/engine/lienTuc/coHoc.ts`, `src/engine/lienTuc/coHoc.test.ts`
  - Cách làm: cho `tachChen` kẹp kết quả của **từng** thực thể vào trong sân sau khi đẩy. Kẹp ở **cuối**, không trong vòng đẩy: kẹp giữa vòng làm phép đẩy đọc một vị trí rồi ghi một vị trí khác, nên số vòng còn lại không hội tụ về cùng chỗ.
  - ⚠️ **Và phải nói ra cái giá:** một cặp bị ép vào góc sân thì **không** còn đủ chỗ cho `SAN_GIAN_NGUOI`, nên sau phép kẹp vẫn còn cặp gần hơn sàn. Đó là hình học, không phải lỗi — và `coHoc.test.ts` phải ghim đúng mệnh đề ấy (*"trong sân là bất biến cứng; sàn giãn là mục tiêu"*), không ghim ngược.
  - Xong khi: `tranLienTuc.test.ts` *"không ô nào ra ngoài sân"* về **0** khi **T829 đã được cắm**; bảng vân tay khớp **từng ký tự**; 11 tỉ lệ nợ cơ học **không tăng** so với nền đã ghim ở T829; **đo và báo** ba vế còn lại (AC-37.6, AC-49.6 sân 2D, AC-49.6 sa bàn) **trước** khi xin task thứ hai.
  - ❗ **Người dùng chốt 2026-11-30**: *"hai task, đo giữa"*. Một nguyên nhân một task; **không** gộp phần ngân sách vào đây.
  - 📊 **Phép đo khoanh nguyên nhân — áp T829 rồi TẮT HẲN ngân sách tách:** AC-37.6 **32 → 0** ✅ · AC-49.6 sân 2D **1,74% → đạt** ✅ · ô ra ngoài sân **160 → 102** ❌ (nên **không** phải chuyện ngân sách) · AC-49.6 sa bàn **1,77% → 0,80 > 0,20** ❌❌.
  - 🐞 **Và phép đo chỉ đúng chỗ:** 160 ô-mốc ra ngoài sân là **ô 1–4, 6, 12–15** — **toàn hậu vệ** — lệch lớn nhất **0,78 m** trên 59.380 mốc, không một trọng tài nào và không quả bóng nào. `0,78` ≈ một nửa `(SAN_GIAN_NGUOI + LE_TACH)/2`: **đúng một cú dời**.
  - 📌 **Vì sao chỉ nổ bây giờ:** trước T829 đội hình co giãn **song song** nên không có cụm người bị ép vào vạch. `kep-sau-hang-thu` đặt **cả hàng thủ lên một đường việt vị** và `kem-nguoi` dán hậu vệ lên tiền đạo — hai cụm ấy là chỗ cú dời đi ra ngoài.
  - ⚠️ Nó sửa cơ học của spec 007, nên bảng vân tay là cổng **đầu tiên** phải đo.
  - AC: — (hạ tầng: giữ bất biến *"mọi ô có mặt đều trong sân"* của spec 007 khi lát 1 đã được cắm)
  - Phụ thuộc: T829

- [x] **T864** — ❗❗ `kem-nguoi` nhắm sàn **CŨ** (2,0 m) trong khi `tachChen` giữ sàn **3,1 m**.
  - File: `src/engine/lienTuc/mucDich.ts`, `src/engine/lienTuc/mucDich.test.ts`, `src/ui/batBienSaBan.test.ts`
  - Cách làm:
    1. `dichTheoMucDich('kem-nguoi', …)` lấy lệch **`SAN_GIAN_NGUOI`**, không `BAN_KINH_TRANH`. Nhập từ `coHoc.ts` — đừng viết lại con số.
    2. Viết lại chú thích tại chỗ: nó đang khai `BAN_KINH_TRANH` là *"đúng khoảng mà `tachChen` muốn giữ"*, và **T860 làm câu ấy sai**.
    3. `mucDich.test.ts` ràng **tính chất**, không con số: lệch của `kem-nguoi` phải **≥ sàn của `tachChen`**, nên ngày ai nâng sàn lần nữa thì phép kiểm đỏ chứ không trôi im.
    4. `batBienSaBan.test.ts` thêm một phép kiểm **dẫn lại** ngưỡng chồng đĩa từ chính phép chiếu (`BAN_KINH / (tiSaBan · sin GOC_SA_BAN)` = **3,6062** m và `BAN_KINH / tiLeMet` = **3,0068** m) rồi khai thẳng: `SAN_GIAN_NGUOI = 3,1` **qua** cổng 2D theo cấu trúc và **không** qua cổng trục sâu của sa bàn, nên phần dư của sa bàn là **thống kê**, đo được **0,087%** — dưới dây bẫy **0,2%**.
  - Xong khi: `batBienSaBan.test.ts` **11/11 xanh** khi **T829 đã được cắm** (cả ba cổng: cặp < 1%, mốc < 20%, dây bẫy < 0,2%); bảng vân tay khớp **từng ký tự**; 11 tỉ lệ nợ cơ học **không tăng** so với nền đã ghim ở T829; **đo và báo** tỉ lệ cặp xấu mới của **cả hai** khung.
  - ❗ **Người dùng chốt 2026-11-30**: *"sàn riêng cho cặp chồng đĩa, task riêng"*. 🐞 **Nhưng ĐỊA CHỈ tôi đưa họ SAI, lần thứ hai trong cùng một spec.** Tôi khai AC-49.6 trên sa bàn *"vỡ theo cấu trúc"* vì `3,1 < 3,6062`. Phép đo hình học bác câu ấy: **95,1%** cặp xấu có `d < 3,1` m, tức **bên trong** sàn; chiều sâu chỉ giải thích **4,9%**, và riêng phần ấy (**0,087%**) đã qua cổng. Quyết định của người dùng không đổi; chỉ địa chỉ đổi.
  - 📊 **Phép đo (3 mã, 1.336.690 cặp, 23.597 cặp xấu = 1,765%):** `d` trung vị **2,296 m**, p25 **1,735**, p75 **2,411**, max **3,591**; 36,2% có `d < 2,0` m. Dồn ngay **trên 2,0 m** — đúng chỗ `kem-nguoi` nhắm. `dy/d` trung bình **0,333**: lệch **ngang**, không theo chiều sâu.
  - 🧮 **Và hằng ấy từng ĐÚNG:** chú thích của `kem-nguoi` khai lệch `BAN_KINH_TRANH = 2,0` là *"đúng khoảng mà `tachChen` muốn giữ"*. Câu ấy đúng tới **T860**, khi sàn đi **2,0 → 3,1** (D179). Từ mốc ấy chú thích tự mô tả cái lỗi của mình, và **T829** là thứ đầu tiên phát `kem-nguoi` nên nó mới nổ.
  - 📌 **Lệch mới là `SAN_GIAN_NGUOI`, không `SAN_GIAN_NGUOI + LE_TACH`:** `tachChen` chỉ ra tay khi `d < SAN_GIAN_NGUOI`, nên nhắm đúng sàn là lệch **nhỏ nhất** mà hai lớp không đánh nhau — phép kèm **chặt nhất** còn hợp lệ.
  - 📌 **Và nó rẻ hơn đúng cái người dùng lo:** không cú dời nào **không ngân sách**, nên nợ cơ học không có chỗ bùng như ở T860.
  - AC: — (hạ tầng: giữ AC-49.6 của spec 011 khi lát 1 đã được cắm)
  - Phụ thuộc: T863

- [x] **T865** — ❗❗ Sàn giãn **3,1 → 3,8 m** và **TẮT** ngân sách tách ở chỗ gọi.
  - File: `src/engine/lienTuc/coHoc.ts`, `src/engine/lienTuc/coHoc.test.ts`, `src/engine/lienTuc/tranLienTuc.ts`, `src/engine/lienTuc/tranLienTuc.test.ts`, `src/engine/lienTuc/doCoHoc.test.ts`, `src/engine/lienTuc/doMucDich.test.ts`
  - ✅ **Xong 2026-11-30.** `batBienSaBan.test.ts` **11/11 xanh** — AC-49.6 nay đúng **theo cấu trúc**; bảng vân tay **772/772 khớp từng ký tự**; `tsc --noEmit` sạch.
  - ❗ **Người dùng chốt sau phép quét 21 điểm, ba vòng** (D185): *"sàn 3,8 + tắt ngân sách"*. Hai núm kia bị **phép đo** loại: bán kính đĩa — không giá trị nào trong `1,4…2,7` qua cả ba cổng (ở `1,4` cổng mốc vẫn **40%**); ngưỡng hợp đồng — cổng chặn là *"mốc < 20%"*, hôm nay **92%**, nới nó là bỏ nó.
  - 🧮 **Vì sao 3,8 và không 3,65:** luật chóp `k ∈ (0,712 ; 0,730]` cho sàn nhỏ nhất qua được là `2,6 / 0,712 =` **3,65**, nhưng ở đó lề **bằng không** — qua ở bán kính 2,6 với 1,56% rồi vỡ ở 2,7 với **29,9%**. `3,8` mua **một bậc lưới** với giá **+9,2%** nợ.
  - 🐞 **Và việc tắt ngân sách để lại HAI hệ quả thật, cả hai đã sửa trong task này:**
    1. **`SO_VONG_TACH` 24 → 48.** Ca 22 người trùng khít dừng ở `3,7939` m, thiếu **6 mm**; đo lại cần **hai lượt** gọi `tachChen`. Nâng trần **không tốn gì** ở mốc trận thật vì vòng lặp `break` khi hết chen — và bảng vân tay khớp từng ký tự chứng điều đó.
    2. **`khongDayThuMonXaThem`.** Vòng cấm đông người đẩy thủ môn qua vạch một phần ba: **0,3247%** số mốc so với cổng **0,1%** của **AC-49.1** — một AC người dùng đã chốt, nên không được ghim lại. Hàm chỉ **lấy lại** một phần cú dời mà chính phép tách vừa thêm, nên nó **giảm** dịch chuyển chứ không tăng; đó là chỗ nó khác hẳn phép *"kẹp vị trí"* mà `kepDichThuMon` đã bác.
  - 📊 **Cái giá, ghim lại tường minh:** nợ mã[0] **458 → 1.579** (×3,45); trên 10 mã tổng tử số **4.480 → 16.465**. **Bốn** vế bật từ tử số 0 — AC-38.1(i), AC-38.2 cả hai chiều, AC-38.4(ngang) — và đó là mất mát thật, đã gọi tên ở `doCoHoc.test.ts`. Lề trợ lý nêu lại **23 → 24** m (AC-38.10 giao 25).
  - 📌 **Và nó dịch CẢ NĂM con số nền của US-40 + AC-41.6**, tất cả đúng chiều: AC-40.1 tỉ lệ trong dải `0,00023 → 0,3407` (**×1.480**); AC-40.2 `0 → 0,0871` (**từ rỗng**); AC-40.5 chênh ngang `−0,090 → +1,053` m và **1/20 → 20/20** nửa trận đúng dấu; AC-41.6 đứng im `72,24% → 59,82%`. ⚠️ AC-40.3 là vế **duy nhất** tốt đi xuống: `r` `0,92 → 0,665`, **vẫn đạt** ngưỡng 0,6 nhưng lề chỉ còn **0,065** — vế duy nhất mà lát 2 có thể làm vỡ.
  - AC: — (hạ tầng: trả AC-49.6 của spec 011 về đúng **theo cấu trúc** khi lát 1 đã được cắm)
  - Phụ thuộc: T864

- [x] **T847** — `oMucDich: Int8Array` vào `LoMoc`, **không nới `STRIDE`**; mục đích đi qua `MocDaDien`.
  - File: `src/engine/lienTuc/loMoc.ts`, `src/engine/lienTuc/loMoc.test.ts`, `src/engine/lienTuc/dienPha.ts`, `src/engine/lienTuc/dienPha.test.ts`, `src/engine/lienTuc/tranLienTuc.ts`
  - Cách làm: 22 ô mỗi mốc. `ghiMoc` nhận thêm mảng mục đích; `docMoc` trả nó ra. `MocDaDien` (`dienPha.ts:153`) nhận thêm `cacMucDich: readonly number[]` dài 22, và `dienPha.ts:221` **chỉ chuyển tiếp** nó vào `ghiMoc`; nhánh không có `thucTheCuaMoc` ghi 22 số **0** (`maMucDich['giu-vi-tri']`).
  - Xong khi: `soByteCuaLo` tăng đúng **2.640 byte** một lô (`120 × 22 × 1`), tức **+2,6%**; `STRIDE` vẫn là **8**; ném khi mảng mục đích khác 22 phần tử; `npx tsc --noEmit` xanh; `grep -c 'cacMucDich' src/engine/lienTuc/dienPha.ts` ≥ **1**.
  - 🐞 **Bản trước bỏ sót `dienPha.ts` — NƠI GỌI `ghiMoc` SẢN PHẨM DUY NHẤT** (`dienPha.ts:221`). `grep` cho 11 nơi gọi khác và **cả 11 đều trong `loMoc.test.ts`**. `MocDaDien` và `ThucTheCuaMoc` cũng sống ở file ấy, nên đổi chữ ký `ghiMoc` mà không liệt nó là làm `tsc` đỏ giữa task (**D175**).
  - 📌 **Vì sao đi qua `MocDaDien` chứ không qua một tham số thứ năm mà `dienPha.ts` tự suy:** chú thích của `nguoiGiuTaiMoc` đã nói trước luật ấy — *"File này không biết — và không được biết — điều đó… nên nó **hỏi** nơi gọi thay vì tự suy"*. Mục đích là **cùng một loại** thông tin: nó sống ở `tranLienTuc.ts`, không ở bố cục thời gian của một pha.
  - 📌 Nới `STRIDE` 8 → 9 tốn `120 × 26 × 4 =` **12.480 byte** (**+12,5%**) **và** bắt ba trọng tài cộng quả bóng mang một trường vô nghĩa (**D150**).
  - ✅ **Xong 2026-12-01, ở LÁT 1.** `soByteCuaLo` **100.800 → 103.440** byte (đúng **+2.640**, **+2,62%**); `STRIDE` vẫn **8**; ném khi mảng mục đích khác 22; `npx tsc --noEmit` sạch; bảng vân tay **772 dòng khớp từng ký tự** và 11 tỉ lệ nợ cơ học **không đổi** — tức mảng thứ ba không dời một kết cục nào.
  - 🐞 **Cạnh `T847 → T845` là THỨ TỰ THỪA, không một phụ thuộc thật** (**D187**). `T845` tạo `hanhDong.ts` và xuất `nhanhCuaHanhDong` + `doMaoHiem`; `T847` không chạm file ấy, không nêu một ký hiệu nào của nó, và mảng duy nhất nó đưa vào lô là **mục đích**, không hành động. Hai thứ nó thật sự cần đều đã xong từ lát 0–1: danh mục mã (`maMucDich`, T824) và mục đích từng người trong trạng thái trận (T828/T829). Nên nó kéo lên lát 1 được mà **không** kéo T845.
  - 📌 **Và `dienPha.test.ts` không vỡ một chỗ nào** — nó chưa từng gọi `dienChuoiRaMoc`. Nên nhánh *"không có `thucTheCuaMoc`"* (nhánh T706) **chưa có một phép kiểm nào ở bất cứ đâu** trước task này; nay có ba, gồm một ca ngược đòi ném khi mảng sai độ dài.
  - AC: AC-41.2 *(một phần — lô)*
  - Phụ thuộc: T829 *(**không** T845 — xem 🐞 trên)*

- [x] **T848** — `khoa_muc_dich` vào khối mỏng, `ma_muc_dich` vào `dinh_dang`, `PHIEN_BAN_TEP` **1 → 2**; sửa hai chú thích lạc hậu.
  - File: `src/engine/lienTuc/tepXuat.ts`, `src/engine/lienTuc/tepXuat.test.ts`, `src/engine/lienTuc/doCoHoc.test.ts`
  - Cách làm: một khoá tiêu đề **thứ ba** với **đúng 22 cột** nối **sau** khối 25 ô — **không** thêm khoá thứ tư vào `KHOA_NGUOI`. Hai chú thích ở `tepXuat.ts:157-160` và `:286-295` nói *"`muc_dich` là **US-40** của spec 009"* và *"tám loại trở lên"* — cả hai **sai**: spec chốt **US-41** và **bốn** mục đích.
  - Xong khi: `hang.length === 1 + 4 + 25×3 + 22 === 102` thành một phép kiểm; một phép kiểm khẳng định **ba ô trọng tài KHÔNG có mã mục đích**; `PHIEN_BAN_TEP` = **2**; `grep -c 'US-40 của spec 009' src/engine/lienTuc/tepXuat.ts` = **0**; **`npx tsc --noEmit` xanh**.
  - 🐞 **`khoa_muc_dich` là trường BẮT BUỘC, nên `doCoHoc.test.ts` KHÔNG BIÊN DỊCH ĐƯỢC nếu không sửa** (**D175**). `doCoHoc.test.ts:441` dựng `tepSach()` bằng một **object literal `TepXuat` đầy đủ**, nên một trường bắt buộc mới ở `KhoiMocMong` làm `tsc` đỏ. Sửa: `tepSach` khai `khoa_muc_dich` và `hangSach` nối **22 số 0**, để tệp giả **không nói sai về hình dạng của chính nó**.
  - 📌 **Đã kiểm, nên không phải đoán:** `doCoHoc.ts` tra cột **bằng tên** qua `khoa_nguoi.length` và **không** đọc `phien_ban`, **không** kiểm độ dài hàng tuyệt đối. Nên `PHIEN_BAN_TEP` 1 → 2 và 22 cột nối **sau** khối 25 ô **không** làm bộ đo sai — vỡ duy nhất là vỡ **kiểu**. Và phương án *"để `khoa_muc_dich` tuỳ chọn (`?`)"* bị loại: khi ấy một tệp v2 thiếu mục đích **không phân biệt được** với tệp v1 ở tầng kiểu, nên `tsc` thôi gác AC-41.2.
  - 📌 Khoá thứ tư của `KHOA_NGUOI` cấp mã mục đích cho **ba trọng tài**: **19.320 ô** không tra được về danh mục, nằm trong **chính tệp mà AC-45.6 dùng làm nguồn đo** — và đắt hơn **38.624 byte** (**D151**). `PHIEN_BAN_TEP` bump vì tệp xuất là **đường một chiều**, không có nút đấu lại để tước — khác `PHIEN_BAN_ENGINE_LIEN_TUC`, **không** bump (**D148**, **D162**).
  - ✅ **Xong 2026-12-01, ở LÁT 1 — và AC-41.2 ĐẠT qua khối mỏng.** Hàng mỏng **80 → 102** số (`1 + 4 + 25×3 + 22`, đúng con số D151 tính); `khoa_muc_dich` dài **22** trong khi `khoi_dau.o` dài **25**, nên ba ô trọng tài **không** có cột mục đích; `PHIEN_BAN_TEP = 2` được ghim bằng một phép kiểm **con số** (phép kiểm cũ so tệp với chính hằng số nên nó không gác gì); `grep -c 'US-40 của spec 009'` = **0**.
  - 📊 **AC-41.21 nửa MỤC ĐÍCH: đo trước và sau, cùng mẫu của bảng `tepXuat.test.ts`** (20 mã đầu `MAU_RONG`, ca xấu `Z0019XQ4B`): **5.358.685 → 5.642.305** byte, tức **+283.620** (**48,72% → 51,30%** của trần 11.000.000). D151 dự báo **+283.387** — lệch **233 byte**, 0,08%. ⚠️ Con số *"trước"* phải chốt **trước** T848, nên nó được đo ngay trong lượt này; không thế thì `T850` ở lát 4 chỉ còn một nửa phép đo. ⏳ Nửa **hành động** vẫn thuộc T849/T850.
  - 🐞 **`doMucDich.test.ts` KHÔNG có trong danh sách file trên, và nó vỡ HAI chỗ kiểu cộng HAI chỗ im lặng.** Nó dựng hai object literal `TepXuat`/`moc` đầy đủ (`tepSach`, phép đảo cột) và hai chỗ dựng `hang` bằng tay. Đây là lỗ **thứ ba** cùng loại với hai lỗ D175 và D186 đã bắt, và cùng một nguyên nhân: **một task đổi KIỂU công khai phải liệt MỌI file dựng kiểu ấy bằng literal**, không chỉ file nó định sửa logic. Bốn chỗ `hang` dựng tay thì `tsc` **không** bắt được (`hang` là `number[]`), nên chúng chỉ lộ ra khi một bộ đo đọc cột mới.
  - 🐞 **Và phép chia `soO` ở `doCoHoc.test.ts:954` vỡ bằng SỐ HỌC, không bằng kiểu:** `(80−1−4)/3 = 25` thành `(102−1−4)/3 = 32,33…`, không nguyên, nên vòng đảo cột đọc ngoài biên và dấu `!` che mất `undefined`. Sửa: trừ cả `khoa_muc_dich.length`.
  - AC: AC-41.2 · AC-41.21 *(nửa mục đích)*
  - Phụ thuộc: T847

- [x] **T830** — Vế đo cho năm AC nặng nhất của lát này.
  - File: `src/engine/lienTuc/doMucDich.ts`, `src/engine/lienTuc/doMucDich.test.ts`
  - Cách làm: thêm vế cho AC-41.1 (mỗi người đúng một mục đích), AC-41.3 (≥ 3 mục đích ở ≥ 80% mốc), AC-41.4 (≥ 2 nhóm hướng cách > 90° ở ≥ 70% cặp mốc, lọc vectơ > 0,2 m), AC-41.6 (tỉ lệ lượt có **tốc độ** `< NGUONG_DUNG_YEN = 0,3` m/s dưới **10%** — mẫu số theo **D168**, ngưỡng theo **D173**, người dùng chốt 2026-11-29; nền `T823` đo được **72,3130%**), AC-41.7 (việt vị < 20%), AC-41.14 (≥ 1 người kèm ở ≥ 90% mốc), AC-41.15 (khoảng cách **đơn điệu giảm**).
  - Xong khi: sáu vế xanh trên 10 mã; mỗi vế có `it` **⚠️ CHỐNG RỖNG** và một ca ngược; con số đo được ghi vào chú thích cạnh con số nền của spec (**1 → ?** cho AC-41.3, **0% → ?** cho AC-41.4, **99,6% → ?** cho AC-41.7).
  - ⚠️ AC-41.15 đo **tính đơn điệu**, **không** đo việc xuống dưới 2 m: `tachChen` đẩy mọi cặp về ≥ 2,0 m, và nhánh dưới 2 m **không được nhắm tới** (**D154**).
  - 🐞 **AC-41.6 đo được sau lát 1: báo số thật, không báo ước lượng.** Ước lượng của bản thiết kế là ≈46%; đo thật sau T829 là **68,4728%** (nền 72,3130%) — tức lát 1 chỉ bớt **3,84 điểm**, không 26 điểm. Người dùng đã chốt 2026-11-30 là **làm tiếp và đo thật ở đây**, nên task này là nơi con số ấy được nói ra, không phải nơi nó được đuổi.
  - ⚠️ **Và một con số của chính `doMucDich.test.ts` phải ghim lại kèm lý do:** `expect(moHo / luot).toBeLessThan(0.01)` nay thấy **1,3042%** (nền 0,8731%) ⇒ đỏ. Lý do có nghĩa chứ không phải hồi quy: khối mỏng **không có cột tốc độ** nên tốc độ suy từ hai mốc với `LE_TOC = 0,04` m/s, và nay **có chuyển động thật ở dải thấp** nên nhiều lượt rơi vào dải mờ hơn. Khoảng cách từ 68,47% tới 10% vẫn xa dải mờ **52 lần**, nên kết luận của AC-41.6 **không** bị phép làm tròn quyết định.
  - 🐞 **Vì sao phụ thuộc T823 chứ không chỉ T829:** `doMucDich.ts` do **T822** tạo và **T823** điền nền, mà bản trước không có **đường phụ thuộc nào** từ T830 về hai task ấy — nên đồ thị cho phép T830 chạy **trước khi file tồn tại**. T830 là task đo **đầu tiên** sau lát 0, nên một cạnh ở đây đưa cả bảy task đo về sau (`T835`, `T839`, `T843`, `T849`, `T851`, `T854`) vào đúng thứ tự. Lỗi này do phép kiểm `[P]` mới tìm ra, không phải `/analyze`.
  - 🐞 **DỰNG ĐƯỢC BA VẾ, KHÔNG BẢY — và chỗ chặn là một lỗ ở đồ thị phụ thuộc** (2026-12-01, **D186**). `AC-41.1`, `AC-41.3`, `AC-41.14` và `AC-41.15` đều là mệnh đề về **mục đích một người đang mang**, mà `tepXuat.ts:108` khai `KHOA_NGUOI = ['x','y','huong_nguoi']` — **không có cột mục đích**. Cột ấy là `khoa_muc_dich` của **D151**, và task làm nó là **T848** → **T847** → **T845**, cả ba ở **Phase 71 (lát 4)**. Task này khai phụ thuộc `T823, T829` và **không** khai T848, nên đồ thị cho phép nó chạy **trước khi dữ liệu nó đọc tồn tại**. ❗ Đây là lỗ **thứ hai cùng loại ở đúng task này** — lần trước là thiếu cạnh về T822/T823.
  - ✅ **Đã dựng và xanh:** `AC-41.4` và `AC-41.7` (hai vế đọc được từ `x`/`y`/`nguoi_giu`), cộng báo số thật của `AC-41.6`. `doMucDich.test.ts` **28/28 xanh**; `CAC_VE_MUC_DICH` 5 → **7**; mỗi vế mới có `it` **⚠️ CHỐNG RỖNG** với mẫu ghim bằng con số và **ba/hai ca ngược** ràng đúng ba con số của AC (90°, 0,2 m, và chữ *"vượt qua"*).
  - 📊 **AC-41.7 ĐẠT — AC đầu tiên của spec 009:** nền `99,6% →` **16,37%** (9.834 / 60.057 mốc, 10 mã), ngưỡng `< 20%`, lề **3,6 điểm**; vượt trung vị `10,3 →` **4,25 m**. `kepSauHangThu` (T826) là thứ trả nó. ⚠️ Lề mỏng, và `hinhKhoi` của lát 2 dời đúng cái đường việt vị ấy.
  - 📊 **AC-41.4 chưa đạt:** nền `0% →` **63,50%** (38.309 / 60.330 cặp mốc), ngưỡng `≥ 70%`, thiếu **6,5 điểm**. Cách đọc xấp xỉ bằng cung 45° cho **71,67%** — hai cách đọc **vắt qua** ngưỡng, nên con số bị gác là cái **chặt**. 🧮 Và nó cùng một vế với AC-41.6: trung bình chỉ **9,11 / 22** vectơ dài hơn 0,2 m.
  - 📊 **AC-41.6 báo số thật, không ước lượng:** **59,82%** trên 10 mã (ngưỡng ≤ 10%). Ước lượng của bản thiết kế là ≈46% và con số sau T829 một mình là 68,47%; **59,82%** là con số sau cả bốn task của lát 1.
  - ✅ **Xong 2026-12-01.** Người dùng chốt *"kéo lên lát 1"*, nên `T847` + `T848` đi vào Phase 68 và **bốn vế mục đích tách ra thành `T866`** — phạm vi T830 thu về đúng ba vế nó đo được từ `x`/`y`/`nguoi_giu`. Việc tách là một phép **chia phạm vi**, không một phép bỏ: cả bảy AC đều có phép kiểm, chỉ ở hai task.
  - AC: AC-41.4, AC-41.6, AC-41.7 · *(AC-41.1, AC-41.3, AC-41.14, AC-41.15 → **T866**)*
  - Phụ thuộc: T823, T829

- [x] **T866** — Bốn vế mục đích, đọc cột `khoa_muc_dich` mà `T848` vừa ghi.
  - File: `src/engine/lienTuc/doMucDich.ts`, `src/engine/lienTuc/doMucDich.test.ts`
  - ✅ **Xong 2026-12-01.** `doMucDich.test.ts` **41/41 xanh**; `CAC_VE_MUC_DICH` 7 → **11**; mỗi vế có `it` **⚠️ CHỐNG RỖNG** ghim mẫu bằng con số, cộng **tám** ca ngược.
  - ❗ **Task này tồn tại vì một lỗ ở đồ thị phụ thuộc, không vì một việc mới** (**D186**, **D187**). Bốn AC ấy là mệnh đề về **mục đích một người đang mang**, mà khối mỏng chỉ có `x`, `y`, `huong_nguoi` cho tới khi `T848` nối 22 cột mã vào.
  - 📌 **Mã được tra qua bảng của CHÍNH TỆP** (`tep.dinh_dang.ma_muc_dich`), không qua `maMucDich` của engine — nên phép đo kiểm luôn cả việc bảng ấy đầy đủ. Thứ **duy nhất** nhập từ engine là `MUC_DICH_THU_MON`, một **phân loại của spec** (*"thủ môn có danh mục riêng"*, mục 3.1), không một giá trị nằm trong tệp.
  - 📊 **Kết quả, 10 mã: HAI vế đạt, HAI vế đỏ vì HAI lý do khác hẳn nhau.**

    | AC | đo được | ngưỡng | |
    |---|---|---|---|
    | AC-41.1 lượt sai mục đích | **0 / 1.279.583** | 0 | ✅ **ĐẠT** |
    | AC-41.3 mốc có ≥ 3 mục đích | **100,00%** (trung bình **6,00** loại) | ≥ 80% | ✅ **ĐẠT** |
    | AC-41.14 mốc có người kèm | **70,63%** (42.418/60.057) | ≥ 90% | ❌ thiếu **19,4 điểm** |
    | AC-41.15 đoạn kèm đơn điệu | **49,23%** (797/1.619) | 100% | ❌ |

  - ⚠️ **AC-41.14 đỏ vì HAI ĐỊNH NGHĨA, không vì một hành vi thiếu — và chẩn đoán là một tỉ số BẰNG ĐÚNG 1.** Cả **17.639 / 17.639** mốc *"không ai kèm"* đều có người kèm ở **đội kia**. `chiaVaiChoHaiDoi` chia vai theo **`pha.doi`** (bên tổ chức pha của v6); bộ đo đọc *"đội có bóng"* theo **lần chạm gần nhất**, vì đó là thứ duy nhất tệp mang. Hai câu lệch ở **29,4%** số mốc. Sửa là đổi **hành vi**, nên nó **không** thuộc task này — xem **R83**.
  - ⚠️ **AC-41.15 đỏ vì PHÉP LÀM TRÒN tới ba phần tư.** 2.038/15.733 cặp mốc tăng khoảng cách (**12,95%**), nhưng **1.572 — 77,1%** tăng không quá `LE_DAI` = **0,01 m**, tức đúng ở độ phân giải hai chữ số của tệp. Cách đọc có lề cho **78,88%** đoạn đơn điệu. Phép kiểm **gác cách đọc chẵn** (ngưỡng của AC không có ngoặc nào cho một lề) và **báo** cách đọc kia.
  - 🧮 **AC-41.3 đạt vì AC-41.1 và AC-41.14 đạt — một định lý nhỏ, và nó được KIỂM chứ không khai.** Khi hai vế kia đúng, mỗi mốc **buộc** có ≥ 3 mã: hai thủ môn mang hai mục đích thủ môn **khác nhau**, cộng ít nhất một `kem-nguoi`. Nên `100%` là con số **ít sức phân biệt**, và không phép bơm nào làm đỏ **riêng** AC-41.3 — một `it` ngược chứng điều ấy.
  - 📊 **`doanDuoi2m = 0` trên cả 10 mã, và người kèm gần nhất cả trận là `3,7902` m** — tức **đúng sàn `SAN_GIAN_NGUOI = 3,8` m** mà `tachChen` thi hành. Nhánh *"cho tới khi dưới 2 m"* của AC-41.15 vì thế **không đạt được**, và AC thoả qua nhánh thứ hai của chính nó — *"hoặc cho tới khi bóng đổi chủ"* (**D154**, nay phải đọc với sàn 3,8 chứ 2,0).
  - 🐞 **Một lượt soát đối kháng (sáu chiều tìm, ba người bác mỗi phát hiện) tìm được SÁU lỗi sống, và bốn trong số đó đã sửa trong chính task này:**
    1. ❗ **Một "định lý" tôi viết là SAI.** Chú thích khai *"AC-41.3 không thể đỏ một mình vì AC-41.1 đòi hai mã thủ môn khác nhau"* — AC-41.1 **không** đòi thế; nó đòi mỗi thủ môn mang **một** mục đích **thuộc bảng thủ môn**. Cả hai thủ môn mang `giu-khung` thoả nó. Nay có một **phản ví dụ chạy được**: hai thủ môn mã 4, mọi cầu thủ sân mã 2 ⇒ AC-41.1 **xanh**, AC-41.14 **xanh**, AC-41.3 **ĐỎ**. Mệnh đề đúng còn lại yếu hơn một bậc: hai vế kia cho **≥ 2** mã, và mã thứ ba đến từ **`phanMucDich`** của engine chứ không từ spec.
    2. **AC-41.3 từng đếm một mã LẠC là "một mục đích khác nhau"**, nên một tệp hỏng **giúp** nó đạt trong khi làm AC-41.1 đỏ. Nay chỉ đếm mã tra được về bảng của chính tệp, và có một ca ngược bơm mã `99`.
    3. **Cổng độ dài hàng của `bangCot` chỉ kiểm `hang[0]`.** Một hàng ngắn ở **giữa** tệp lọt qua rồi đi ra ở `soTai` dưới dạng *"hàng thiếu cột 97"* — đúng cái thông điệp chú thích hứa sẽ tránh. Nay kiểm **mọi** hàng, cộng một ca ngược cắt hàng thứ 2.
    4. **Thông điệp vi phạm của AC-41.1 nay nêu CẢ HAI nguyên nhân** và in `oNguoiCoMat` — xem **R84**.
  - ⚠️ **Hai phát hiện còn lại cùng MỘT gốc nằm NGOÀI phạm vi, ghi thành R84:** `khoi_dau.o` là **một** ảnh chụp lúc hết trận, nhưng `doiHinhTrenSan` **dồn** chỉ số ô khi có thẻ đỏ (`continue` + `push`), nên ô rỗng là **ô CUỐI** của đội chứ không ô người bị đuổi, và nhãn của những ô sau đó **lệch một bậc** cho cả quãng trận trước thẻ. Nó có từ spec 007; sửa gốc là đổi hợp đồng tệp xuất, cần task riêng và cần người dùng chốt.
  - AC: AC-41.1, AC-41.3, AC-41.14, AC-41.15
  - Phụ thuộc: T848

- [x] **T831** — Chạy cả năm điều kiện RA, **báo số**, rồi **cho người dùng xem một trận**.
  - File: — (chạy và báo; không sửa file sản phẩm)
  - Xong khi: bộ kiểm xanh · vân tay 10 mã khớp từng ký tự · sáu con số nợ 007 **không tăng** · ba dây bẫy `batBienSaBan.test.ts` xanh · `git diff --stat` của ba file đường kết cục **rỗng**; và người dùng xem một trận rồi nói nó **khác** hay **chưa khác**.
  - 📌 Cho xem **ngay cuối lát 1**, không đợi Phase 73: **R77** là rủi ro không giảm được bằng máy, và tiền lệ đã có hai lần — *"11 cặp khiêu vũ"* (T814) và *"giật cục"* (T817) đều **xanh hết phép kiểm**.
  - 📊 **NĂM ĐIỀU KIỆN RA — CHẠY XONG, ĐẠT CẢ NĂM (2026-12-01, commit `b9ffaac`):**

    | # | điều kiện | đo được |
    |---|---|---|
    | 1 | bộ kiểm xanh | **90 file / 1.997 phép kiểm** · `tsc --noEmit` sạch |
    | 2 | vân tay 10 mã khớp từng ký tự | **773 dòng khớp, 0 lệch** (71/87/73/79/78/75/80/80/71/79) |
    | 3 | nợ cơ học 007 không tăng | cổng xanh ⚠️ **so với nền người dùng vừa cho ghim lại** |
    | 4 | ba dây bẫy `batBienSaBan.test.ts` | AC-49.1 · AC-49.2 · AC-46.5 · AC-49.6 (2D **và** sa bàn) xanh |
    | 5 | `git diff` ba file đường kết cục rỗng | `theLuc.ts`/`tran.ts`/`vung.ts` **không một dòng**; `sucManh.ts` **đúng hai dòng** |

  - ⚠️⚠️ **ĐIỀU KIỆN 3 ĐẠT SO VỚI NỀN MỚI, KHÔNG NỀN GỐC — không để chữ "đạt" che chuyện ấy.** `T865` và `T858` đẩy bảy rồi sáu trong 11 vế nợ lên, và người dùng **chốt nhận** sau khi xem số (**D185**, **D188**). Nên cổng *"không tệ đi"* nay canh một nền **cao hơn** nền trước lát 1. Câu đúng là: *"không tệ đi so với thứ người dùng đã chấp nhận"*, không phải *"nợ cơ học không tăng"*.
  - ✅ **Điều kiện 5 đạt tới TỪNG KÝ TỰ, đúng như R81 đòi:** diff của `sucManh.ts` là đúng `-function giaTriChiSo(` / `+export function giaTriChiSo(` — ngoại lệ **có tên** của **D172**, do `T859` sở hữu. Không một ngoại lệ thứ hai nào.
  - 📌 **Và một chỗ phải khai, dù nó KHÔNG vỡ điều kiện nào:** `T858` sửa `src/ui/viTriVe.test.ts` (+48/−1) — **file đầu tiên** trong `src/ui/**` mà spec 009 chạm tới. Danh sách *"không sửa"* của `plan.md` mục 2 nói **mã sản phẩm** trong `src/ui/**`, và đây là một **file kiểm**, nên điều kiện còn đúng theo chữ. Nhưng nó là một ngoại lệ **đáng nhìn**, nên nó được viết ra ở đây thay vì để ai đó phát hiện bằng `git log`.
  - ✅✅ **NỬA THỨ HAI ĐÃ XONG: người dùng xem và phán "KHÁC RỒI" (2026-12-02).** Trận được dựng ở `localhost:5173` với mã **`K7M2R9XQ4B`** — đúng mã[0] của `MA_TRAN_CO_DINH`, nên trận họ xem **chính là** trận mọi con số của lát 1 được đo trên — 20 phút, chế độ **liên tục**, góc nhìn **sa bàn** (xác nhận bằng `viewBox = 104,02352941176471 × 64`, đúng hằng `KHUNG_SA_BAN`, chứ không bằng nhãn nút).
  - 📌 **Ba chỗ được nói TRƯỚC khi họ xem, để lời phán không phải một lời phán thiếu tin:** người dẫn chạy tới một tâm vùng cách 26–31 m mà đoạn chỉ dài 2 giây (trông như chạy hụt); quả bóng **nằm chờ** trước khi có người tới dẫn; và đứng im vẫn còn **60,2%** số lượt — thứ mà **lát 3** (thể lực) và **lát 4** (hành động) mới trả.
  - ❗ **R77 vì thế đã được trả, và nó là rủi ro duy nhất của plan này mà máy không giảm được.** Hai tiền lệ *"11 cặp khiêu vũ"* (T814) và *"giật cục"* (T817) đều **xanh hết phép kiểm** mà người dùng xem vẫn thấy sai; lần này thì không.
  - 📌 **AC-41.5 và AC-41.20 đóng cùng task này:** AC-41.20 (*"sinh lại được dù mục đích chọn thưa hơn mốc"*) do **bảng vân tay 773 dòng khớp từng ký tự** chứng; AC-41.5 (*"đổi mục đích không làm nhảy bậc"*) do **cổng nợ cơ học** chứng — nó đo đúng gia tốc và cú quay giữa hai mốc, và nó xanh so với nền người dùng đã chốt.
  - AC: AC-41.5, AC-41.20
  - Phụ thuộc: T830, T858

---

## Phase 69 — Lát 2: khối có hình dạng và phản ứng mất bóng

- [ ] **T832** — `khoiDoiHinh.ts`: `hinhKhoi` đọc trạng thái, **thay cả hai bảng tỉ lệ** của `viTriMet.ts`.
  - File: `src/engine/lienTuc/khoiDoiHinh.ts` (**mới**), `src/engine/lienTuc/khoiDoiHinh.test.ts` (**mới**), `src/engine/lienTuc/viTriMet.ts`
  - Cách làm: trả `{ tamDoc, tamNgang, daiDoc, daiNgang }` — bốn đại lượng là **hàm của** bóng, quyền sở hữu, phút, hiệu số. Sửa `TI_LE_DAI_MET` và `TI_LE_COT_MET`; thay `choDungDoiHinhMet`.
  - Xong khi: dải dọc trong **30–40 m** và dải ngang trong **35–45 m** ở ≥ 70% mốc thoả điều kiện; tâm ngang là hàm **đơn điệu tăng** của `bong.y`.
  - ⚠️ **Đây là phép tính vì sao chỉ thay `phanDichCuaO` là không đủ** (**D165**): `TI_LE_DAI_MET × 105` cho tâm dải 10,5 / 36,75 / 68,25 / 94,5; trừ `LUI_VE_SAN_MINH = 6` còn 4,5 / 30,75 / 62,25 / 88,5, nên một 4-4-2 trải **57,75 m** — **vượt trần AC-40.1 44%**. Bề ngang `(0,78 − 0,22) × 68 =` **38,08 m** là một **hằng số**, nên AC-40.5 có hiệu đúng **0**.
  - ⚠️ `LUI_VE_SAN_MINH = 6` là con số **người dùng chốt bằng mắt** ngày 2026-11-26. Nếu mô hình mới làm nó vô nghĩa thì **nói ra và xin lại**, không gỡ lặng lẽ.
  - ⏳ **LÀM MỘT PHẦN 2026-12-02 — KHÔNG tick, vì một trong hai con số của "Xong khi" KHÔNG dựng được.** `khoiDoiHinh.ts` + `khoiDoiHinh.test.ts` (**25 phép kiểm, xanh hết**) đã dựng và đã cắm vào `tranLienTuc.ts`; `mucDich.ts` nhận thêm `kepDocTrongKhoi` (người dùng chốt mở rộng phạm vi, **D190**).

    | AC | nền sau lát 1 | **sau T832** | ngưỡng | |
    |---|---|---|---|---|
    | AC-40.2 dải ngang | 32,52 m · 8,52% | **39,94 m · 97,08%** | 35–45 m · ≥70% | ✅ **ĐẠT** |
    | AC-40.3 tương quan `r` | 0,6743–0,7702 | **0,8408–0,8949** | ≥ 0,6 | ✅ lề 0,074 → **0,241** |
    | AC-40.1 dải dọc | 47,26 m · 33,15% | **36,64 m · 51,86%** | 30–40 m · ≥70% | ❌ mean **vào giữa dải**, tỉ lệ ×1,56 |
    | AC-40.5 chênh ngang | +1,090 m | **+1,293 m** | ≥ 5 m | ❌ — việc của `T834` |

  - ❗❗ **AC-40.1 KHÔNG đạt được, và BẢY giả thuyết đã bị phép đo bác — xem R86.** Con số của *"Xong khi"* là `≥ 70%`; đo được `51,86%`. **Không hạ ngưỡng**, không khai đạt: `T835` sẽ ghim `51,86%` bằng một `expect` **nhỏ hơn** ngưỡng, đúng khuôn `T823`.
  - 🐞 **Thiết kế đầu của task này bị chính phép đo bác, và đó là phát hiện đáng tiền nhất ở đây.** Bản đầu chỉ đặt **chỗ đứng** vào hộp và để `dichTheoMucDich` nguyên vẹn. Nén `DAI_KHOI_DOC` từ `57,75` xuống `20` làm bề dọc **đo được** đi `59,79 → 46,33` m — độ dốc **−0,116 m trên mỗi mét hộp**, tức gần như không đòn bẩy **và sai dấu**. Chẩn đoán đọc được từ **cột mục đích** mà `T848` vừa dựng: đầu **sâu** của dải do `giu-vi-tri` giữ ở **82,29%** số mốc, đầu **cao** do `chay-cho-sau-lung` giữ ở **64,83%**, và cả hai nhắm ra **ngoài** hộp. Bỏ `giu-vi-tri` ra thì dải còn **16,32 m**.
  - 📌 **Trục ngang KHÔNG cần một phép kẹp nào** (`8,52% → 97,08%` chỉ bằng hộp) vì cả bốn đích ngang vốn đã quanh hộp. Sự bất đối xứng giữa hai trục là một **phép đo**, không một lựa chọn thiết kế.
  - ⚠️ **`LUI_VE_SAN_MINH` BỊ HẤP THỤ ở lớp chỗ đứng, và đây là câu trả lời cho cảnh báo ngay trên.** Phép chuẩn hoá ánh xạ hộp bao của mười người lên hộp, nên một phép **tịnh tiến đều** của cả 11 ô bị **triệt tiêu**. Nó **không** thành vô nghĩa: nó giữ nguyên việc của mình trong `lui-ve-giu-khoi` của `mucDich.ts`. Việc tách hai đội nay do `LUI_TAM_KHOI` làm, và **ba dây bẫy sa bàn của spec 011 (R80) XANH** — nên điều ấy **đo được** chứ không chỉ khai.
  - 🐞 **Và T832 làm VỠ hai thứ của spec 007, cả hai đã chữa — xem D191.** (1) **AC-38.10(c)**: trợ lý lệch `25,07` m, vượt chính con số `25` của AC. Đường mà **R85** đề ra — trần tốc độ riêng cho trợ lý — đã dựng (`× √2`, dẫn xuất đàng hoàng) và **đo ra mã chết**: con số y hệt đến từng chữ số, vì ở mẫu tệ nhất vận tốc trợ lý là **0,899 m/s**. Thứ chữa được là `BUOC_DOC_MOI_PHA` — giới hạn bước dọc của khối ở **một nửa** tốc độ người nhanh nhất. (2) **AC-38.6**: `2` mốc có quả bóng dẫn ở `6,4` m/s mà `nguoi_giu = -1`, vì chứng minh của `T858` giả định bước của chân `<= tran` còn `tachChen` dời người **tức thời**. Chữa bằng cách nới trần của quả bóng **chỉ ở** những mốc phải thế mới giữ tiếp xúc.
  - 📊 **BA HỆ QUẢ ở các vế KHÁC, cả ba đo được — hai tốt, một xấu.**
    - ✅ **AC-41.7 tốt lên**: mốc người cao nhất vượt hàng thủ `959 → 799` trên mã[0], tức `16,04% → 13,36%` — lề tới trần `20%` đi từ **3,96** lên **6,64** điểm. Phép kẹp dọc kéo người cao nhất về, nên nó trả thêm cho vế này dù được dựng cho AC-40.1.
    - ✅ **AC-41.15 tốt lên**: đoạn kèm đơn điệu `46,27% → 53,40%` trên 10 mã.
    - ❌ **AC-41.4 XẤU ĐI, và đây là cái giá mà AC-40.1 mua**: cặp mốc có hai nhóm hướng cách nhau trên 90° đi `63,50% → 53,11%`, **mất 10,4 điểm**. Nén bốn mục đích sân về cùng một đoạn `daiDoc` làm hai nhóm hướng ít cách nhau hơn — đúng chiều ngược với cả nội dung của US-41. 📌 Một an ủi: hai cách đọc **thôi vắt qua** ngưỡng (`53,11%` chặt và `62,08%` lỏng, trước là `63,50%` / `71,67%`), nên kết luận *"chưa đạt"* nay không lật được bằng một định nghĩa.
  - 🐞 **Và một vế của spec 007 MẤT MẪU: `AC-38.5(khống chế)` về 0, vào lại `VE_CHUA_CO_MAU`.** Nó rời danh sách ấy ở `T829` với **2 mẫu** — một mẫu do may. Mất nó không nói mô hình tệ hơn; nó nói vế ấy **chưa bao giờ** thật sự được đo, và một task sau phải **dựng mẫu** cho nó thay vì chờ may.
  - ⏳ **CÒN LẠI trong task này:** (a) `viTriMet.ts` **chưa** gỡ `TI_LE_DAI_MET` / `TI_LE_COT_MET` / `choDungDoiHinhMet` — chúng nay là **mã sản phẩm không ai gọi**, chỉ file kiểm của chính chúng còn dùng; (b) gỡ chúng làm **42 `expect` + 5 `import`** ở `viTriMet.test.ts` và `mucDich.test.ts` phải **viết lại** (không ghim lại) — xem bản kiểm kê ở lượt 2026-12-02; (c) `tamVungMet` **PHẢI GIỮ** (nhật ký đọc nó).
  - AC: AC-40.2, AC-40.3 *(đạt)* · AC-40.1 *(❌ 51,86% — **R86**)*
  - Phụ thuộc: T831

- [x] **T833** — `phanUngMatBong`: cửa sổ 3–5 giây sau khi mất bóng, **rút từ dòng 2**.
  - File: `src/engine/lienTuc/khoiDoiHinh.ts`, `src/engine/lienTuc/khoiDoiHinh.test.ts`
  - Cách làm: cửa sổ mở ở **biên chuỗi** (nơi v6 trả `mat-bong`); chọn `'ep-lai'` hoặc `'lui-ve'` từ `hatGiongMoc`. `'ep-lai'` ⇒ ≥ 2 người giảm khoảng cách tới người cầm bóng mới; `'lui-ve'` ⇒ tâm dọc khối lùi.
  - Xong khi: cả **hai** nhánh xuất hiện trên 10 mã (phép kiểm **chống rỗng**); việc đã chọn **đọc được** trong dữ liệu trận qua **chính cột mục đích** — **không thêm một cột nào**; số lần rút mỗi mốc vẫn dưới trần T821.
  - ✅ **Xong 2026-12-02.** `khoiDoiHinh.test.ts` **37/37 xanh**, `mucDich.test.ts` **47/47**. Cơ chế: cửa sổ mở ở **biên chuỗi** nơi `pha.kq.ketCuc === 'mat-bong'`, sống trong `TrangThaiLienTuc.matBong` qua ranh giới phút, dài `GIAY_CUA_SO_MAT_BONG = 4` giây — **trung điểm** của dải 3–5 mà AC nêu.
  - 📊 **CẢ HAI NHÁNH CÓ MẶT, đọc từ CHÍNH cột mục đích — không một cột nào được thêm.** Đo trên 10 mã / 60.340 mốc, mỗi mốc xét hai đội:

    | dấu hiệu | số mốc-đội |
    |---|---|
    | `'lui-ve'` — **0** ô kèm **và** ≥ 8 ô `lui-ve-giu-khoi` | **9.780** |
    | `'ep-lai'` — **≥ 2** ô kèm | **50.560** |

  - ✅ **Lần rút: đỉnh MỘT mốc = 1**, trần `RUT_MOI_MOC = 64`; cả trận **175** lần. **D164** dự báo *"~1 lần rút mỗi lần bóng đổi chủ"* — đúng, và 175 là số pha kết thúc bằng `mat-bong` trên ~297 pha.
  - ❗❗ **Và lần rút ấy ĐƯỢC ĐẾM, chứ không nằm ngoài trần — việc này cần một thay đổi hạ tầng.** `T833` rút ở **biên chuỗi** (trong `chiaVaiChoHaiDoi`), còn bộ đếm của `T821` sống trong `thucTheTaiMoc`. Hai nguồn riêng cho cùng một chỉ số mốc sẽ sinh **cùng một dãy số** (cùng hạt giống) nên chúng **trùng nhau**, và `soLanRut()` của nguồn này không biết nguồn kia đã rút. Chữa bằng **một nguồn dùng chung mỗi mốc** (`nguonCuaMoc`), và lần rút lấy ở **mốc đầu pha** chứ ở biên chuỗi — vì biên chuỗi có thể nằm ở **phút sau**, nơi `nguonCuaMoc` được dựng lại từ đầu.
  - 🧮 **CÁI GIÁ, và nó là một MÂU THUẪN CỦA SPEC chứ của mã.** `'lui-ve'` **tắt hẳn** phép kèm người — phải thế, vì nhánh phòng ngự vốn phát **cả** `kem-nguoi` **và** `lui-ve-giu-khoi`, nên hai nhánh chỉ phân biệt được nếu một mã **vắng hẳn**, tức mệnh đề (3) của AC-40.4 đòi điều ấy. Hệ quả: **AC-41.14** mất đúng những mốc ấy. Bất biến *"tỉ số bằng đúng 1"* mà `T866` dựng để chứng rằng *"engine LUÔN phát người kèm"* nay **vỡ** — `1 → 0,6014` trên 10 mã, và chẩn đoán tách thành hai phần đo được: **12.402** mốc có kèm ở **đội kia** (lệch định nghĩa, **R83**) và **9.780** mốc **không đội nào** kèm (cửa sổ `'lui-ve'`). ⚠️ AC-40.4 cho phép *"lùi về giữ khối"*; AC-41.14 đòi có người kèm ở **≥ 90%** số mốc. Mỗi cửa sổ là một quãng **hợp lệ** theo AC trước và **vi phạm** theo AC sau. **Chọn ngưỡng nào nhường là việc của người dùng** — `T835` phải đặt câu hỏi ấy với bảng đầy đủ, **không** tự chọn.
  - 📊 **Bốn vế khác cũng dịch, ba tốt một xấu:** AC-40.2 `97,08% → 97,46%`; AC-40.3 `r` `0,8408–0,8949 → 0,8577–0,9003`; AC-41.7 vượt `13,36% → 11,90%` (lề tới trần 20% nay **8,1 điểm**); còn AC-40.1 `51,85% → 49,41%` (xấu đi 2,4 điểm — cửa sổ lùi khối kéo dải dọc ra).
  - 📌 **`AC-41.3:soLoaiTrungBinh` rời khỏi ĐÚNG 6,00 xuống 5,8379**, vì đội trong cửa sổ `'lui-ve'` góp **hai** mã thay vì bốn. Mệnh đề của AC-41.3 **không dịch**: `tiLeDuMucDich` vẫn **đúng 1**, vì đội đang tấn công vẫn mang ba mã của nó.
  - 📈 **Nợ cơ học nêu lại lần thứ tư** (trong cùng lát): AC-38.1(i) 10 mã `3.092 → 3.195`, AC-38.1(ii) `430 → 486`, AC-38.4(lùi) `5/3.029 → 6/2.802`, hai vế AC-38.6 nhích nhẹ. Tổng mã[0] **vẫn dưới trần 2.400** mà T832 đã chốt, nên cổng tổng không phải nêu lại.
  - AC: AC-40.4 ✅
  - Phụ thuộc: T832

- [x] **T834** — Giãn khi có bóng, và lùi khối khi đang dẫn ở 15 phút cuối.
  - File: `src/engine/lienTuc/khoiDoiHinh.ts`, `src/engine/lienTuc/khoiDoiHinh.test.ts`
  - Cách làm: `hinhKhoi` nhận `coBong: boolean` — dải ngang khi có bóng = dải khi không có bóng **+ `GIAN_KHI_CO_BONG`** (≥ 5 m, một hằng ở **một** chỗ). Nhận `phut` và `hieuSoBanThang` — 15 phút cuối + đang dẫn ⇒ tâm dọc lùi ≥ `LUI_KHI_DAN = 3` m.
  - Xong khi: AC-40.5 đo đạt (chênh ≥ 5 m, trung bình cả trận); AC-40.16 đo đạt (chênh ≥ 3 m giữa hai cửa sổ 15 phút liền nhau).
  - ⚠️ *"15 phút cuối"* bắt đầu ở `tongPhutTran − 15`, tức phút **79–84** — **không phải 75**. Không trận nào dài 90 phút (đo 10 mã: **94–99**) — xem **D167**.
  - ✅ **Xong 2026-12-03.** Bộ kiểm **91 file / 2.048** phép kiểm xanh, `tsc` sạch. `khoiDoiHinh.test.ts` 37 → **46**. Hằng chốt: `DAI_KHOI_NGANG = 34`, `GIAN_KHI_CO_BONG = 16`, `LUI_KHI_DAN = 12`, `SO_PHUT_CUOI = 15`.
  - ✅ **AC-40.5 ĐẠT: chênh `+1,268 → +6,043` m, nhỏ nhất `5,176`, CẢ 20/20 đội qua ngưỡng 5 m.** Bộ đo sinh vi phạm **từng đội**, nên phép kiểm gác cả **min** chứ chỉ trung bình — một vế đạt bằng trung bình mà có đội vi phạm thì không đạt.
  - ❗❗ **VÀ NÓ ĐƯỢC MUA BẰNG AC-40.2: `0,9746 → 0,6456`. Người dùng chốt đánh đổi ngày 2026-12-03** sau khi xem bảng quét — xem **D193** và **R89**.
    🧮 Ghép nối đo được, không suy: hai đầu dải ngang của đội **phòng ngự** do những ô mang `kem-nguoi` giữ, mà người kèm đi theo **đối thủ** — tức theo cái hộp mà `GIAN_KHI_CO_BONG` vừa nới. Nên mọi phép nới cho AC-40.5 kéo phương sai của AC-40.2 ra, và **không điểm nào** trong không gian tham số xanh cả hai. `34/16` là điểm giữ AC-40.2 **cao nhất** trong các biến thể cho cả 20 đội qua.
    ⚠️ Ba đòn bẩy gỡ ghép nối đều bị phép đo bác: kẹp ngang `kem-nguoi` làm AC-40.2 **tệ hơn** (`0,666 → 0,594`); kẹp ngang ba mục đích kia là **mã chết** (số không đổi một chữ số — bằng chứng trực tiếp rằng hai đầu dải do người kèm giữ); dẫn `HE_SO_TAM_NGANG` từ bề của mốc làm hộp của đội có bóng **ra khỏi sân** (`69,6 > 68`).
  - ⏳ **AC-40.16: cơ chế xong và đo được, nhưng ngưỡng 3 m KHÔNG dựng được như một mệnh đề TỪNG MẪU — xem R88.** Độ dốc **0,47 m** mỗi mét `LUI_KHI_DAN`; ở `3` (con số task này đề) lùi trung bình **−0,53 m**, tức **sai dấu**; ở `12` là **+3,91 m**, qua ngưỡng. Nhưng dải từng mẫu là **−4,41 … +13,89** và chỉ **5/9** mẫu qua. Nguyên nhân là **định nghĩa phép đo**: tâm dọc khối theo quả bóng, nên hiệu hai cửa sổ chủ yếu đo **chỗ trận đấu diễn ra**. Và mẫu mỏng theo cấu trúc: chỉ **9/20** cặp đội-trận có một đội đang dẫn ở phút `tongPhut − 15`. `T835` phải **hỏi người dùng** cách đọc nào được gác, không tự chọn.
  - 📌 **Và con số 79–84 được KIỂM, không chỉ khai:** một `it` đòi biên cửa sổ bằng `tongPhut − 15 = 82` trên một trận 97 phút, rồi đòi phút **76** — biên nếu lấy 90 — **không** lùi. Lấy 90 làm mốc cho một cửa sổ dài **19–24** phút, tức hai cửa sổ của AC **chồng nhau**.
  - ✅ **Một tin tốt ngoài dự tính:** `AC-38.4(lùi)` **về lại 0 vi phạm** trên mã[0] — vế cuối cùng từng sạch, nay sạch lại, vì cú lùi khối cho người ta lùi **theo cả khối** thay vì giật về từng người. Bảng 10 mã vẫn `6/2.802`, nên đây không phải *"nợ cơ học đã trả"*.
  - 📈 Nợ cơ học nêu lại lần thứ năm: AC-38.1(i) mã[0] `319 → 364`, AC-38.1(ii) 10 mã `486 → 523`, AC-38.6(thời gian bay) `1.493/1.853 → 1.494/1.854`. Tổng mã[0] vẫn dưới trần **2.400**.
  - AC: AC-40.5 ✅ · AC-40.16 ⏳ *(cơ chế xong, ngưỡng không dựng được từng mẫu — **R88**)*
  - Phụ thuộc: T832

- [ ] **T835** — Vế đo cho sáu AC khối.
  - File: `src/engine/lienTuc/doMucDich.ts`, `src/engine/lienTuc/doMucDich.test.ts`
  - Xong khi: sáu vế xanh trên 10 mã, mỗi vế có `it` **⚠️ CHỐNG RỖNG** và một ca ngược; **AC-40.1 và AC-40.5 chuyển từ ❌ sang ✅** so với bảng nền của T823, và hai con số ấy ghi vào chú thích.
  - ⚠️ **AC-40.2 và AC-40.3 đạt sẵn trước spec này** (T823). Phép kiểm của chúng ở lại làm **dây bẫy chống hồi quy** — vì T832 thay chính cái hằng số đang làm AC-40.2 đạt.
  - ⏳ **BỘ ĐO XONG 2026-12-03, nhưng KHÔNG TICK: điều kiện ra đòi *"sáu vế xanh"* và BA vế đỏ.** `doMucDich.test.ts` **43 → 50** phép kiểm; `CAC_VE_MUC_DICH` **11 → 13**; `daiKhoi` trả thêm `tamDoc`. Bộ kiểm 91 file / **2.055** phép kiểm xanh, `tsc` sạch.

    | AC | đo được | ngưỡng | |
    |---|---|---|---|
    | AC-40.1 dải dọc trong 30–40 m | **48,08%** | ≥ 70% | ❌ **R86** |
    | AC-40.2 dải ngang trong 35–45 m | **64,56%** | ≥ 70% | ❌ **R89** |
    | AC-40.3 tương quan `r` | **0,8351–0,8916** | ≥ 0,6 | ✅ lề **0,235** |
    | AC-40.4 theo **vị trí** | **88,55%** (719/812) | 100% | ❌ |
    | AC-40.4 theo **cột mục đích** | **100%** (814 dấu/812 lần) | 100% | ✅ |
    | AC-40.5 chênh dải ngang | **+6,04 m** (nhỏ nhất `5,18`) | ≥ 5 m | ✅ **20/20** |
    | AC-40.16 lùi khối, **trung bình** | **+4,14 m** | ≥ 3 m | ✅ |
    | AC-40.16 lùi khối, **từng mẫu** | **5/9** | 9/9 | ❌ **R88** |

  - ✅ **Hai vế CUỐI của US-40 nay có bộ đo**, và cả hai đọc **thuần từ tệp** — kể cả tỉ số, dựng từ `nhat_ky` (`'ban_thang'`). Đó đúng triết lý **AC-45.6**: *kiểm được từ bên ngoài*, và nó giữ `doMucDich` là một **hàm thuần**, thứ cho phép bơm một tệp giả để dựng ca ngược.
  - 🐞 **Và phép tính phút đầu tiên của tôi SAI MỘT NỬA, phép đo bắt được (D194).** Mã[0] có `thoi_luong_phut = 94` nhưng chỉ số mốc chạy `0 … 5.639` trên **5.980** hàng — tức có hàng **trùng** chỉ số, và `5.639 / BUOC_MOI_PHUT` cho phút lớn nhất là **47**. Cả hai cửa sổ rỗng, vế báo `soMau = 0` — một vế **rỗng**, không một vế đạt. Nguyên nhân: `BUOC_MOI_PHUT = 120` là số **bước tích phân**, không số mốc được **ghi**. Tệp **không mang phút của từng hàng**, nên cửa sổ lấy theo **tỉ lệ hàng** — và sai số của phép ấy được đo: hai cửa sổ cho **954** và **955** hàng, lệch **0,1%**.
  - 🐞 **Một bẫy của chính bộ test ngược, và nó làm ca ngược đầu của tôi báo ĐẠT:** `doiCho` của `tepSach` hoán vị `y` của hai ô `j = 1` và `j = 2`, mà ô **12** — người cầm bóng của đội khách trong tệp giả — **chính là** `j = 1`. Để `doiCho` bật là cho **người cầm bóng tự dịch**, nên đủ hai người của đội kia *"lại gần"* anh ta mà không ai chạy một mét nào. Ca ngược phải tắt **cả** `dich` **và** `doiCho`.
  - ❗❗ **BA CÂU HỎI task này giao cho người dùng, không tự quyết:**
    1. **AC-40.1** đứng ở `48,08%` so với ngưỡng `70%` — bảy giả thuyết đã bị phép đo bác (**R86**).
    2. **AC-40.16** — gác *từng mẫu* (đỏ vĩnh viễn, nhiễu ±13 m trên 9 mẫu) hay *trung bình* (`4,14` m, xanh)? **R88**.
    3. **AC-40.4** — gác *vị trí* (`88,55%`) hay *cột mục đích* (`100%`)? Engine **luôn** chọn một trong hai; thứ không luôn kịp trong 5 giây là **hệ quả vị trí**.
    📌 Hai câu sau cùng một hình với **AC-41.4** và **AC-41.15**, và repo đã có khuôn: **gác cái chặt, báo cái lỏng**. T835 làm đúng khuôn ấy — nên ba vế hiện **đỏ** với con số đứng cạnh, chờ người dùng quyết có nới cách đọc hay không.
  - ⚠️ **Một câu của điều kiện ra đã HẾT HẠN hai lần:** *"AC-40.2 và AC-40.3 đạt sẵn trước spec này, phép kiểm của chúng ở lại làm dây bẫy chống hồi quy"*. `T823` bác nửa đầu (AC-40.2 đo `8,52%`, chưa bao giờ đạt sẵn); rồi `T832` đưa nó lên `97,46%` và `T834` đưa về `64,56%` để mua AC-40.5 — một đánh đổi người dùng chốt (**R89**).
  - ❗❗ **BA CÂU TRẢ LỜI, người dùng chốt ngày 2026-12-03 — xem D195:**
    1. **AC-40.4**: *"đóng băng trục dọc trong cửa sổ `'lui-ve'`"*. **Đã dựng, và phép đo BÁC nó**: `88,55% → 88,45%` — không một điểm nào — còn tổng vi phạm nợ cơ học mã[0] `2.400 → 2.405`, tức **vượt trần** T832 chốt. Đã **gỡ**, đúng tiền lệ `TRAN_TOC_DO_TRO_LY` của D191. 🧮 Nguyên nhân thật là một **lệch cửa sổ**: bộ đo khởi ở **lần chạm**, engine khởi ở **biên chuỗi**. Bảng chéo chỉ đúng chỗ: nhánh **ép-lại** `83,3%` (479/575), nhánh **lùi-về** `62,9%` (149/237).
    2. **AC-40.16**: *"đổi sang độ sâu so với bóng"*. ✅ **Trả rất nhiều**: mẫu từng cái `5/9 → **8/9**`, trung bình `4,14 → **7,57** m`, dải `−4,41…+13,89 → −1,36…+11,62`. Ngưỡng `3` m **không đổi** — thứ đổi là **đại lượng**, và nó được ghi ra mặt như D167 đã ghi cho *"trận 90 phút"*. ⚠️ Mẫu thứ chín vẫn âm (`−1,36` m) và **chưa chẩn đoán được**: giả thuyết *"mất thế dẫn giữa cửa sổ"* bị bác — phép lọc `danSuotCuaSo` loại **0** mẫu.
    3. **AC-40.1**: *"một task riêng"* → **T867**, và nó cũng trả AC-40.2 cùng phần lớn nợ cơ học.
  - AC: AC-40.3 ✅ · AC-40.5 ✅ · AC-40.16 ✅ *(trung bình `7,57` m; `8/9` từng mẫu — **R88**)* · AC-40.4 ❌ *(`88,45%` mệnh đề vị trí; `100%` mệnh đề đọc-được)* · AC-40.1 ❌ *(**R86** → **T867**)* · AC-40.2 ❌ *(**R89** → **T867**)*
  - Phụ thuộc: T833, T834

- [x] **T836** — Chạy năm điều kiện RA và báo số.
  - File: —
  - Xong khi: như T831, năm điều kiện đủ.
  - AC: —
  - Phụ thuộc: T835
  - ⏳ **NỬA MÁY XONG 2026-12-03 — năm điều kiện đạt cả năm. CÒN NỬA NGƯỜI (R77).**

    | | điều kiện | đo được |
    |---|---|---|
    | 1 | bộ kiểm | **91 file / 2.055** phép kiểm xanh · `tsc --noEmit` sạch |
    | 2 | vân tay 10 mã | **773 dòng, 0 lệch** (71/87/73/79/78/75/80/80/71/79) |
    | 3 | nợ cơ học 007 | cổng *"không tăng"* xanh |
    | 4 | dây bẫy sa bàn | AC-49.1 · AC-49.2 · AC-46.5 · AC-49.6 (2D **và** sa bàn) |
    | 5 | đường kết cục | **không một dòng** |

  - ✅ **Điều kiện 5 sạch hơn cả lát 1, và đó là con số đáng nhìn nhất:** `git diff ecbcd05..HEAD` trên `theLuc.ts`, `tran.ts`, `vung.ts`, `sucManh.ts`, `chuoiBong.ts`, `diemCauThu.ts` trả **rỗng**. Lát 1 còn phải khai một ngoại lệ có tên (hai dòng `export` của `sucManh.ts`, T859); lát 2 **không một ngoại lệ nào**. Mười một file đã đổi đều nằm trong `lienTuc/`, cộng **một** file kiểm ở `src/ui/` (`viTriVe.test.ts`) — cùng ngoại lệ đã khai ở lát 1.
  - ✅ **Điều kiện 2 nói một điều mạnh hơn "xanh":** lát 2 dời **vị trí** của 22 người ở mọi mốc — hình khối mới, phép kẹp đích, cửa sổ phản ứng, lùi khối — mà **không một dòng** dòng sự kiện nào đổi. Vân tay khớp **từng ký tự** với lát 1. Đó là bằng chứng cho giả định mục 10 của spec (*"vị trí không quyết định kết cục"*), đo chứ khai.
  - ⚠️ **Điều kiện 3 phải đọc đúng chữ: "không tệ đi so với NỀN ĐÃ NÊU LẠI", không "nợ cơ học không tăng".** Nền được nêu lại **năm lần** trong lát này (T832, T833, T834 ×2, và một lần nữa ở T834) và người dùng chốt nhận mỗi lần. So với nền **trước lát 2**: AC-38.1(i) 10 mã `1.375 → 3.195` (**×2,32**), AC-38.1(ii) `196 → 523` (**×2,67**). 📌 Và cổng còn **lề**: vài vế hiện nằm **dưới** nền đã ghim (AC-38.3(i) `2.656/297.797` so với nền `3.425/308.599`), vì `khongTang` chỉ nêu lại vế nào đỏ.
  - ✅ **R80 KHÔNG nổ.** Rủi ro ấy khai rằng mô hình chỗ đứng mới sẽ phá AC-49.6/AC-49.7 của spec 011 — hai AC người dùng đã **xem bằng mắt rồi phán đạt** — và rằng AC-40.1 *"đòi nén khối, tức đẩy đúng chiều xấu"*. Cả bốn dây bẫy xanh suốt lát, kể cả ở biến thể hộp hẹp nhất đã quét (`30/17`).
  - 📌 **Cổng AC-38.8 giữ lề 4,5 lần:** `4/8.933 = 0,0448%` so với trần `0,002`. Nó là cổng **tỉ lệ** mà người dùng chốt ở T832 thay cho ngoại lệ có tên, và đây là lần đầu nó được đọc sau ba task đổi hành vi.
  - 📌 **AC-45.11:** tệp xấu nhất `5.655.876` byte, **dư 48,6%** trần 11 MB (23 tình huống, 6.440 hàng mỏng). Lát 2 thêm `~13.571` byte so với T848 — và không một byte nào vào **khối mỏng**, vì lát này không thêm cột nào.
  - ❗❗ **BA VẾ ĐỎ mà năm điều kiện RA KHÔNG che, và chúng phải được nói cùng lúc với chữ "đạt":** AC-40.1 `48,08%` (**R86** → **T867**), AC-40.2 `64,56%` (**R89** → **T867**), AC-40.4 `88,45%` ở mệnh đề vị trí (lệch cửa sổ, **D195**). Năm điều kiện RA là **cổng hồi quy**, không phải bằng chứng rằng lát đã trả AC của nó.
  - ✅✅ **NỬA THỨ HAI ĐÃ XONG: người dùng xem và phán "KHÁC RỒI" (2026-12-03).** Trận mã **`K7M2R9XQ4B`** — đúng mã[0] của `MA_TRAN_CO_DINH`, nên trận họ xem **chính là** trận mọi con số của lát 2 được đo trên — chế độ **liên tục**, góc nhìn **sa bàn**, 11 người mỗi đội, **90 phút**.
  - 📌 **Góc nhìn xác nhận bằng HẰNG SỐ, không bằng nhãn nút:** `viewBox = 104,02352941176471 × 64`, đúng `KHUNG_SA_BAN` — cùng cách lát 1 đã làm.
  - 📌 **90 phút chứ 20 như lát 1, và đó là chủ ý:** ở 20 phút thì `tongPhut − 15` rơi vào phút **7**, nên đội nào dẫn sẽ ngồi sâu suốt ba phần tư trận — một **hiện vật của độ dài trận**, không của mô hình, và nó sẽ làm người xem phán sai vì một lý do sai.
  - ❗ **Ba chỗ được nói TRƯỚC khi xem**, để chúng không thành lời bào chữa sau: bề ngang khối đổi theo quyền sở hữu (34 m ↔ 50 m — chênh ấy **là** AC-40.5); đội vừa mất bóng có lúc **thôi kèm hẳn** 4 giây (cửa sổ `'lui-ve'`); đội đang dẫn **lùi 12 m** ở 15 phút cuối.
  - ⚠️ **Và một thứ tôi QUAN SÁT ĐƯỢC, nói ra trước khi họ phán:** qua ba khung ở các phút khác nhau, người của **cả hai** đội bó cụm quanh quả bóng khá chặt — sáu tám người một đám, vài người rời rạc ngoài. Nó khớp với AC-40.2 đang đỏ (**64,56%**, bề khối không bóng chỉ `34` m), tức có thể đúng là cái giá AC-40.5 mua, nay **nhìn thấy được**. Người dùng xem và vẫn phán *"khác rồi"* — nên cụm ấy **không** phải thứ làm họ thấy sai, và điều đó đáng ghi: nó phân biệt được cái **đo ra đỏ** với cái **nhìn ra sai**.
  - ✅ **R77 — rủi ro DUY NHẤT của plan này mà máy không giảm được — vì thế đã trả lần thứ hai.** Hai tiền lệ *"11 cặp khiêu vũ"* (T814) và *"giật cục"* (T817) đều xanh hết phép kiểm mà người dùng xem vẫn thấy sai; lát 1 và lát 2 thì không.

---

- [ ] **T867** — ❗ **ĐƯA PHÉP GIÃN VÀO ĐÍCH: `tachChen` thôi dời người tức thời.**
  - File: `src/engine/lienTuc/coHoc.ts`, `src/engine/lienTuc/tranLienTuc.ts`, cộng mọi file kiểm ghim con số tuyệt đối
  - Cách làm: thay cú dời sau phép bước bằng một **thành phần của đích** — mỗi người nhận một đích đã cộng phần đẩy, rồi `buocCoHoc` đi tới đó dưới trần tốc độ và trần gia tốc như mọi chuyển động khác. `tachChen` còn lại nhiều nhất một lưới cuối cho ca chồng tuyệt đối.
  - Xong khi: `AC-38.1(i)` và `AC-38.1(ii)` về **0** trên mã[0] *(chúng **định nghĩa** là dịch chuyển vượt trần, nên một mô hình không dời tức thời không sinh được chúng)*; `AC-40.1` và `AC-40.2` được **đo lại** và báo số; cổng `AC-38.8` ở lớp vẽ được **đo lại** và `GOC_LECH_TACH_CHEN` được xem lại.
  - ❗❗ **MỘT THAY ĐỔI, BA MÓN NỢ — và đó là lý do nó đáng một task riêng chứ một dòng trong lát sau.** Cả ba đo **cùng một đại lượng**: khoảng cách giữa **đích** và **vị trí**.
    1. **AC-40.1** (`48,08%` / `70%`) và **AC-40.2** (`64,56%` / `70%`) đỏ vì **phương sai**, không vì mean — mean của cả hai nằm đúng giữa dải. Phương sai ấy là khoảng người ta bị đẩy ra khỏi hộp **sau** khi đích đã được tính.
    2. **Nợ cơ học của spec 007**: `AC-38.1` và `AC-38.2` **là** mệnh đề *"dịch chuyển vượt trần"*. Chú thích của `doCoHoc.test.ts` đã viết từ đầu: *"nợ tồn tại vì phép tách dịch chuyển tức thời"*.
    3. **Cổng AC-38.8 ở lớp vẽ**: `GOC_LECH_TACH_CHEN = 30` tồn tại **chỉ** để chịu phép tách, và chú thích của nó ra luật rằng lề ấy không nới được nữa. `T832` đã phải đổi nó sang một cổng tỉ lệ.
  - ⚠️ **GIÁ, nói trước: nó dời MỌI con số đã ghim.** Bảng vân tay 10 mã không đổi (vị trí không vào bản ghi trận), nhưng `NEN_MOT_MA`, `NEN_10_MA`, bảng nền `doMucDich.test.ts`, ba dây bẫy sa bàn và cổng AC-38.8 đều phải đo lại. Đó là một lượt ghim lại **lớn hơn** cả T832 cộng T834.
  - 📌 **D185 đã khoanh đường này từ 2026-12-01**, và T832 cộng T835 cho nó **hai** bằng chứng độc lập nữa: bảy giả thuyết của AC-40.1 bị bác (**R86**), và ba đòn bẩy gỡ ghép nối AC-40.2 ↔ AC-40.5 cũng bị bác (**R89**). Người dùng chốt làm nó thành một task riêng ngày 2026-12-03.
  - AC: AC-40.1, AC-40.2 *(và nợ `AC-38.1`/`AC-38.2` của spec 007)*
  - Phụ thuộc: T836

---

## Phase 70 — Lát 3: thể lực cơ học và trần tốc độ theo chỉ số

> Lát này là **lần đầu chỉ số tốc độ do người dùng nhập ảnh hưởng tới chuyển động** ở chế độ
> liên tục — tức lần đầu giá trị cốt lõi ở hiến pháp mục 1 (*"kết quả phản ánh chiến thuật và
> chỉ số do người dùng nhập"*) đúng ở **tầng vị trí**.

- [ ] **T837** — `theLucCoHoc.ts`: thể lực cơ học, hệ số tốc độ, sàn tốc độ.
  - File: `src/engine/lienTuc/theLucCoHoc.ts` (**mới**), `src/engine/lienTuc/theLucCoHoc.test.ts` (**mới**)
  - Cách làm: `THE_LUC_CO_HOC_DAY = 100` (dùng lại đúng con số `THE_LUC_DAY` của v6); `theLucSauMotMoc(theLuc, quangDuongMoc, thoiTiet)` chỉ **trừ**; `heSoTocDoTheoTheLuc` **liên tục** (dốc tuyến tính quanh ngưỡng 60), kẹp dưới sao cho trần ≥ `SAN_TOC_DO = 4`.
  - Xong khi: phép kiểm quét mọi mốc của 10 mã, **không mốc nào** thể lực tăng (AC-40.7); mốc đầu trận bằng 100 (AC-40.6); thể lực < 60 ⇒ hệ số **0,9** (AC-40.8); trần **không bao giờ** dưới 4 m/s và **không bao giờ** âm hay 0 (AC-40.13).
  - 📌 `SAN_TOC_DO = 4` lấy neo từ `TOC_DO_LUI_TOI_DA = 4` của spec 007 — **một con số, một chỗ**. ⚠️ **Cường độ ở đây là một đại lượng TỨC THỜI dẫn xuất** (tốc độ mốc này chia trần của chính người ấy): **không** có bậc cường độ, **không** có phân bổ phần trăm — đó là tài sản của **spec 010**.
  - AC: AC-40.6, AC-40.7, AC-40.8, AC-40.9, AC-40.13
  - Phụ thuộc: T836

- [ ] **T838** — Cắm `tocDoToiDa(chiSoTocDo) × heSoTocDoTheoTheLuc` vào `buocCoHoc` — **lần đầu `tocDoToiDa` được mã sản phẩm gọi**.
  - File: `src/engine/lienTuc/tranLienTuc.ts`, `src/engine/lienTuc/tranLienTuc.test.ts`
  - Cách làm: thay `TRAN_TOC_DO_TUYET_DOI` (9, dùng chung cho **mọi** người) bằng trần theo chỉ số **nhân** hệ số thể lực. **Không đổi một công thức nào** trong `coHoc.ts`.
  - Xong khi: `grep -rn 'tocDoToiDa' src --include=*.ts | grep -v '\.test\.'` cho **≥ 2** dòng (định nghĩa cộng nơi gọi); hai cầu thủ chỉ số tốc độ khác nhau **đi khác quãng** trên cùng mã trận; `max|Δtrần|` giữa hai mốc liên tiếp ≤ **1 m/s** (AC-40.9).
  - 📌 `tocDoToiDa` có từ spec 007, có test riêng, và **chưa một dòng mã sản phẩm nào gọi** — đúng khuôn `kepDichThuMon` trước T813. ✅ **AC-40.9 đạt theo cấu trúc**: bậc lớn nhất AC-40.8 sinh được là `8,6 × 0,10 =` **0,86 m/s**, dưới trần 1 m/s. Phép kiểm ở lại làm dây bẫy.
  - AC: AC-40.8, AC-40.9
  - Phụ thuộc: T837

- [ ] **T839** — `quangDuongCongDon`, và dải 9–12 km / 5–6 km.
  - File: `src/engine/lienTuc/theLucCoHoc.ts`, `src/engine/lienTuc/theLucCoHoc.test.ts`, `src/engine/lienTuc/tranLienTuc.ts`, `src/engine/lienTuc/doMucDich.ts`, `src/engine/lienTuc/doMucDich.test.ts`
  - Cách làm: tích quãng đường theo mốc vào `TrangThaiLienTuc.nguoi`; nuôi `theLucSauMotMoc`.
  - Xong khi: `quangDuongCongDon` có phép kiểm **hàm thuần** riêng ở `theLucCoHoc.test.ts` (cộng dồn đúng, không bao giờ giảm, ca ngược cho quãng âm); quãng đường của mỗi người đá trọn trận trong **9–12 km** và của thủ môn trong **5–6 km**, đo trên 10 mã ở `doMucDich.test.ts`.
  - 🐞 **Bản trước liệt BA file sản phẩm và KHÔNG MỘT file test nào** — vỡ chính cổng ở `plan.md` mục 7 (*"không task nào ở đây xong mà không có test"*) và hiến pháp mục 4. `quangDuongCongDon` là một **hàm thuần mới**, nên nó thuộc **tầng một** của bảng 7.1, không được gộp vào `T843` ở tầng hai (**D176**).
  - ⚠️ Đo trên **trận đủ độ dài** (`tongPhutTran`, thực tế 94–99 phút), **không** trên *"đúng 90 phút"* — tập ấy **rỗng** (**D167**). 📌 Đây là bài **hiệu chỉnh**, không phải bài cấu trúc: 10 km trên 90 phút là trung bình **1,85 m/s**. Nếu dải không ra thì **hỏi người dùng** (**R70**) — và nhớ rằng AC-40.10 tự mang một ⏳ nói dải ấy là **hàm của** phân bổ cường độ mà spec 010 sở hữu.
  - AC: AC-40.10, AC-40.11
  - Phụ thuộc: T838

- [ ] **T840** [P] — `chonViTriThuMon`: khả năng chọn vị trí **suy từ ba chỉ số thủ môn thật sự có**.
  - File: `src/engine/lienTuc/mucDich.ts`, `src/engine/lienTuc/mucDich.test.ts`
  - Cách làm: công thức ở `plan.md` mục 4.5 — `0,45 · phan-xa + 0,35 · bat-bong + 0,20 · quyet-doan`, chuẩn hoá từ dải **1..20** đúng khuôn `sucManh.ts:86`, đọc chỉ số qua `giaTriChiSo` mà **T859** vừa xuất. Đích của `giu-khung` nội suy giữa tâm vạch vôi và **`diemChanGocSut`** — định nghĩa đủ để dựng ở `plan.md` mục 4.5 (**D174**): điểm trên **phân giác của góc (cột gần — bóng — cột xa)**, cách tâm vạch vôi đúng `SAU_VONG_CAM = 16,5` m, và bằng chính vị trí bóng khi bóng gần hơn thế. Đi tiếp qua `kepDichThuMon`.
  - Xong khi: hai thủ môn chỉ số khác nhau, cùng tình huống ⇒ **hai điểm khác nhau**; **không thêm một ô nhập nào** (`git diff --stat src/domain` rỗng); `diemChanGocSut` **không dùng một hằng số mới nào** (chỉ `Y_COT_GAN`, `Y_COT_XA`, `SAU_VONG_CAM`, `TAM_Y` của `hinhHocSan.ts`); thủ môn hồ sơ khuyết cho `chonViTri = 0` ⇒ **đứng trên vạch vôi**.
  - ❗ **AC-30.7 của spec 005 phải được ĐO LẠI, không được cho là còn đúng.** `chonViTri = 1` đẩy thủ môn ra **16,5 m** khỏi vạch vôi, và `kepDichThuMon` **không chặn** điều đó — hộp của nó là **35 m** (`MOT_PHAN_BA_SAN`). Báo số, và nếu AC-30.7 đỏ thì **dừng và hỏi người dùng** (**D174**).
  - ⚠️ **KHÔNG dùng `doc-tinh-huong` như ví dụ của AC nêu**: thủ môn **không điền** chỉ số ấy (`attributes.ts:42-51`), nên nó rơi về giá trị lui và làm **mọi thủ môn giống nhau** — tức AC-40.17 tự đỏ (**D156**).
  - AC: AC-40.17
  - Phụ thuộc: T837, T859

- [ ] **T841** — `chanThuongTaiMoc`: chấn thương là một trạng thái **cơ học**, **không** rời sân, **không** sinh sự kiện.
  - File: `src/engine/lienTuc/theLucCoHoc.ts`, `src/engine/lienTuc/theLucCoHoc.test.ts`, `src/engine/lienTuc/tranLienTuc.ts`
  - Cách làm: rút từ **dòng 2**; xác suất đặt sao cho trung bình **0–1** mỗi trận. Người bị chấn thương **vẫn nằm trong `trenSan`** của v6; chỉ `theLucCoHoc` sụt mạnh.
  - Xong khi: trung bình trên ≥ 20 mã trong **0–1** (AC-40.14); hồ sơ cầu thủ **không đổi một trường nào** trước/sau trận, so **từng trường** (AC-40.15); `grep -c "'chan-thuong'" src/engine/suKien.ts` = **0**; bảng vân tay T819 khớp từng ký tự.
  - ⚠️ **Cái giá, nói thẳng:** đây là chấn thương **không ai được nghỉ** — người bị chấn thương đi khập khiễng tới hết trận trừ khi người dùng tự thay anh ta ra. Yếu hơn nghĩa thông thường, nhưng hai AC chỉ đòi đúng hai điều, và cả hai đạt. Thêm một dòng sự kiện là **vỡ lời hứa 🔒** (**D155**, **D163**).
  - AC: AC-40.14, AC-40.15
  - 📌 **Vì sao phụ thuộc T839 và vì sao mất dấu `[P]`:** task này chạm `theLucCoHoc.ts` **và** `tranLienTuc.ts`, và task trước nó chạm **cả hai** file ấy (**D176**). Cặp này lọt qua hai lượt kiểm trước vì phép kiểm chỉ so các task **liền số**.
  - Phụ thuộc: T839

- [ ] **T842** — Thời tiết nóng ăn vào thể lực.
  - File: `src/engine/lienTuc/theLucCoHoc.ts`, `src/engine/lienTuc/theLucCoHoc.test.ts`
  - Cách làm: `HE_SO_THOI_TIET_THE_LUC` cho `'nong'` trong **1,10–1,20**. Phép kiểm **giữ `maTran` rồi thay `dieuKien` bằng tay** khi dựng `TrangThaiLienTuc`.
  - Xong khi: thể lực trung bình của 22 người ở cuối trận giảm nhanh hơn **10–20%** ở `'nong'` so với `'am'`.
  - ⚠️ *"Thời tiết mát"* **không có trong danh mục** (`'nong' | 'kho' | 'am' | 'mua' | 'mua-to'`) — **D166** đọc nó là `'am'`, và đó là một **định nghĩa của plan**, không của spec. Và `dieuKienTuMaTran` là **hàm thuần** không nhận tuỳ chọn, nên *"cùng mã trận với hai thời tiết"* không dựng được qua đường thường.
  - AC: AC-40.18
  - Phụ thuộc: T841 — **không phải `[P]` với T841**: cả hai chạm `theLucCoHoc.ts`

- [ ] **T843** — Vế đo cho mười AC thể lực, cộng năm điều kiện RA.
  - File: `src/engine/lienTuc/doMucDich.ts`, `src/engine/lienTuc/doMucDich.test.ts`
  - Xong khi: mười vế xanh trên 10 mã (AC-40.6→40.11, 40.13, 40.14, 40.17, 40.18), mỗi vế có `it` **⚠️ CHỐNG RỖNG** và một ca ngược; năm điều kiện RA đủ và **báo số**.
  - AC: AC-40.6, AC-40.7, AC-40.8, AC-40.9, AC-40.10, AC-40.11, AC-40.13, AC-40.14, AC-40.17, AC-40.18
  - Phụ thuộc: T839, T840, T841, T842

---

## Phase 71 — Lát 4: hành động, bốn nhánh, và tệp xuất

> ❗ **`T847` và `T848` ĐÃ CHUYỂN SANG PHASE 68** ngày 2026-12-01 (người dùng chốt) — xem ghi chú
> ở đầu file và **D187**. Lát này vì thế **không còn** việc đưa mục đích vào lô và vào khối mỏng;
> nó còn `hanh_dong`, bốn nhánh, và dạng **chuỗi** của `muc_dich` ở khung dày (`T849`).

- [ ] **T844** — `hanhDong.ts`: danh mục hành động, cộng `hanhDongCuaPha`.
  - File: `src/engine/lienTuc/hanhDong.ts` (**mới**), `src/engine/lienTuc/hanhDong.test.ts` (**mới**)
  - Cách làm: `HanhDongNguoi` gồm năm hành động sân cộng thủ môn và phòng ngự. `hanhDongCuaPha` là một phép **gọi tên** quyết định v6 đã ra (`LoaiHanhDong`), nên nó **không thể** đổi kết cục.
  - Xong khi: **mọi** `LoaiHanhDong` của v6 có ảnh (tập đóng, `tsc` bắt được thiếu); `dut-diem` **gộp** cả sút lẫn đánh đầu — ghi vào chú thích rằng dữ liệu trận của spec 007 **đã có** một trạng thái đánh đầu riêng, nên chỗ tách đã sẵn và việc gộp là một **lựa chọn**.
  - AC: AC-41.8
  - Phụ thuộc: T843

- [ ] **T845** — `nhanhCuaHanhDong` bốn nhánh, cộng `doMaoHiem`.
  - File: `src/engine/lienTuc/hanhDong.ts`, `src/engine/lienTuc/hanhDong.test.ts`
  - Cách làm: bảng ánh xạ ở `plan.md` mục 4.5 — `sut`/`re-bong`/`tat-canh` là **1:1**, chỉ `chuyen` mơ hồ và nó tách theo **lợi tiến** với ngưỡng `NGUONG_TIEN_NEN × (1 − doMaoHiem)`. `doMaoHiem = 0,60 · nhan-quan + 0,40 · quyet-doan`, chuẩn hoá từ dải 1..20.
  - Xong khi: **cả bốn** nhánh xuất hiện ít nhất một lần trên một trận đầy đủ (AC-41.13, phép kiểm **chống rỗng**); hai cầu thủ cùng tình huống nhưng `doMaoHiem` khác nhau ⇒ **hai nhánh khác nhau** ở ≥ 1 tình huống, **trong khi hành động v6 vẫn y nguyên** (AC-41.22); **không thêm một ô nhập nào**.
  - ⚠️ **Chỉ số *"bình tĩnh"* mà ví dụ của AC-41.22 nêu KHÔNG TỒN TẠI** trong 18 mã của repo (**D157**).
  - AC: AC-41.12, AC-41.13, AC-41.22
  - Phụ thuộc: T844, T859 — `doMaoHiem` đọc chỉ số qua **cùng một** `giaTriChiSo` như `chonViTriThuMon`, nên đường lui `CHI_SO_MIN` chỉ có **một** chỗ (**D172**)

- [ ] **T846** — `nguoiDonDuongChuyen`: **suy** người đón từ `pha.gan`, **không rút một lần nào**.
  - File: `src/engine/lienTuc/hanhDong.ts`, `src/engine/lienTuc/mucDich.ts`, `src/engine/lienTuc/hanhDong.test.ts`
  - Cách làm: `pha.gan.nguoiChuyen` đã nêu **một id cho mỗi bước** `chuyen`/`re-bong`, cộng `nguoiKetThuc`. Người đón chạy tới `doanBong.den`.
  - Xong khi: **đúng một** đồng đội giảm khoảng cách tới điểm bóng sẽ tới, và anh ta trong **3 m** của điểm ấy khi bóng tới (AC-41.11); một phép kiểm **ghim đẳng thức chỉ số** giữa `nguoiChuyen[k]` và `cacHanhDong[k]`, đúng khuôn phép kiểm đang canh `oCuaNguoiTrenSan` vs `oCuaNguoiGiu`.
  - AC: AC-41.11
  - Phụ thuộc: T845 — **không phải `[P]` với T845**: cả hai chạm `hanhDong.ts`

- [ ] **T849** — Điền `hanh_dong` và `muc_dich` của **khung dày**, cộng một vế canh hai dạng mã hoá **khớp nhau**.
  - File: `src/engine/lienTuc/tepXuat.ts`, `src/engine/lienTuc/doMucDich.ts`, `src/engine/lienTuc/tepXuat.test.ts`
  - Cách làm: hai khoá ấy **đã có** và đang `null`; điền chúng bằng **mã định danh chữ**. Thêm một vế: ở mọi mốc có cả hai dạng, **mã số tra qua `ma_muc_dich` phải ra đúng chuỗi của khung dày**.
  - Xong khi: `grep -c 'muc_dich: null' src/engine/lienTuc/tepXuat.ts` = **0**; vế canh hai dạng xanh và có **ca ngược bơm được** (sửa một mã số rồi đòi vi phạm); hình dạng *"đúng tám khoá mỗi `cau_thu`"* của mục 15 **còn nguyên**.
  - AC: AC-41.2, AC-41.8
  - Phụ thuộc: T848

- [ ] **T850** — Đo kích thước tệp xuất, **báo số trước và sau**.
  - File: `src/engine/lienTuc/tepXuat.test.ts`
  - Cách làm: `soByteCuaChuoi(chuoiTep(tep))` đã có từ T744/T745.
  - Xong khi: bảng ở `tepXuat.test.ts:42` có thêm cột **sau spec 009**; ca xấu dưới **11.000.000 byte**; chênh lệch thật so với dự kiến được ghi vào chú thích.
  - ✅ **NỬA MỤC ĐÍCH ĐÃ ĐO XONG Ở `T848`** (2026-12-01, lát 1 — người dùng chốt kéo lên): **5.358.685 → 5.642.305** byte, **48,72% → 51,30%** của trần, tức **+283.620**. Dự báo của D151 là **+283.387** — lệch **233 byte**, **0,08%**. Bảng đã có trong `tepXuat.test.ts`. ⚠️ Con số *"dự kiến 5.332.957 → 5.616.344"* mà bản trước của dòng này khai nay **lạc hậu**: nền đo ngày 2026-11-27, còn lát 1 tự nó đẩy ca xấu lên **5.358.685** trước khi một cột nào được thêm.
  - ⏳ **Task này còn lại NỬA HÀNH ĐỘNG**: `hanh_dong` cùng `muc_dich` dạng chuỗi của khung dày (`T849`). Khối **dày** mới là chỗ co giãn — kích thước đi theo **số tình huống**, không theo số hàng mỏng — nên con số của nửa ấy không suy ra được từ nửa này.
  - 📌 **Kết luận một câu để khỏi tranh luận:** mục đích ở mọi mốc tốn **2,58 điểm phần trăm** của một ngưỡng còn dư **48,9 điểm**. Không có vấn đề kích thước nào để giải.
  - AC: AC-41.21
  - Phụ thuộc: T849

- [ ] **T851** — Vế đo cho chín AC hành động, cộng năm điều kiện RA.
  - File: `src/engine/lienTuc/doMucDich.ts`, `src/engine/lienTuc/doMucDich.test.ts`
  - Cách làm: thêm vế cho AC-41.2 (mã mục đích ở **mọi** hàng mỏng), AC-41.8, AC-41.9 (người dẫn bóng cách bóng < 2 m ở mọi mốc pha dẫn), AC-41.10 (khoảng cách người chuyền–bóng **tăng đơn điệu** trong quãng bay), AC-41.11, AC-41.12, AC-41.13, AC-41.22.
  - Xong khi: tám vế xanh trên 10 mã, mỗi vế có `it` **⚠️ CHỐNG RỖNG** và một ca ngược; năm điều kiện RA đủ và **báo số**.
  - 📌 **AC-41.10** đã đúng từ T816 (`TAM_CHAM_BONG = 1,0` và `giuThucSu`); vế của nó chỉ là **dây bẫy**, không sửa hành vi. ⚠️ **AC-41.9 thì KHÔNG** — bản trước của dòng này gộp nó vào cùng câu, và đó là **tàn dư** của lỗi mà **D170** đã sửa: hành vi ấy do **`T858`** dựng, và vế ở đây chỉ **đo** nó.
  - AC: AC-41.2, AC-41.8, AC-41.9, AC-41.10, AC-41.11, AC-41.12, AC-41.13, AC-41.22
  - Phụ thuộc: T846, T850

---

## Phase 72 — Lát 5: đo và báo số ngân sách, rồi hỏi

- [ ] **T852** — Đo thời gian một trận liên tục sau spec 009, đối chiếu **3.000 ms**, ghi vào plan.
  - File: `specs/009-player-intent-tactics/plan.md`
  - Cách làm: đo trên **10 mã**, **TRONG `vitest`** (không `vite-node`), **máy rảnh**, một lượt làm nóng **không tính**, `process.hrtime.bigint()`. Nền: **104,48 ms** trung bình (93,93–127,39), đo lại 2026-11-29.
  - ⚠️ **Công cụ đo là một phần của con số, và điều này đã làm hai lời bác sai trong một ngày.** Cùng mã: `vitest` cho **104,48 ms**, `vite-node` cho **173,38 ms** — lệch **×1,66** (`dungTepXuat` lệch **×2,80**). Và một lượt đo chạy song song với mười agent cho **~2,5 giây**, lệch 24 lần. Nên nền ghi kèm **cả công cụ cả điều kiện máy**, và task này so bằng **cùng cả hai**. 📌 Con số **110,84 ms** của bản trước **ĐÚNG** — nó đo trong `vitest`; một lượt `/implement` từng khai nó sai và lời khai ấy đã bị bác.
  - Xong khi: bảng **Nền đo** của `plan.md` có thêm cột **sau spec 009**, **kèm tên công cụ đo**; chênh lệch so với dự báo (**≈ 117 ms** sau khi **D161** cắt 29,6 ms) được ghi ra, kể cả khi nó tệ hơn dự báo.
  - ⚠️ **AC-41.19 cắt 0,00 ms** (**D153**) — nó ở lại vì nó **đúng về nghĩa**, không vì nó tiết kiệm. Trần nay là **3.000 ms** (**D178**, người dùng chốt 2026-11-29), nên chỉ một con số vượt **3.000** mới là câu hỏi cho người dùng. Dự báo dư **25,6 lần**, nhưng con số đã dư **không miễn cho việc đo**.
  - AC: — (yêu cầu phi chức năng ở `spec.md` mục 7)
  - Phụ thuộc: T851

- [x] **T853** — ✅ Câu hỏi **10.4** đã được trả lời **trước** lát 5: người dùng chốt **2026-11-29** rằng ngân sách của chế độ liên tục là **3.000 ms**, không phải 78,95 ms.
  - File: `specs/009-player-intent-tactics/plan.md`
  - Đã làm: `/implement` tìm ra rằng **tiền đề** của câu hỏi sai — `spec.md` so chế độ liên tục với ngân sách của **mùa giải**. Mùa giải chạy **v6**: đo được **8,13 ms** ⇒ 380 trận mất **3,1 giây**, dư **9,7 lần**. Người dùng chốt: chế độ liên tục lấy trần **3.000 ms**. 📌 Tiền đề ấy sai **không cần phép đo nào** để bác — phép đo chỉ cho biết lề rộng bao nhiêu.
  - Xong khi: mục 10.4 của `plan.md` chuyển từ `- [ ]` sang `- [x]` kèm **ngày người dùng chốt**.
  - ✅ **Xong 2026-11-29.** Mục 10.4 của `plan.md` đã `- [x]` kèm ngày; **D178** ghi quyết định cùng ba con số cũ bị bác; `spec.md` mục 7, DoD và nhật ký **Lượt sáu** đã sửa theo.
  - 📌 Task này **không chặn** gì: T852 đo và báo số dù câu hỏi được trả lời thế nào. 📌 Nó xong **sớm hơn phase của nó** vì phép đo ở lát 0 vô tình trả lời nó — ghi `[x]` tại chỗ thay vì dời task, đúng tiền lệ `T857`/`T858`.
  - AC: —
  - Phụ thuộc: T852

---

## Phase 73 — Lát 6: người dùng xem và phán

- [ ] **T854** — Kiểm **chín trường hợp biên** ở `spec.md` mục 6.
  - File: `src/engine/lienTuc/doMucDich.test.ts`, `src/engine/lienTuc/mucDich.test.ts`
  - Cách làm: một phép kiểm cho mỗi hàng — không ai ở vị trí nhận bóng; đội còn 9–10 người; thủ môn cầm bóng (AC-30.7 của spec 005 còn đúng); bóng chết; hai người cùng nhắm một khoảng trống; thể lực chạm đáy; trận 20 phút; thay người + thẻ đỏ + bóng chết cùng một phút; mã trận đã lưu trước spec này.
  - Xong khi: chín phép kiểm xanh; hàng *"mã trận đã lưu trước spec này"* kiểm bằng cách khẳng định `PHIEN_BAN_ENGINE_LIEN_TUC` **vẫn là 101** và `lyDoKhongDauLai` trả `null` cho một trận lưu trước.
  - AC: — (trường hợp biên; Definition of Done mục 2)
  - Phụ thuộc: T853

- [ ] **T855** — **Người dùng tự xem một trận trọn vẹn và phán** rằng bốn câu họ nói ở `spec.md` mục 1 không còn đúng.
  - File: — (không code)
  - Cách làm: mở một trận ở chế độ liên tục, xem trọn, ở **cả** sân 2D và sa bàn. Năm việc cần nhìn: một cầu thủ không cầm bóng suốt một phút — anh ta đi vì một lý do không; tiền đạo còn đứng sau lưng hàng thủ cả trận không; hai người cạnh nhau có lúc nào đi hai hướng khác nhau không; phút 80 có ai chạy chậm hơn rõ rệt không; và trận có còn giật cục không.
  - Xong khi: người dùng nói **bốn câu kia không còn đúng** — hoặc nói rõ câu nào còn đúng, và câu ấy thành một task mới **sau khi cập nhật plan**.
  - 📌 Đây là lớp kiểm **không thay được bằng máy**, và tiền lệ đã có hai lần: *"11 cặp khiêu vũ"* (T814) và *"giật cục"* (T817) đều **xanh hết phép kiểm**.
  - AC: — (Definition of Done mục cuối)
  - Phụ thuộc: T854

- [ ] **T856** — Đi qua **toàn bộ 36 AC** của `spec.md`, tick từng mục, và tick Definition of Done.
  - File: `specs/009-player-intent-tactics/spec.md`
  - Xong khi: 36 ô `- [ ]` của mục 4 thành `- [x]`, **mỗi ô kèm tên phép kiểm** đã chứng minh nó; tám mục Definition of Done ở mục 8 được tick hoặc **nói rõ vì sao chưa**.
  - ⚠️ **Không ô nào được tick vì một hàm tồn tại.** Đó là lỗi đã bắt được **bốn** lần trong dự án này (AC-49.6, AC-49.7, T782, AC-37.6): tick trên **sự tồn tại** của một hàm chứ không trên **hành vi** của nó. Mỗi tick phải trỏ vào một phép kiểm **đo đúng con số AC nói**.
  - AC: cả 36
  - Phụ thuộc: T855

---

## Bảng phủ AC

**36 / 36 AC có ít nhất một task.** Cột *"đo ở"* là task sở hữu **phép đo**, không phải task
dựng hành vi — vì **P5** đòi một phép kiểm cho mỗi con số, và một AC không có phép đo là một AC
chưa xong dù hành vi đã có.

| AC | Dựng ở | Đo ở |
|---|---|---|
| AC-40.1 | T832 | T823 *(nền)*, T835 |
| AC-40.2 | T832 | T823 *(nền — **đạt sẵn**)*, T835 |
| AC-40.3 | T832 | T823 *(nền — **đạt sẵn**)*, T835 |
| AC-40.4 | T833 | T835 |
| AC-40.5 | T834 | T823 *(nền)*, T835 |
| AC-40.6 | T837 | T843 |
| AC-40.7 | T837 | T843 |
| AC-40.8 | T837, T838 | T843 |
| AC-40.9 | T837, T838 | T843 *(**đạt sẵn** — dây bẫy)* |
| AC-40.10 | T839 | T843 |
| AC-40.11 | T839 | T843 |
| AC-40.13 | T837 | T843 |
| AC-40.14 | T841 | T843 |
| AC-40.15 | T841 | T841 |
| AC-40.16 | T834 | T835 |
| AC-40.17 | T840 | T843 |
| AC-40.18 | T842 | T843 |
| AC-41.1 | T824, T827, T847, T848 | **T866** |
| AC-41.2 | T847, T848 *(✅ **đạt** — khối mỏng mang mã ở **mọi** mốc)*, T849 *(dạng chuỗi, khung dày)* | **T848**, T851 |
| AC-41.3 | T827, T848 | **T866** |
| AC-41.4 | T826 | T830 |
| AC-41.5 | T829 | T831 |
| AC-41.6 | T826 | T823 *(nền)*, T830 |
| AC-41.7 | T825, T826 | T830 |
| AC-41.8 | T844, T849 | T851 |
| AC-41.9 | **T858** ✅ *(D188 — bóng không được phát trong đoạn dẫn; nó nằm chờ rồi đi theo chân)* | **T858**, T851 |
| AC-41.10 | *(đã đúng từ T816)* | T851 |
| AC-41.11 | T846 | T851 |
| AC-41.12 | T845 | T851 |
| AC-41.13 | T845 | T851 |
| AC-41.14 | T827, T848 | **T866** *(⚠️ 70,63% — lệch ĐỊNH NGHĨA `pha.doi` ↔ lần chạm gần nhất, xem **R83**)* |
| AC-41.15 | T828, T829, T848 *(T827 dựng cơ chế `oKem`, nhưng AC là tính chất của CHUỗI MốC)* | **T866** *(⚠️ 49,23% chẵn / 78,88% có lề)* |
| AC-41.19 | T828 | T828 |
| AC-41.20 | T828 | T831 |
| AC-41.21 | T848 *(nửa **mục đích**: 5.358.685 → 5.642.305 byte)*, T850 *(nửa **hành động**)* | T848, T850 |
| AC-41.22 | T845 | T851 |

> **AC-40.12 không có trong bảng, và đó là đúng.** Nội dung của nó chuyển sang **spec đầu tiên
> sở hữu huấn luyện viên máy** ngày **2026-11-28** — v6 không có thay người do máy, nên AC ấy đo
> trên một tập rỗng. Số `AC-40.12` coi như **đã cấp** và không được dùng lại. Xem Non-goals và
> Nhật ký làm rõ của `spec.md`, cùng `plan.md` mục 10.3.

---

## Ghi chú thực thi

- **Không tạo file nào ngoài danh sách trên.** Phát sinh thêm → **dừng, cập nhật plan/tasks
  trước**. `/analyze` đã làm đúng việc ấy **hai** lần trước khi một dòng code nào chạy: ngày
  **2026-11-28** nó tìm ra ba chỗ chặn (`spec.md` mục 8 cùng `plan.md` cùng file này được sửa),
  và ngày **2026-11-29** nó tìm ra sáu chỗ HIGH — năm trong sáu là loại **chặn `/implement` giữa
  phase**, và cả sáu nằm ở `plan.md`/`tasks.md`, **không** ở `spec.md`. Sáu file mới của spec này là: `mucDich.ts`, `khoiDoiHinh.ts`, `theLucCoHoc.ts`,
  `hanhDong.ts`, `doMucDich.ts`, `vanTayLienTuc.test.ts` — cộng file test của từng cái.
- **Năm điều kiện RA chung chạy ở MỌI phase**, không chỉ phase cuối. Cái chúng bắt là một **rò
  rỉ**, và rò rỉ vào sớm thì sửa rẻ.
- **Ba file là đường kết cục và không được sửa một dòng:** `src/engine/tran.ts`,
  `src/engine/theLuc.ts`, `src/engine/sucManh.ts`. Một dòng sửa ở đó là một task phải lùi.
  ⚠️ **Ngoại lệ duy nhất của cả spec:** `T859` thêm từ khoá `export` vào `function giaTriChiSo`
  (`sucManh.ts:66`) — sau khi loại hai dòng đầu tệp `---`/`+++`, diff đúng **hai** dòng `+`/`-`,
  và dòng `+` bằng dòng `-` cộng đúng bảy ký tự `export `. Cần một ngoại lệ **thứ hai** thì **dừng và hỏi người dùng** (**D172**, **R81**).
- **Mỗi phép đo tỉ lệ đi kèm một `it` ⚠️ CHỐNG RỖNG**, và mỗi vế mới có **một ca ngược**. Bốn
  AC của spec này đo *"ở ít nhất 70% số mốc **thoả điều kiện**"* — nếu phép lọc không bao giờ
  thoả thì `0/0` và phép kiểm **xanh mà không đo gì** (**R74**).
- **Mỗi `it` chạy 10 mã trận phải khai `timeout` riêng** — nhưng như một **lời tuyên bố về giá**, không như cái phanh: một `it` **đồng bộ** không bao giờ tự đỏ vì hết giờ (`coHoc.test.ts:798-805`, **D160**). Thứ canh giá là **con số ms trong chú thích** cộng `--reporter=verbose`. Repo **không** đặt `testTimeout`, nên
  mặc định là **5.000 ms** và 10 mã tốn **≈ 3,3 giây** — sát. Thiếu nó là một phép kiểm đỏ **vì
  hết giờ**, không vì sai.
- **Tên test mang mã AC và mã task**, tên `it` là một mệnh đề tiếng Việt khẳng định hành vi.
- **Mỗi task xong là một commit**, thông điệp nêu rõ task nào (hiến pháp mục 4).
- Chạy **`/analyze`** trước khi `/implement`. Còn CRITICAL thì **không** được `/implement`.
