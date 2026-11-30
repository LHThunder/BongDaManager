import { DAI_SAN, RONG_SAN, trongSan, type BenSan } from '../hinhHocSan'
/*
  Cơ học của một cơ thể người (T710, quyết định D123 và D129).

  Module này trả lời đúng một câu ở lát đầu tiên: **một cầu thủ chạy nhanh nhất
  được bao nhiêu**. Các lát sau của Phase 54 thêm kẹp gia tốc, cổng quay và
  tích phân Euler vào cùng file này.

  ⚠️ HÀM DƯỚI ĐÂY KHÔNG ĐỌC SỨC BỀN CỦA CẦU THỦ, VÀ ĐÓ LÀ CHỦ Ý.

  Phương án bị loại ở D129 là `tranRieng = (6,5 + …) × heSo(sucBen)`, cho sàn
  tụt về 3,87 m/s khi một người đã cạn. Hai lý do loại, cả hai đo được:

  - Nó nhập **sức bền × tốc độ** vào một hàm, mà việc ấy là yêu cầu của
    **spec 009**, không phải spec này. Trộn sớm thì spec 009 phải gỡ ra.
  - Sàn 3,87 m/s nằm **dưới** ngưỡng 6 m/s mà **AC-38.8** canh, nên cuối trận
    có thể **không còn mẫu nào** rơi vào vùng AC ấy đo — một AC xanh vì rỗng.
    Sàn 6,4 > 6 bảo đảm **mọi** cầu thủ đều vào được vùng ấy.

  Điều kiện ra của T710 vì thế là một phép grep: file này không được chứa một
  đường nào đọc chỉ số sức bền.
*/

/**
 * Tốc độ tối đa của cầu thủ yếu nhất (chỉ số 1), tính bằng **m/s**.
 *
 * Chọn **6,4** chứ không thấp hơn vì **AC-38.8** chỉ ràng những pha trên
 * **6 m/s**: sàn phải nằm trên ngưỡng ấy thì mọi cầu thủ mới có mặt trong tập
 * mà AC đó đo.
 */
export const TOC_DO_TOI_DA_THAP = 6.4

/**
 * Tốc độ tối đa của cầu thủ nhanh nhất (chỉ số 20), tính bằng **m/s**.
 *
 * Chọn **8,6** chứ không phải 9,0 để chừa lề **4,4%** dưới trần tuyệt đối.
 * Phép kiểm cơ học đo tốc độ bằng `Δquãng / Δt` trên tệp xuất, nên ghim sát
 * trần sẽ làm nó đỏ vì **làm tròn** chứ không vì mô hình sai — nhất là khi
 * lưới mốc dày lên 0,5 giây.
 */
export const TOC_DO_TOI_DA_CAO = 8.6

/**
 * Trần tốc độ tuyệt đối của **AC-38.1**, tính bằng m/s.
 *
 * ⚠️ Đây là **chỗ duy nhất** con số 9 của AC-38.1 tồn tại trong mã nguồn. Mọi
 * phép kẹp và mọi phép kiểm phải đọc hằng số này; viết lại số 9 ở chỗ khác là
 * dựng nguồn sự thật thứ hai, và hai nguồn ấy sẽ lệch nhau ở lần sửa sau.
 */
export const TRAN_TOC_DO_TUYET_DOI = 9

/** Chỉ số cầu thủ chạy từ 1 tới 20; chỉ số chưa điền coi như trung bình. */
const CHI_SO_MIN = 1
const CHI_SO_MAX = 20
const CHI_SO_MAC_DINH = 10

/**
 * Tốc độ tối đa của một cầu thủ theo **chỉ số Tốc độ** của anh ta, bằng m/s.
 *
 * Nội suy tuyến tính từ `TOC_DO_TOI_DA_THAP` ở chỉ số 1 tới
 * `TOC_DO_TOI_DA_CAO` ở chỉ số 20. Chỉ số ngoài dải bị kẹp vào dải; chỉ số
 * chưa điền coi như **10**, cho **7,442 m/s**.
 *
 * Nhận `number | undefined` chứ không nhận hồ sơ cầu thủ: lấy chỉ số từ hồ sơ
 * cần một hàm còn **chưa được export** ở lớp sức mạnh, và export nó chỉ để
 * dùng ở đây là kéo theo một ràng buộc không cần thiết. Khuôn tham số này đã
 * có tiền lệ trong repo nên nó không mở ra hình dạng mới nào.
 *
 * Chỉ số chưa điền là **đường lui an toàn**, không phải trường hợp thường gặp:
 * một cầu thủ thiếu chỉ số đã bị AC-5.7 chặn khỏi đội hình từ trước.
 */
export function tocDoToiDa(chiSoTocDo: number | undefined): number {
  const chiSo = chiSoTocDo ?? CHI_SO_MAC_DINH
  const tiLe =
    (Math.min(Math.max(chiSo, CHI_SO_MIN), CHI_SO_MAX) - CHI_SO_MIN) /
    (CHI_SO_MAX - CHI_SO_MIN)
  return TOC_DO_TOI_DA_THAP + tiLe * (TOC_DO_TOI_DA_CAO - TOC_DO_TOI_DA_THAP)
}

/*
  ====================================================================
  KẸP VECTOR, CỔNG QUAY BA BĂNG, VÀ TÍCH PHÂN EULER (T711, D123).
  ====================================================================

  Nguyên tắc của D123: **chặn bằng cấu trúc, ở tầng ý định**. `buocCoHoc`
  kẹp gia tốc, góc quay và tốc độ **trước** khi tích phân, nên AC-38.2 và
  AC-38.3 đúng vì không có đường nào vi phạm được — chứ không phải vì một
  phép kiểm đi tìm hằng số rồi sửa khi đỏ.

  Phương án bị loại: để engine tự do rồi ĐO bằng phép kiểm. Nó biến tám AC
  cơ học thành tám cuộc đi tìm hằng số, và mỗi lần engine đổi thì đo lại —
  đúng cái giá spec 006 đã trả ba lần.

  Tích phân **Euler tiến với vận tốc MỚI**: `x' = x + v' · dt`. Nhờ vậy
  `(x' − x) / dt ≡ v'` đúng tuyệt đối, nên phép kiểm đo tốc độ trên tệp
  xuất bằng Δquãng/Δt đọc ra **đúng** con số engine đã kẹp, không lệch một
  phần nghìn nào.
*/

/**
 * Gia tốc tối đa, m/s². **AC-38.2 cho 6; ở đây 5,2.**
 *
 * Lề 13,3% là cố ý. Phép kiểm cơ học đo gia tốc bằng hiệu hai tốc độ, mà mỗi
 * tốc độ lại đo bằng Δquãng/Δt — hai lần làm tròn chồng lên nhau. Ghim đúng 6
 * thì phép kiểm đỏ vì **làm tròn** chứ không vì mô hình sai.
 */
export const GIA_TOC_TOI_DA = 5.2

/**
 * Trần **tăng tốc** mà AC-38.2 phát biểu, m/s² — khác trần của mô hình.
 *
 * ⚠️ **Hai con số, hai việc, và trộn chúng là một lớp lỗi thật.** `GIA_TOC_TOI_DA`
 * (5,2) là chỗ mô hình **nhắm tới**; con số dưới đây là chỗ **AC cấm vượt**. Lề
 * 13,3% giữa chúng tồn tại vì phép đo gia tốc chồng hai lần làm tròn — và vì
 * hai cổng cuối của `buocCoHoc` cắt tốc độ **sau** phép kẹp, nên `|Δv|` của một
 * bước có thể nhỉnh hơn `a × dt` (đo được 7,2047 ở T731).
 *
 * `doCoHoc` của **T742** đo trên tệp xuất phải so với con số của **AC**, không
 * với con số của mô hình: đo trên tệp là đo thứ người ngoài kiểm được.
 */
export const TRAN_GIA_TOC_AC_38_2 = 6

/** Giảm tốc tối đa, m/s². **AC-38.2 cho 8; ở đây 7,2**, cùng lý lẽ lề. */
export const GIAM_TOC_TOI_DA = 7.2

/** Trần **giảm tốc** mà AC-38.2 phát biểu, m/s² — mô hình nhắm 7,2 dưới nó. */
export const TRAN_GIAM_TOC_AC_38_2 = 8

/** Dưới tốc độ này, người ta xoay người tự do — kể cả quay ngoắt 180°. */
export const NGUONG_BANG_CHAM = 3.0

/** Trên tốc độ này, góc quay bị trần `TOC_QUAY_NHANH` mỗi giây. */
export const NGUONG_BANG_NHANH = 6.0

/** Góc quay tối đa một bước ở băng giữa, độ. Dưới 90° **theo cấu trúc**. */
export const GOC_QUAY_BANG_GIUA = 85

/** Trần tốc độ quay ở băng nhanh, **độ mỗi giây**. */
export const TOC_QUAY_NHANH = 30

/** Quay quá góc này thì mất tốc độ — AC-38.3 vế (ii) đo từ 45°. */
/**
 * Quãng nhỏ nhất để một phép đo **góc** còn có nghĩa, mét — con số của AC-38.3.
 *
 * ⚠️ **Dời từ `doCoHoc.ts` sang đây ở T862**, vì nó nay là đầu vào của
 * **engine** chứ không chỉ của phép đo: `nganSachTach` cần nó để biết khi nào
 * vế góc của AC-38.3 **lấy mẫu**. `doCoHoc.ts` nhập lại và **xuất lại** nó, nên
 * mọi nơi gọi cũ không đổi một dòng — và không có nguồn sự thật thứ hai.
 *
 * Góc của một vector ngắn thì vô định: hai toạ độ lệch 0,005 m trên một bước
 * dài 0,02 m cho một hướng gần như ngẫu nhiên. Mọi bước ngắn hơn bị **bỏ khỏi
 * mẫu** của vế góc, và số mẫu được ghi nên chỗ bỏ ấy không ẩn đi được.
 */
export const QUANG_TOI_THIEU_GOC = 1

/** Tỉ lệ tốc độ còn lại mà AC-38.3 vế (ii) cho phép. Dời từ `doCoHoc.ts` (T862). */
export const TI_LE_CON_LAI_38_3 = 0.6

export const GOC_BAT_DAU_GIAM = 45

/**
 * Tốc độ còn lại sau một cú quay > `GOC_BAT_DAU_GIAM`, tính theo tốc độ
 * **TRƯỚC** cú quay.
 *
 * ⚠️ Hai điều dễ làm sai ở hằng số này, và cả hai đều làm AC-38.3 vế (ii) vỡ.
 *
 * **Một — phải so với tốc độ TRƯỚC, không phải tốc độ vừa tính.** AC-38.3 vế
 * (ii) nói "quay 45–90° thì tốc độ **sau** ≤ 60% tốc độ **trước**". Nếu nhân
 * 0,57 vào tốc độ vừa tăng thì một người đang chạy 1 m/s tăng lên 3,6 rồi quay
 * 60° sẽ còn 2,05 m/s — **gấp ba** tốc độ trước, và vế (ii) vỡ dù hệ số trông
 * vẫn là 0,57.
 *
 * **Hai — phải áp ở CẢ BA băng.** Bản đầu của D123 chỉ áp nó ở băng giữa
 * (3,0–6,0 m/s), nên một cú quay 60° ở **2,9 m/s giữ 100% tốc độ** và vế (ii)
 * không dựng nổi. `/analyze` bắt được chỗ này ngày 2026-11-23.
 *
 * 0,57 chứ không 0,60: lề 5% dưới ngưỡng AC, cùng lý lẽ với hai hằng số gia tốc.
 */
export const HE_SO_SAU_QUAY = 0.57

/** Một người trên sân: chỗ đứng, vận tốc và **hướng mặt**. */
export interface TrangThaiCoHoc {
  readonly x: number
  readonly y: number
  readonly vx: number
  readonly vy: number
  /**
   * Hướng mặt, **độ, trong [0; 360)** — AC-38.11.
   *
   * Đây là một trường của trạng thái chứ không phải thứ suy ra từ vận tốc,
   * vì người ta **chạy lùi và chạy ngang được**: lúc ấy hướng mặt và hướng
   * đi là hai thứ khác nhau, và chính khoảng lệch giữa chúng là thứ quyết
   * định trần tốc độ của AC-38.4.
   */
  readonly huong: number
}

/** Một điểm đích bằng mét. */
export interface Dich {
  readonly x: number
  readonly y: number
}

const DO_MOI_RADIAN = 180 / Math.PI

/** Góc giữa hai vector, tính bằng **độ**, luôn trong [0; 180]. */
export function gocGiua(
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const doA = Math.hypot(ax, ay)
  const doB = Math.hypot(bx, by)
  // Vector không có hướng thì không có góc để nói — coi như không quay.
  if (doA === 0 || doB === 0) return 0
  const cos = (ax * bx + ay * by) / (doA * doB)
  return Math.acos(Math.min(1, Math.max(-1, cos))) * DO_MOI_RADIAN
}

/**
 * Góc quay tối đa cho phép ở một bước, theo **tốc độ TRƯỚC bước đó** (D123).
 *
 * Ba băng, và băng chậm **cố ý tự do**. Nếu kẹp góc ở mọi tốc độ thì với gia
 * tốc pháp tuyến thuần, góc quay một bước là `atan(aN·dt/|v|)` — luôn dưới 90°
 * với mọi `v > 0`. Khi ấy **AC-38.3 vế (i) xanh vô nghĩa**: không một mốc nào
 * trong trận thử tới nó. Cho quay tự do dưới 3,0 m/s làm những cú quay > 90°
 * **xảy ra thật và quan sát được**, mà vẫn khẳng định được mốc trước luôn dưới
 * 3,0 m/s — đúng điều vế (i) phát biểu.
 */
export function gocQuayToiDa(tocDoTruoc: number, dt: number): number {
  if (tocDoTruoc < NGUONG_BANG_CHAM) return 180
  if (tocDoTruoc <= NGUONG_BANG_NHANH) return GOC_QUAY_BANG_GIUA
  return TOC_QUAY_NHANH * dt
}

/** Xoay một vector đi `goc` độ, chiều dương là ngược kim đồng hồ. */
function xoay(x: number, y: number, goc: number) {
  const r = goc / DO_MOI_RADIAN
  return { x: x * Math.cos(r) - y * Math.sin(r), y: x * Math.sin(r) + y * Math.cos(r) }
}

/**
 * Tốc độ mong muốn khi còn cách đích `quang` mét.
 *
 * Có **phanh**, không chỉ có ga: `sqrt(2 · a · d)` là tốc độ lớn nhất mà từ đó
 * còn kịp dừng đúng ở đích với giảm tốc `GIAM_TOC_TOI_DA`. Không có nó thì người
 * ta lao qua đích rồi quay lại và dao động quanh nó mãi.
 *
 * ⚠️ Nhưng `sqrt(2ad)` là công thức của thời gian **liên tục**, và một mình nó
 * KHÔNG đủ. Phép kiểm chống tầm thường của T711 bắt được: với `dt = 0,5` thì ở
 * mọi khoảng cách **dưới 3,6 m**, một bước đi được `v · dt` vẫn dài hơn quãng còn
 * lại — đo được **11 bước nằm quá đích** trước khi thêm vế thứ hai. Vế `quang/dt`
 * là dạng **rời rạc** của chính ý ấy: một bước không bao giờ được dài hơn quãng
 * còn lại.
 */
function tocDoMongMuon(
  quang: number,
  tranCuaNguoi: number,
  dt: number,
): number {
  /*
    Nghiệm RỜI RẠC của bài toán phanh, không phải nghiệm liên tục.

    `sqrt(2ad)` trả lời câu "đi nhanh nhất bao nhiêu mà còn kịp dừng" khi hãm
    được **tức thì và liên tục**. Ở đây hãm bị kẹp `a · dt` mỗi bước, nên tốc độ
    cho phép là nghiệm dương của `v² + 2·a·dt·v − 2·a·d = 0` — tức đi một bước
    nữa rồi vẫn còn đủ quãng để dừng.
  */
  const aDt = GIAM_TOC_TOI_DA * dt
  const vPhanh = -aDt + Math.sqrt(aDt * aDt + 2 * GIAM_TOC_TOI_DA * quang)
  return Math.min(tranCuaNguoi, vPhanh, quang / dt)
}

/**
 * Một bước cơ học: từ trạng thái trước, nhắm tới `dich`, ra trạng thái sau.
 *
 * Thứ tự năm phép kẹp là **có nghĩa**, đổi thứ tự là đổi hành vi:
 *
 * 1. **Ý định** — vận tốc mong muốn hướng về đích, đã có phanh.
 * 2. **Kẹp gia tốc** — `|Δv| ≤ a · dt`, với `a` là gia tốc hay giảm tốc tuỳ
 *    người ấy đang nhanh lên hay chậm đi.
 * 3. **Cổng quay** — nếu góc đổi vượt trần của băng thì xoay về đúng trần.
 * 4. **Mất tốc sau cú quay** — quay > 45° thì tốc độ sau ≤ 0,57 lần tốc độ
 *    **trước**.
 * 5. **Trần tốc độ** — không ai vượt trần của chính mình, và không ai vượt
 *    `TRAN_TOC_DO_TUYET_DOI`.
 *
 * Rồi mới tích phân Euler **bằng vận tốc mới**.
 */
export function buocCoHoc(
  truoc: TrangThaiCoHoc,
  dich: Dich,
  tranCuaNguoi: number,
  dt: number,
): TrangThaiCoHoc {
  const tran = Math.min(tranCuaNguoi, TRAN_TOC_DO_TUYET_DOI)
  const tocDoTruoc = Math.hypot(truoc.vx, truoc.vy)

  // 1. Ý định.
  const dx = dich.x - truoc.x
  const dy = dich.y - truoc.y
  const quang = Math.hypot(dx, dy)
  const vThoBan = quang === 0 ? 0 : tocDoMongMuon(quang, tran, dt)
  /*
    Trần theo HƯỚNG MẶT nằm ở đây, trong Ý ĐỊNH — không phải ở cuối (T712).

    Đặt nó sau phép kẹp gia tốc thì một người đang chạy 9 m/s mà bị phân loại là
    chạy lùi sẽ bị cắt thẳng về 4 m/s trong một bước, tức giảm tốc **8,95 m/s²**
    — vỡ AC-38.2, và phép kiểm 1.000 bộ đã bắt đúng con số ấy. Đặt ở ý định thì
    phép kẹp gia tốc quyết người ta tiến về trần ấy NHANH tới đâu, nên hai AC
    không còn đánh nhau.
  */
  const huongThu =
    quang === 0
      ? { x: 0, y: 0 }
      : { x: (dx / quang) * vThoBan, y: (dy / quang) * vThoBan }
  const vMuon = Math.min(
    vThoBan,
    tranTheoKieu(phanLoaiHuong(truoc.huong, huongThu.x, huongThu.y), tran),
  )
  const muonX = quang === 0 ? 0 : (dx / quang) * vMuon
  const muonY = quang === 0 ? 0 : (dy / quang) * vMuon

  // 2. Kẹp gia tốc, theo chiều đang nhanh lên hay chậm đi.
  const aToiDa = vMuon >= tocDoTruoc ? GIA_TOC_TOI_DA : GIAM_TOC_TOI_DA
  let dvx = muonX - truoc.vx
  let dvy = muonY - truoc.vy
  const doDv = Math.hypot(dvx, dvy)
  const dvToiDa = aToiDa * dt
  if (doDv > dvToiDa && doDv > 0) {
    dvx = (dvx / doDv) * dvToiDa
    dvy = (dvy / doDv) * dvToiDa
  }
  let vx = truoc.vx + dvx
  let vy = truoc.vy + dvy

  // 3. Cổng quay ba băng.
  let gocDoi = gocGiua(truoc.vx, truoc.vy, vx, vy)
  const gocToiDa = gocQuayToiDa(tocDoTruoc, dt)
  if (gocDoi > gocToiDa && tocDoTruoc > 0) {
    /*
      Xoay vector MỚI về đúng trần, giữ nguyên độ lớn của nó. Chiều xoay lấy
      theo dấu của tích có hướng, để xoay về phía gần vector cũ hơn.
    */
    const chieu = truoc.vx * vy - truoc.vy * vx >= 0 ? 1 : -1
    const xoayVe = xoay(truoc.vx, truoc.vy, chieu * gocToiDa)
    const doMoi = Math.hypot(vx, vy)
    const doCu = Math.hypot(xoayVe.x, xoayVe.y)
    vx = (xoayVe.x / doCu) * doMoi
    vy = (xoayVe.y / doCu) * doMoi
    gocDoi = gocToiDa
  }

  // 4. Mất tốc sau cú quay — so với tốc độ TRƯỚC.
  if (gocDoi > GOC_BAT_DAU_GIAM && tocDoTruoc > 0) {
    const tranSauQuay = HE_SO_SAU_QUAY * tocDoTruoc
    const doHienTai = Math.hypot(vx, vy)
    if (doHienTai > tranSauQuay) {
      vx = (vx / doHienTai) * tranSauQuay
      vy = (vy / doHienTai) * tranSauQuay
    }
  }

  // 5. Trần tốc độ tuyệt đối. Trần theo hướng mặt đã áp ở bước 1.
  const doCuoi = Math.hypot(vx, vy)
  if (doCuoi > tran && doCuoi > 0) {
    vx = (vx / doCuoi) * tran
    vy = (vy / doCuoi) * tran
  }

  // Tích phân Euler bằng vận tốc MỚI: (x' − x) / dt ≡ v'.
  return {
    x: truoc.x + vx * dt,
    y: truoc.y + vy * dt,
    vx,
    vy,
    huong: huongNguoiMocSau(truoc.huong, vx, vy, dt),
  }
}

/*
  ====================================================================
  TRẦN THEO HƯỚNG MẶT, VÀ HƯỚNG MẶT CÓ TRẦN QUAY (T712, AC-38.4 + AC-38.11).
  ====================================================================

  Hai AC này đi với nhau và **không tách ra được**: "chạy lùi" chỉ có nghĩa khi
  có một hướng mặt để so, nên trần 4 m/s của AC-38.4 đứng trên hướng mặt mà
  AC-38.11 đòi. Làm riêng một cái là làm nửa vời.
*/

/** Tốc độ tối đa khi **chạy lùi**, m/s — con số của AC-38.4. */
export const TOC_DO_LUI_TOI_DA = 4

/** Tốc độ tối đa khi **chạy ngang**, m/s — con số của AC-38.4. */
export const TOC_DO_NGANG_TOI_DA = 5

/**
 * Ranh giới "chạy tới" / "chạy ngang", độ lệch giữa hướng đi và hướng mặt.
 *
 * 60 và 120 chia vòng tròn thành ba phần đều. Ranh giới này là **lựa chọn
 * thiết kế**, không phải con số của AC: AC-38.4 nói trần của "lùi" và "ngang"
 * mà không định nghĩa chúng bắt đầu từ góc nào. Phép kiểm vì thế phải dùng
 * **chính** hàm phân loại này, nếu không nó đo một thứ khác với thứ engine kẹp.
 */
export const GOC_TIEN_TOI_DA = 60
export const GOC_NGANG_TOI_DA = 120

/**
 * Trần tốc độ quay **của thân người**, độ mỗi giây.
 *
 * Khác hẳn `TOC_QUAY_NHANH` — cái ấy là trần quay của **vector vận tốc** ở băng
 * nhanh. Chính khoảng chênh giữa hai trần là thứ sinh ra những mốc "chạy lùi" và
 * "chạy ngang" thật: khi vận tốc đổi chiều gấp ở tốc độ thấp (băng chậm quay tự
 * do), hướng mặt **không theo kịp**.
 *
 * ⚠️ **120 → 90 ngày 2026-11-24, và con số này quyết định một AC có mẫu hay
 * không.** Ở 120°/giây thì một bước 0,5 giây quay được 60°, nên sau một cú lật
 * vận tốc 180° độ lệch còn **đúng 120°** — tức ngưỡng "chạy ngang", và **không
 * mốc nào** bao giờ thành "chạy lùi". Trần lùi 4 m/s của AC-38.4 khi ấy xanh vì
 * **rỗng**. Ở 90°/giây thì một bước quay 45°, độ lệch còn 135° > 120° và mốc ấy
 * là "chạy lùi" thật. Một cú xoay người 180° mất 2 giây — đúng tầm người thật.
 */
export const GOC_QUAY_NGUOI = 90

/**
 * Dưới tốc độ này thì coi như đứng yên, và hướng mặt **giữ nguyên mốc trước**.
 *
 * ⚠️ Đây là chỗ chặn một **con số giả**. `atan2(0, 0)` trả về `0` trong
 * JavaScript, nên nếu suy hướng thẳng từ vận tốc thì **mọi người đứng im đều
 * nhìn về +x** — AC-38.11 vẫn "thoả" vì hướng nằm trong [0; 360), nhưng con số
 * ấy không mang tin gì. Một hàng phòng ngự đứng yên sẽ quay mặt cùng một phía
 * như trong ảnh chụp lỗi.
 */
export const NGUONG_DUNG_YEN = 0.1

/** Đưa một góc về [0; 360). */
export function chuanHoaGoc(goc: number): number {
  const g = goc % 360
  return g < 0 ? g + 360 : g
}

/** Ba kiểu di chuyển so với hướng mặt. */
export type KieuDiChuyen = 'tien' | 'ngang' | 'lui'

/**
 * Người ấy đang chạy tới, chạy ngang hay chạy lùi, so với hướng mặt.
 *
 * Đứng yên thì coi như **chạy tới**: không có hướng đi để lệch, và trần của
 * "tới" là trần rộng nhất nên nó không kẹp nhầm ai.
 */
export function phanLoaiHuong(
  huongNguoi: number,
  vx: number,
  vy: number,
): KieuDiChuyen {
  if (Math.hypot(vx, vy) < NGUONG_DUNG_YEN) return 'tien'
  const r = chuanHoaGoc(huongNguoi) / DO_MOI_RADIAN
  const lech = gocGiua(Math.cos(r), Math.sin(r), vx, vy)
  if (lech <= GOC_TIEN_TOI_DA) return 'tien'
  if (lech <= GOC_NGANG_TOI_DA) return 'ngang'
  return 'lui'
}

/** Trần tốc độ theo kiểu di chuyển (AC-38.4). */
export function tranTheoKieu(kieu: KieuDiChuyen, tranCuaNguoi: number): number {
  if (kieu === 'lui') return Math.min(tranCuaNguoi, TOC_DO_LUI_TOI_DA)
  if (kieu === 'ngang') return Math.min(tranCuaNguoi, TOC_DO_NGANG_TOI_DA)
  return tranCuaNguoi
}

/**
 * Độ lệch tối đa cho phép giữa hướng mặt và hướng đi, theo **tốc độ**.
 *
 * ⚠️ Đây là một **ràng buộc của việc chạy**, không phải một cú quay tự nguyện,
 * nên nó KHÁC `GOC_QUAY_NGUOI` và được phép vượt trần quay ấy. Lý lẽ: một người
 * thật **không sải 9 m/s trong khi mặt quay ngang** — thân người bị chính cú
 * chạy kéo về phía trước. Trần quay nói "xoay người nhanh nhất được bao nhiêu";
 * hàm này nói "ở tốc độ ấy thì mặt KHÔNG THỂ lệch hơn bấy nhiêu".
 *
 * Ba mức khớp đúng ba trần của AC-38.4, nên không mốc nào vượt được:
 *
 *     |v| > 5 m/s  →  lệch ≤ 60°   →  luôn là "chạy tới"
 *     |v| > 4 m/s  →  lệch ≤ 120°  →  cùng lắm "chạy ngang" (trần 5)
 *     |v| ≤ 4 m/s  →  tự do        →  cùng lắm "chạy lùi" (trần 4)
 */
export function lechToiDaTheoTocDo(toc: number): number {
  if (toc > TOC_DO_NGANG_TOI_DA) return GOC_TIEN_TOI_DA
  if (toc > TOC_DO_LUI_TOI_DA) return GOC_NGANG_TOI_DA
  return 180
}

/**
 * Hướng mặt ở mốc sau: quay về phía đang đi, nhưng không quá trần quay.
 *
 * Đứng yên thì **giữ nguyên** hướng cũ — xem `NGUONG_DUNG_YEN` để biết vì sao
 * đó không phải một phép lười mà là chỗ chặn một con số giả.
 */
export function huongNguoiMocSau(
  huongCu: number,
  vx: number,
  vy: number,
  dt: number,
): number {
  const cu = chuanHoaGoc(huongCu)
  if (Math.hypot(vx, vy) < NGUONG_DUNG_YEN) return cu

  const dich = chuanHoaGoc(Math.atan2(vy, vx) * DO_MOI_RADIAN)
  // Chênh lệch ngắn nhất, trong (-180; 180].
  let lech = ((dich - cu + 540) % 360) - 180
  const toiDa = GOC_QUAY_NGUOI * dt
  if (lech > toiDa) lech = toiDa
  if (lech < -toiDa) lech = -toiDa

  /*
    ⚠️ ĐỘ LỆCH CÒN LẠI BỊ KẸP THEO TỐC ĐỘ — và đây là chỗ làm AC-38.4 đúng
    **bằng cấu trúc** thay vì đúng gần đúng.

    Một người thật **không sải 9 m/s trong khi mặt quay ngang**. Bản đầu cho
    hướng mặt lệch tự do, nên một mốc chạy 5,544 m/s vẫn bị phân loại là "chạy
    ngang" và vỡ trần 5 m/s — phép kiểm 40.000 mốc quỹ đạo của T715 bắt đúng
    con số ấy. Kẹp lệch theo tốc độ thì:

      |v| > 5 m/s  →  lệch ≤ 60°   →  luôn là "chạy tới"
      |v| > 4 m/s  →  lệch ≤ 120°  →  cùng lắm là "chạy ngang" (trần 5)
      |v| ≤ 4 m/s  →  tự do        →  cùng lắm là "chạy lùi" (trần 4)

    Ba dòng ấy khớp đúng ba trần của AC-38.4, nên không một mốc nào vượt được.
  */
  const lechToiDa = lechToiDaTheoTocDo(Math.hypot(vx, vy))
  const sau = chuanHoaGoc(cu + lech)
  const conLech = ((dich - sau + 540) % 360) - 180
  if (Math.abs(conLech) <= lechToiDa) return sau
  return chuanHoaGoc(dich - Math.sign(conLech) * lechToiDa)
}

/*
  ====================================================================
  ĐI VÒNG QUA NGƯỜI, VÀ TÁCH HAI NGƯỜI CHỒNG NHAU (T713).
  ====================================================================

  Đây là chỗ **trả món nợ AC-34.2 của spec 006** — mệnh đề "người rê bóng phải
  ĐI VÒNG qua điểm của đối thủ nằm trên đường đi, không đi xuyên qua". Spec 006
  đóng mà chưa làm: Phase 50 bị bỏ ngày 2026-11-19 vì lát ấy dựng việc đi vòng
  bằng cách **lách điểm ở tầng giao diện**, trong khi engine liên tục có toạ độ
  mét nên nó là **hệ quả tự nhiên của cơ học**, không phải một mẹo vẽ.

  Hai hàm, hai việc khác nhau, và cần cả hai:

  - `tranhNguoi` sửa **ý định**: dời đích sang một bên để đường đi vòng qua người
    cản. Nó là thứ làm chuyển động **trông có chủ ý**.
  - `tachChen` sửa **kết quả**: đẩy rời hai ai đã ở quá gần nhau. Nó là lưới cuối,
    vì hai người cùng nhắm một quả bóng vẫn dồn vào một chỗ dù cả hai đều đang
    tránh nhau.

  ⚠️ **Hai tầng đụng nhau ở đây, và T713 KHÔNG tự xử.** 2,0 m ở engine bằng
  **1,73 đơn vị** khung sân 11, trong khi `san2D.test.ts` đòi `≥ 1,46 bán kính`
  (**3,80 đơn vị**) và một sàn **4 đơn vị tuyệt đối**. Hai người tranh chấp cách
  nhau 2,0 m **không đạt cả hai ngưỡng** ấy. Plan đã biết (R58) và chọn đường
  "phát biểu lại bất biến theo **chữ** của AC-15.2, chỉ cho chế độ liên tục", và
  người dùng chốt **giữ bán kính 2,6** ngày 2026-11-23. T713 để lại chỗ mốc cho
  **T754** và **không sửa** hai con số ấy.
*/

/**
 * Khoảng cách tối thiểu giữa hai thực thể trên sân, **mét**.
 *
 * Hai người thật không đứng chồng lên nhau; 2,0 m là bề ngang hai thân người
 * cộng một khoảng thở. Đây cũng là bán kính mà `tranhNguoi` dùng để quyết một
 * người có **cản đường** hay không.
 */
export const BAN_KINH_TRANH = 2.0

/**
 * Trong bao xa thì một người được gọi là **đang chạm bóng**, mét (T816).
 *
 * ⚠️ **Dẫn xuất, không đặt tay: `BAN_KINH_TRANH / 2`.** Con số này phải thoả
 * đúng một tính chất, và tính chất ấy quyết định nó: **không bao giờ có hai
 * người cùng chạm một quả bóng**. `tachChen` bảo đảm hai người bất kỳ cách
 * nhau ít nhất `BAN_KINH_TRANH`; nếu bán kính chạm là `r` thì hai người cùng
 * nằm trong `r` của một điểm sẽ cách nhau nhiều nhất `2r`. Nên `2r ≤
 * BAN_KINH_TRANH`, tức `r ≤ 1,0 m`, và lấy đúng dấu bằng cho rộng nhất.
 *
 * ⚠️ **Phép suy ấy đọc `BAN_KINH_TRANH`, KHÔNG đọc `SAN_GIAN_NGUOI` (T860).**
 * Từ T860, `tachChen` đẩy người rời nhau `SAN_GIAN_NGUOI = 3,1` m — rộng hơn —
 * nên bất đẳng thức `2r ≤ khoảng cách thật` còn **dư**, và `r = 1,0` m vẫn
 * đúng. Nhưng con số này **không được** đi theo sàn giãn: nó quyết **ai đang
 * giữ bóng** (`AC-37.6`), và một con số của **lớp vẽ** không được quyết điều
 * đó. Có một `it` ở `coHoc.test.ts` ghim đúng mệnh đề ấy.
 *
 * Số đo đứng sau nó: trên 3 mã, trong những mốc mà người sở hữu chuỗi thật sự
 * cầm bóng, **63,9%** cách bóng dưới 0,5 m và **65,7%** dưới 1,0 m — phần còn
 * lại là anh ta **đang chạy tới** quả bóng, và gọi đó là "đang giữ" chính là
 * lời nói dối mà `AC-37.6` cấm.
 */
export const TAM_CHAM_BONG = 1.0

/**
 * Khoảng cách tối thiểu mà `tachChen` đẩy hai **ô người** rời nhau, **mét**.
 *
 * ❗ **Một hằng số RIÊNG, không phải `BAN_KINH_TRANH` được nâng lên — và chỗ
 * khác nhau ấy là cả lý do nó tồn tại (T860, quyết định D179).** `BAN_KINH_TRANH`
 * nuôi **ba** thứ: phép tách chen, phép suy `TAM_CHAM_BONG`
 * (`2r ≤ BAN_KINH_TRANH`, xem chú thích của nó), và bán kính **cản đường** của
 * `tranhNguoi`. Nâng nó là đổi **ai được gọi là đang giữ bóng** — thứ
 * `nguoi_giu` của tệp xuất ghi và `AC-37.6` ràng — cộng đổi xác suất một đường
 * chuyền bị cản. Một hằng riêng chạm **đúng một** thứ.
 *
 * 🧮 **Con số đến từ lớp vẽ, và nó phải được tính chứ không chép.** Đĩa cầu thủ
 * ở `San2D.tsx` có bán kính **2,6 đơn vị**, và tỉ lệ vẽ là
 * `cao / RONG_SAN = 64 / 68 = 0,9412` đơn vị mỗi mét. Nên ngưỡng *"đếm ra hai"*
 * của **AC-49.6** (spec 011) là:
 *
 *   - **sân 2D:** `2,6 / 0,9412 =` **2,7625 m**, theo mọi hướng;
 *   - **sa bàn, trục `y`:** `2,6 / (0,9412 · sin 50°) =` **3,6062 m** — chiều
 *     sâu bị dẹt bởi `SIN_SA_BAN`, nên hai người cách nhau thật xa hơn vẫn
 *     chiếu về gần nhau.
 *
 * ❗❗ **3,8 m — VƯỢT CẢ HAI ngưỡng, nên AC-49.6 nay đúng theo CẤU TRÚC
 * (T865, D185).** Bản trước là `3,1` m: vượt ngưỡng sân 2D và **chưa** vượt
 * ngưỡng sa bàn, nên AC-49.6 chỉ xanh **theo thống kê**.
 *
 * 🧮 **Vì sao 3,8 và không 3,6062:** phép quét cho thấy khi phép tách thi hành
 * sàn **thật**, nó đậu cả một **khối** cặp ở **đúng** `d = sàn`, nên cổng của
 * AC-49.6 lật nguyên cục khi bán kính đĩa chạm `k · sàn` với
 * `k ∈ (0,712 ; 0,730]`. Hợp đồng là bán kính **2,6**, nên sàn nhỏ nhất qua
 * được là `2,6 / 0,712 =` **3,65** — và ở 3,65 lề đúng bằng **không**: qua ở
 * 2,6 với 1,56% rồi vỡ ở 2,7 với **29,9%**, một vách dốc **19 lần**. `3,8` m
 * mua **một bậc lưới** lề (trần 2,7), với giá +9,2% nợ cơ học.
 *
 * ⚠️ **Và đây là hằng ĐẮT NHẤT của file này.** Nợ cơ học trên 10 mã đi
 * **4.480 → 16.421** tổng tử số (**×3,66**), 9 trên 9 vế có phản ứng đều tăng,
 * bốn vế bật từ tử số **0** (AC-38.1(i), AC-38.2 cả hai chiều, AC-38.4(lùi)).
 * Người dùng đã xem bảng 21 điểm quét và chốt **3,8 m ngày 2026-11-30**.
 *
 * 📌 **Hằng này nay có BA nơi gọi, không một**: cổng của `tachChen`, lệch của
 * `kem-nguoi` (T864), và chính nó là thứ quyết định AC-49.6. Đổi nó là đổi cả
 * ba — `coHoc.test.ts` và `mucDich.test.ts` ràng từng nơi bằng **tính chất**.
 *
 * 🐞 **Và con số "3,01 m" từng được nhắc trong hồ sơ là SAI.** Nó xuất hiện ở
 * chú thích của `batBienSaBan.test.ts` và được chép lại một lượt; tính lại từ
 * hai hằng của lớp vẽ cho **2,7625** và **3,6062**. Một con số chép mà không
 * tính lại là một con số sẽ được chép tiếp.
 */
export const SAN_GIAN_NGUOI = 3.8

/**
 * Số vòng đẩy tối đa của `tachChen`.
 *
 * ❗ **24 → 48 ở T865, và con số đến từ một phép đo.** Sàn `3,1` m hội tụ trong
 * 24 vòng cho ca xấu nhất (22 người **trùng khít**); sàn `3,8` m thì **không**
 * — nó dừng ở `3,7939` m, thiếu **6 mm**. Đo lại: ca ấy cần **hai lượt** gọi
 * `tachChen`, tức **48** vòng, và ở 48 nó ra `3,800010` m.
 *
 * 📌 **Nâng trần này KHÔNG tốn gì ở mốc trận thật**, vì vòng lặp `break` ngay
 * khi `conChen` thành `false`. Nó chỉ chạy thêm đúng ở những ca mà phép tách
 * **chưa xong** — tức đúng những ca mà trần cũ đang cắt giữa đường. Bảng vân
 * tay và 11 tỉ lệ nợ cơ học được đo lại để chứng điều đó, không chỉ khai nó.
 *
 * ⚠️ 22 người trùng khít là ca **bệnh lý** dựng tay; không mốc trận nào có nó.
 * Nhưng nó là ca duy nhất ràng được tính chất *"phép tách THI HÀNH được sàn"*,
 * nên nó phải xanh — một phép tách chỉ *"gần"* sàn là một phép tách mà AC-49.6
 * không dựa vào được.
 */
const SO_VONG_TACH = 48

/**
 * Lề đẩy thêm, mét — **1 mm**.
 *
 * ⚠️ Không có nó thì phép tách hội tụ **từ DƯỚI** và không bao giờ chạm ngưỡng:
 * đẩy cặp này ra đúng 2,0 m rồi cặp bên cạnh xô lại một chút, nên vòng sau còn
 * 1,9999992779 — đo được trên cảnh 26 thực thể dồn trong 25 × 20 m. Đẩy quá
 * ngưỡng một lề nhỏ làm trạng thái cuối nằm **hẳn** bên trên, và 1 mm thì không
 * ai nhìn thấy trên sân.
 */
const LE_TACH = 0.001

/** Một điểm trên sân, đủ cho hai hàm dưới đây. */
export interface Diem {
  readonly x: number
  readonly y: number
}

/**
 * Hướng đẩy khi hai thực thể **trùng khít**.
 *
 * ⚠️ Đây là chỗ một phép tách ngây thơ chia cho không. Khi hai điểm cách nhau
 * đúng 0, vector nối chúng **không có hướng**, nên không có chiều nào để đẩy.
 * Lấy hướng theo **chỉ số** của hai thực thể cho ba thứ cùng lúc: luôn có một
 * hướng, hai người khác nhau ra hai hướng khác nhau, và nó **tất định** — chạy
 * lại cùng một bộ ra cùng một kết quả, đúng điều P1 đòi.
 */
function huongGoTrung(chiSo: number): Diem {
  const goc = ((chiSo * 137.508) % 360) / DO_MOI_RADIAN
  return { x: Math.cos(goc), y: Math.sin(goc) }
}

/**
 * Tỉ lệ quãng mà một cú dời của `tachChen` được phép thêm, khi quãng ấy **đủ
 * dài để vế góc của AC-38.3 lấy mẫu** (T862).
 *
 * 🧮 **Dẫn xuất, một dòng đại số:** engine đã hạ tốc về `HE_SO_SAU_QUAY` sau
 * một cú quay, còn AC cho tới `TI_LE_CON_LAI_38_3`. Cú dời làm quãng mốc sau
 * **dài thêm** `δ` và quãng mốc trước **ngắn đi** `δ` ở ca xấu nhất, nên đòi
 * `(HE_SO_SAU_QUAY · q + δ) / (q − δ) ≤ TI_LE_CON_LAI_38_3`, tức
 * `δ ≤ q · (TI_LE_CON_LAI_38_3 − HE_SO_SAU_QUAY) / (1 + TI_LE_CON_LAI_38_3)`.
 * Hôm nay: `(0,60 − 0,57) / 1,60 =` **0,01875**.
 *
 * ⚠️ **Lề này hẹp vì engine đã dùng gần hết nó.** `0,57` so với `0,60` chỉ còn
 * `0,03`, và đó là một lựa chọn của spec 007, không phải của T862. Nới
 * `HE_SO_SAU_QUAY` xuống sẽ cho phép tách rộng tay hơn — nhưng nó đổi **cảm
 * giác chuyển động** mà người dùng đã xem và chốt, nên nó không phải việc ở đây.
 */
export const LE_DOI_GOC_TACH =
  (TI_LE_CON_LAI_38_3 - HE_SO_SAU_QUAY) / (1 + TI_LE_CON_LAI_38_3)

/**
 * Cú dời mà `tachChen` được phép thêm cho **một** thực thể ở **một** mốc, mét.
 *
 * ❗❗ **Hằng này là lý do cả `T861` tồn tại, và nó DẪN XUẤT — không chọn tay.**
 *
 * Trước T861, `tachChen` sửa vị trí **một lần** và cú dời ấy **không đi qua
 * trần nào**. Hệ quả đo được: nợ cơ học của spec 007 bùng lên tới **×135** khi
 * lát 1 cho 22 người đích mới, và tới **×8,0** chỉ vì `T860` nới sàn giãn.
 *
 * 🧮 **Phép suy, và nó khép lại bằng một đẳng thức:** `doCoHoc` suy tốc độ
 * **từ chính khối mỏng** — `toc = |Δvị trí| / dt` (`doCoHoc.ts:389`) — nên một
 * cú dời `δ` ở mốc này cộng thẳng `δ/dt` vào tốc độ đo được và `δ/dt²` vào gia
 * tốc đo được. Hai trần phải thoả cùng lúc:
 *
 *   - **tốc độ:** `buocCoHoc` đã kẹp ở `TRAN_TOC_DO_TUYET_DOI`, nên phần dư là
 *     `TRAN_TOC_DO_TUYET_DOI · dt − quãng đã đi`;
 *   - **gia tốc:** engine kẹp ở `GIA_TOC_TOI_DA = 5,2` còn phép đo cho tới
 *     `TRAN_GIA_TOC_AC_38_2 = 6`, nên phần dư là `0,8 · dt²`.
 *     📌 Và chiều giảm tốc cho **đúng cùng con số**: `GIAM_TOC_TOI_DA = 7,2`
 *     với trần đo `TRAN_GIAM_TOC_AC_38_2 = 8` — cũng `0,8`. Hai chiều cùng một
 *     lề là một sự trùng hợp của hai cặp hằng đã có, và nó làm ngân sách này
 *     **đối xứng** mà không phải lấy `min` của hai số khác nhau.
 *
 * Lấy `min` hai phần dư thì **không một cú dời nào** có thể đẩy một vế của
 * AC-38.1 hay AC-38.2 qua trần — theo **cấu trúc**, không theo thống kê. Hai
 * người chồng nhau vì thế **tách dần qua vài mốc** thay vì giật ra tức thì.
 *
 * ⚠️ **`LE_TOC` và `LE_GIA_TOC` của `doCoHoc.ts` KHÔNG được dùng ở đây, dù
 * chúng sẽ cho một ngân sách rộng hơn.** `doCoHoc.ts` nhập từ file này, nên
 * nhập ngược lại là một vòng phụ thuộc. Bỏ chúng đi làm ngân sách **chặt hơn
 * cần thiết**, và đó là chiều sai an toàn.
 */
export function nganSachTach(quangDaDi: number, dt: number): number {
  const duTocDo = TRAN_TOC_DO_TUYET_DOI * dt - quangDaDi
  /*
    🐞 **CHIA HAI, và bản đầu của T861 bỏ sót phép chia ấy.** Phần dư `0,8` là
    phần dư của **một phép so giữa HAI mốc**, còn cú dời xảy ra ở **mỗi** mốc.
    Dời `+δ` ở mốc `a` rồi `−δ` ở mốc `b` cho chênh lệch quãng `2δ`, nên để gia
    tốc đo được lệch nhiều nhất `0,8` thì mỗi mốc chỉ được `0,4 · dt²`.
    Đo được khi thiếu phép chia này: AC-38.2(tăng) **36** vi phạm trên mã[0],
    nơi nền là **1**.
  */
  const duGiaToc = ((TRAN_GIA_TOC_AC_38_2 - GIA_TOC_TOI_DA) * dt * dt) / 2
  /*
    ❗ **VẾ GÓC — bản đầu của T861 bỏ sót hẳn, và nó là vế đắt nhất.**

    Hai ngân sách trên chặn **độ lớn** của cú dời; không cái nào chặn **góc**.
    Một cú dời `0,8` m trên một dịch chuyển `1` m quay hướng tới **38°**, và
    `doCoHoc` đo góc giữa hai **DỊCH CHUYỂN** chứ không giữa hai vận tốc — nên
    cú dời tự nó dựng ra một cú quay mà engine chưa hề làm. Đo được: AC-38.3(i)
    **82** vi phạm trên mã[0] nơi nền là **1**, và tắt hẳn phép tách cho **0**.

    📌 **Và một lề góc THUẦN sẽ giết phép tách**: với người đang đứng (`q ≈ 0`)
    nó cho `δ ≈ 0`, tức không tách gì — mà người đang đứng đúng là người dồn vào
    nhau. Chỗ thoát nằm trong **chính phép đo**: vế góc **chỉ lấy mẫu** khi
    quãng `≥ QUANG_TOI_THIEU_GOC`. Nên dưới ngưỡng ấy, ngân sách chỉ cần **giữ
    quãng ở dưới ngưỡng** là vế góc không nhìn tới. Người đứng vẫn được tách
    gần một mét; người đang chạy thì gần như không bị dời.
  */
  const duGoc =
    quangDaDi >= QUANG_TOI_THIEU_GOC
      ? quangDaDi * LE_DOI_GOC_TACH
      : QUANG_TOI_THIEU_GOC - quangDaDi
  return Math.max(0, Math.min(duTocDo, duGiaToc, duGoc))
}

/**
 * Đẩy rời mọi cặp thực thể đang ở gần nhau hơn `SAN_GIAN_NGUOI`.
 *
 * ❗ **`nganSach` là cái mà `T861` thêm, và nó đổi hợp đồng của hàm này.** Khi
 * có ngân sách, hàm **không còn hứa** rằng mọi cặp rời nhau `SAN_GIAN_NGUOI`
 * sau một lượt gọi: nó dời **nhiều nhất** `nganSach[i]` cho thực thể `i`, nên
 * một cặp chồng sâu cần **vài mốc** mới tách xong. Đổi lại, cú dời **không bao
 * giờ** đẩy một vế của AC-38.1 / AC-38.2 qua trần — xem `nganSachTach`.
 * 📌 Gọi **không** ngân sách thì hàm giữ đúng hợp đồng cũ (tách tức thì), và
 * đó là dạng mà `coHoc.test.ts` dùng để ghim tính chất hình học của sàn giãn.
 *
 * ⚠️ **`SAN_GIAN_NGUOI`, không phải `BAN_KINH_TRANH` (T860, D179).** Hai hằng
 * khác nhau vì chúng trả lời hai câu khác nhau: `BAN_KINH_TRANH` là *"hai thân
 * người cộng một khoảng thở"* và nó nuôi `TAM_CHAM_BONG` cùng phép cản đường,
 * còn hằng kia là *"xa bao nhiêu thì lớp vẽ còn đếm ra hai người"*. Gộp chúng
 * là buộc một con số của **lớp vẽ** đi quyết **ai đang giữ bóng**.
 *
 * Mỗi vòng đẩy **cả hai** phía, mỗi phía một nửa khoảng thiếu, nên không ai bị
 * thiên vị và tổng động lượng của phép sửa bằng không. Lặp tối đa `SO_VONG_TACH`
 * vòng vì đẩy cặp này ra có thể làm cặp khác chạm nhau.
 *
 * Trả về **mảng mới**; đầu vào không bị sửa.
 */
function kep(v: number, tu: number, den: number): number {
  return Math.min(Math.max(v, tu), den)
}

/**
 * Kẹp một điểm vào trong sân.
 *
 * ⚠️ **`trongSan` của `hinhHocSan.ts:92` là một VỊ TỪ (`boolean`), không phải
 * một phép kẹp** — `plan.md` mục 5 viết *"đích luôn được `trongSan` kẹp"* và
 * câu ấy không dựng được như đã viết. Ở đây dựng phép kẹp, rồi phép kiểm dùng
 * `trongSan` đúng việc của nó: **khẳng định** kết quả.
 *
 * ⚠️ **Dời từ `mucDich.ts` sang đây ở T863**, vì `tachChen` nay cần nó và
 * `mucDich.ts` **nhập từ** `coHoc.ts` — để nó ở đó rồi nhập ngược là một **vòng
 * phụ thuộc**, còn nhân bản nó là dựng hai bản chép tay của một phép kẹp, đúng
 * bài học của **T825**. `mucDich.ts` nhập lại, nên mọi nơi gọi cũ không đổi.
 */
export function kepTrongSan(d: Diem): Diem {
  return { x: kep(d.x, 0, DAI_SAN), y: kep(d.y, 0, RONG_SAN) }
}

export function tachChen(
  cac: readonly Diem[],
  nganSach?: readonly number[],
): readonly Diem[] {
  const x = cac.map((d) => d.x)
  const y = cac.map((d) => d.y)
  /*
    Quãng mà phép tách đã dời **từng** thực thể, cộng dồn qua mọi vòng đẩy.
    Cộng dồn chứ không đo một vòng: hai mươi bốn vòng mỗi vòng dời một chút thì
    tổng vẫn phải nằm trong ngân sách, nếu không thì vòng lặp tự nó là một
    đường lách.
  */
  const daDoi = cac.map(() => 0)

  for (let vong = 0; vong < SO_VONG_TACH; vong += 1) {
    let conChen = false
    for (let i = 0; i < cac.length; i += 1) {
      for (let j = i + 1; j < cac.length; j += 1) {
        const dx = x[j]! - x[i]!
        const dy = y[j]! - y[i]!
        const d = Math.hypot(dx, dy)
        if (d >= SAN_GIAN_NGUOI) continue
        conChen = true

        // Trùng khít thì không có hướng để đẩy — lấy hướng theo chỉ số.
        const huong =
          d === 0
            ? huongGoTrung(i * 31 + j)
            : { x: dx / d, y: dy / d }
        const nua = (SAN_GIAN_NGUOI + LE_TACH - d) / 2
        /*
          Mỗi phía được dời **nhiều nhất** phần ngân sách còn lại của chính nó.
          Kẹp **từng phía riêng**, không kẹp tổng: hai người có thể còn hai
          phần dư rất khác nhau — một người vừa nước rút hết trần, người kia
          đang đứng — và lấy phần nhỏ hơn cho cả hai là phạt oan người còn dư.
        */
        const duI = nganSach ? Math.max(0, nganSach[i]! - daDoi[i]!) : Infinity
        const duJ = nganSach ? Math.max(0, nganSach[j]! - daDoi[j]!) : Infinity
        const nuaI = Math.min(nua, duI)
        const nuaJ = Math.min(nua, duJ)
        x[i] = x[i]! - huong.x * nuaI
        y[i] = y[i]! - huong.y * nuaI
        x[j] = x[j]! + huong.x * nuaJ
        y[j] = y[j]! + huong.y * nuaJ
        daDoi[i] = daDoi[i]! + nuaI
        daDoi[j] = daDoi[j]! + nuaJ
      }
    }
    if (!conChen) break
  }

  /*
    ❗❗ **KẸP SÂN, VÀ KẸP Ở CUỐI — T863, `plan.md` D183.**

    Trước T863 hàm này sửa `x`/`y` **tự do**, không kẹp sân, và nó như vậy từ
    spec 007. Lỗ ấy chỉ **nổ** khi lát 1 của spec 009 được cắm: trước đó đội
    hình co giãn **song song** nên không bao giờ có cụm người bị ép vào vạch,
    còn `kep-sau-hang-thu` đặt **cả hàng thủ lên một đường việt vị** có thể sát
    vạch vôi và `kem-nguoi` dán hậu vệ lên tiền đạo. Đo được: **160** ô-mốc ra
    ngoài sân trên 59.380 mốc, **toàn ô 1–4, 6, 12–15** — tức **toàn hậu vệ** —
    lệch lớn nhất **0,78 m**, đúng một nửa `(SAN_GIAN_NGUOI + LE_TACH)/2`, tức
    **đúng một cú dời**.

    📌 **Ở CUỐI, không trong vòng đẩy**, và có hai lý do:

      1. Kẹp giữa vòng làm phép đẩy **đọc một vị trí rồi ghi một vị trí khác**,
         nên những vòng còn lại không hội tụ về cùng chỗ — số vòng thành một
         tham số của kết quả.
      2. `daDoi` cộng dồn cú dời **trước** khi kẹp, nên nó **ước lượng CAO** so
         với quãng thật. Đó là chiều an toàn cho ngân sách của AC-38: hàm tiêu
         ngân sách cho một cú dời mà phép kẹp đã ăn bớt. Chiều ngược — kẹp rồi
         mới cộng — cho phép tiêu ngân sách hai lần ở biên.

    🧮 **Và phép kẹp KHÔNG thể phá ngân sách**, chứng minh được chứ không chỉ
    đo: điểm vào luôn **trong sân**, nên với mỗi trục, điểm bị kẹp nằm **giữa**
    điểm vào và điểm đã đẩy. Nên `|kẹp − vào| ≤ |đẩy − vào|` trên từng trục, và
    do đó cả trên chuẩn Euclid. `coHoc.test.ts` ghim đúng tính chất ấy.

    ⚠️ **Cái giá, nói ra chứ không che:** một cặp bị ép vào **góc** sân thì
    không còn đủ chỗ cho `SAN_GIAN_NGUOI`, nên sau phép kẹp **vẫn còn** cặp gần
    hơn sàn. Đó là hình học, không một lỗi: *"trong sân"* là bất biến **cứng**,
    *"giãn 3,8 m"* là **mục tiêu**. Phép kiểm ghim đúng thứ tự ấy.
  */
  return cac.map((_, i) => kepTrongSan({ x: x[i]!, y: y[i]! }))
}

/**
 * Đích đã dời để đường đi **vòng qua** người cản, thay vì xuyên qua anh ta.
 *
 * Chọn người cản **gần nhất** nằm giữa ta và đích, có khoảng cách vuông góc tới
 * đường đi nhỏ hơn `BAN_KINH_TRANH`. Dời đích sang bên **đối diện** với anh ta,
 * một đoạn đúng bằng bán kính tránh.
 *
 * Không ai cản thì trả về **chính cái đích cũ** — hàm này không được tự ý bẻ
 * đường khi đường đang thông.
 */
export function tranhNguoi(
  tu: Diem,
  dich: Diem,
  canTranh: readonly Diem[],
): Diem {
  const dx = dich.x - tu.x
  const dy = dich.y - tu.y
  const dai = Math.hypot(dx, dy)
  if (dai === 0) return dich

  const ux = dx / dai
  const uy = dy / dai

  let gan: { t: number; lech: number } | null = null
  for (const ai of canTranh) {
    const rx = ai.x - tu.x
    const ry = ai.y - tu.y
    // Chiếu lên đường đi: `t` là quãng dọc đường, `lech` là khoảng vuông góc.
    const t = rx * ux + ry * uy
    if (t <= 0 || t >= dai) continue
    const lech = rx * -uy + ry * ux
    if (Math.abs(lech) >= BAN_KINH_TRANH) continue
    if (!gan || t < gan.t) gan = { t, lech }
  }

  if (!gan) return dich

  /*
    Dời sang phía ĐỐI DIỆN người cản. `lech === 0` là trường hợp anh ta đứng
    đúng trên đường — lúc ấy hai bên đều được, nên chọn một bên cố định để phép
    tính vẫn tất định (P1).
  */
  const ben = gan.lech > 0 ? -1 : 1
  return {
    x: dich.x + -uy * ben * BAN_KINH_TRANH,
    y: dich.y + ux * ben * BAN_KINH_TRANH,
  }
}

/**
 * Một phần ba sân nhà của thủ môn, theo **mét** — AC-30.7 của spec 005.
 *
 * Dùng hằng số sân của `hinhHocSan.ts` (T703) chứ không viết lại 105 ở đây:
 * viết lại là dựng nguồn sự thật thứ hai cho kích thước sân.
 */
export const MOT_PHAN_BA_SAN = DAI_SAN / 3

/**
 * Kẹp **ĐÍCH** của thủ môn vào một phần ba sân của anh ta (T714).
 *
 * ⚠️ Kẹp ĐÍCH, không kẹp vị trí. Hai thứ khác nhau, và chỗ khác nhau ấy là cả
 * lý do hàm này nằm ở engine chứ không ở lớp vẽ:
 *
 * - Kẹp **vị trí** nghĩa là để thủ môn chạy ra giữa sân rồi **giật** anh ta về,
 *   tức một bước dịch không qua phép kẹp gia tốc — vỡ AC-38.2, và trên hình thì
 *   trông như teleport.
 * - Kẹp **đích** nghĩa là anh ta **không bao giờ nhắm** ra khỏi dải, nên cơ học
 *   tự lo phần còn lại và mọi trần vận tốc còn nguyên.
 *
 * Spec 006 từng kẹp ở lớp vẽ (T622) vì lúc ấy chưa có toạ độ mét; bộ kiểm chạy
 * ở `environment: node` không nhìn tới lớp ấy, nên 1.291 phép kiểm xanh trong
 * khi thủ môn chạy tới giữa sân. Ở đây thì phép kiểm với tới được.
 */
export function kepDichThuMon(dich: Dich, ben: BenSan): Dich {
  const tu = ben === 'nha' ? 0 : DAI_SAN - MOT_PHAN_BA_SAN
  const den = ben === 'nha' ? MOT_PHAN_BA_SAN : DAI_SAN
  return { x: Math.min(Math.max(dich.x, tu), den), y: dich.y }
}

/**
 * Cú dời của `tachChen` **không được đẩy thủ môn xa thêm** khỏi một phần ba
 * sân của anh ta (T865, D185).
 *
 * ❗❗ **Đây KHÔNG phải phép "kẹp vị trí" mà chú thích trên vừa bác.** Chỗ khác
 * nhau là cả lý lẽ của hàm này, nên nó phải nói rõ:
 *
 * - **Kẹp vị trí** lấy một vị trí do **phép bước** sinh ra rồi giật nó về. Đó
 *   là một dịch chuyển **không qua** phép kẹp gia tốc ⇒ vỡ AC-38.2, và trên
 *   hình trông như teleport. Đúng thứ `kepDichThuMon` được viết để tránh.
 * - **Hàm này** chỉ lấy lại một phần của cú dời mà **chính `tachChen`** vừa
 *   thêm — một cú dời vốn đã không qua phép kẹp gia tốc nào. Nó **giảm** độ
 *   lớn dịch chuyển của mốc ấy, không bao giờ tăng.
 *
 * 🧮 **Bất biến, chứng minh được:** trần lấy là `max(giới hạn, x trước khi
 * tách)`, nên nếu thủ môn đã ở **ngoài** dải trước khi tách thì hàm này **giữ
 * nguyên** chỗ ấy chứ không kéo anh ta vào. Tức *"độ ra khỏi dải"* sau phép
 * tách **không bao giờ lớn hơn** trước phép tách — và `x` sau luôn nằm giữa
 * `x` trước và `x` đã tách.
 *
 * 📊 **Vì sao nó cần có:** `T865` tắt ngân sách của phép tách, nên vòng cấm
 * đông người đẩy thủ môn qua vạch một phần ba. Đo được trên 3 mã:
 * **0,3247%** số mốc ra khỏi dải, so với cổng **0,1%** của AC-49.1 (spec 011,
 * `batBienSaBan.test.ts`) — một AC **người dùng đã chốt**, nên nó không được
 * ghim lại.
 */
export function khongDayThuMonXaThem(
  xDaTach: number,
  xTruocTach: number,
  ben: BenSan,
): number {
  return ben === 'nha'
    ? Math.min(xDaTach, Math.max(MOT_PHAN_BA_SAN, xTruocTach))
    : Math.max(xDaTach, Math.min(DAI_SAN - MOT_PHAN_BA_SAN, xTruocTach))
}

/*
  ====================================================================
  BA ĐIỂM TRỌNG TÀI (T716, AC-38.10, quyết định D133).
  ====================================================================

  ⚠️ **Task này lấp một lỗ CRITICAL.** `viTriTrongTai` được `plan.md` nhắc
  **bốn lần** — sơ đồ mục 3, D133, bảng Contracts, bảng ánh xạ AC — nhưng bản
  đầu của `tasks.md` **không task nào tạo nó**, và bảng phủ AC trỏ AC-38.10 vào
  hai task chỉ *đo* chứ không *sinh*. Hệ quả nếu để nguyên: ba ô `REF`/`AR1`/
  `AR2` **tồn tại** trong lô mà không đường nào ghi toạ độ.

  Ba điểm này **KHÔNG được vẽ** trên sân 2D ở spec 007 — AC-38.10 nói rõ. Chúng
  chỉ có trong **dữ liệu khung hình**, để tệp xuất của AC-45.5 đọc được.

  Dải 15–35 m là con số **đã sửa**: dải cũ 15–25 m **bất khả thi về số học** với
  AC-38.1 và AC-38.2. Phép tính của D133: một quả phát bóng 70 m ở 25 m/s bay
  2,8 giây; trọng tài phải dịch tối thiểu 20 m nhưng tối đa đi được
  `9 · 2,8 − 6,75 = 18,45` m — **thiếu 1,55 m ở trường hợp thuận lợi nhất**.
  Người dùng chốt nới dải ngày 2026-11-23 chứ không cho trọng tài vượt trần cơ
  học, vì mục 9 của spec cấm tự hạ ngưỡng.
*/

/** Khoảng cách trọng tài chính NHẮM tới, giữa dải 15–35 m của AC-38.10. */
export const KHOANG_TRONG_TAI = 25

/**
 * Lề độ trễ của trọng tài chính, mét — con số của **mệnh đề (d)** AC-38.10.
 *
 * ⚠️ **Mệnh đề (d) là mệnh đề người dùng thêm ngày 2026-11-24 (câu 25), và nó
 * tồn tại vì dải 15–35 m KHÔNG dựng nổi trên vị trí thật.** Đích thì đúng tâm
 * dải — đo 20 mã cho trung vị **25,00 m** — nhưng vị trí thật trễ hơn đích, và
 * độ trễ ấy bị chặn dưới bởi chính hai AC khác: đổi từ *chạy về phía bóng 9 m/s*
 * sang *chạy ra xa 9 m/s* thì **AC-38.11** cho 90°/s nên mất **2 giây**, mà trong
 * 2 giây ấy **AC-38.4** kẹp người chạy lùi ở **4 m/s**. Quả bóng đi 18 m, trọng
 * tài đi ≤ 8 m sai hướng → khe hở đổi ~16–20 m trong MỘT lần pha bóng đổi chiều,
 * trong khi dải 15–35 m chỉ cho 10 m dư mỗi phía.
 *
 * ⚠️ **Con số này đã PHẢI đo lại một lần, đúng như ghi chú cũ của nó dự.** Ở
 * T716 nó là **20 m** (đo 19,87), nhưng lúc ấy quả bóng còn bị kẹp chung trần
 * 9 m/s với người. **T726** cho bóng vật lý thật — tới **30 m/s** — và phép
 * kiểm mệnh đề (d) **đỏ ngay**, đo lại được **46,48 m**.
 *
 * Người dùng chốt 2026-11-24 (câu 26): đổi neo sang **chỗ pha bóng sắp tới** và
 * nới lề lên **50 m** (đo 48,09 trên 20 mã / 113.460 mốc, dư 1,91).
 *
 * **Vì sao không nhỏ hơn được, và đây là số học chứ không phải chính sách:**
 * `dienPha.ts` cho mỗi hành động đúng **2 giây**, trong khi hai tâm vùng cách
 * nhau tới **84 m**. Pha bóng nhảy 84 m trong 2 giây còn trọng tài đi được
 * `9 × 2 = 18` m, nên độ trễ **không thể nhỏ hơn ~33 m** dù neo vào đâu. Ba
 * chính sách đã đo: bám quả bóng **46,5 m**, bám chỗ pha bóng **37,9 m** (10
 * mã) / **48,1 m** (20 mã). Đã kiểm đuôi ấy là **vật lý chứ không phải lỗi**:
 * quả bóng không teleport lần nào, nhảy xa nhất **đúng 30,00 m** giữa hai mốc,
 * tức đúng `30 m/s × 1 s`.
 *
 * ⚠️ **Cái giá đã nói trước khi chốt:** 50 m cho trọng tài cách bóng 0–75 m
 * trên một sân dài 105 m, nên mệnh đề (d) nay chỉ còn bắt được loại lỗi "điểm
 * trọng tài chết hẳn hoặc bay loạn", không còn bắt được "đứng sai chỗ".
 */
export const LE_DO_TRE_TRONG_TAI = 50

/** Số hướng thử quanh quả bóng — 64 hướng, tức mỗi 5,625°. */
export const SO_HUONG_TRONG_TAI = 64

/**
 * Lề trong của sân cho đường chạy hai trợ lý, mét.
 *
 * ⚠️ **Đích nằm ĐÚNG trên đường biên là chưa đủ.** `buocCoHoc` xoay vector vận
 * tốc ở cổng quay (bước 3) mà **giữ nguyên độ lớn**, nên một trợ lý đang chạy
 * dọc biên mà đổi chiều sẽ có một thành phần vận tốc **vuông góc** với biên
 * trong vài bước — và nó mang ô ấy ra ngoài sân. Phép kiểm T725 bắt được
 * **292 mốc** như thế ở hai ô `AR1`/`AR2` (ô `REF` không góp mốc nào).
 *
 * 3 m đủ để thấm cú lệch ấy: thành phần vuông góc không vượt tốc độ hiện tại,
 * và một bước dài 0,5 giây ở 4 m/s là 2 m. Cái giá: khi hậu vệ cuối cùng vào
 * sát đường biên ngang, trợ lý **lệch tối đa 3 m** — một con số, đúng thứ mệnh
 * đề (c) của AC-38.10 đòi nêu.
 */
export const LE_DUONG_BIEN_TRO_LY = 3

/** Lề trong của sân cho đích trọng tài chính, mét — cùng lý do, cùng phép đo. */
export const LE_TRONG_SAN_TRONG_TAI = 4


/**
 * Lề tối thiểu giữa trọng tài và đường chuyền, mét — mệnh đề (b) của AC-38.10.
 *
 * Nêu bằng số chứ không để "không nằm trên đường": một điểm cách đường 1 cm vẫn
 * "không nằm trên" về mặt hình học mà vẫn chắn đúng đường bóng.
 */
export const LE_NGOAI_DUONG_CHUYEN = 3

/** Ba đích của tổ trọng tài, bằng mét. */
export interface DichToTrongTai {
  readonly trongTai: Diem
  readonly troLy1: Diem
  readonly troLy2: Diem
}

/** Khoảng cách từ một điểm tới ĐOẠN thẳng `tu → den`. */
export function khoangToiDoan(diem: Diem, tu: Diem, den: Diem): number {
  const dx = den.x - tu.x
  const dy = den.y - tu.y
  const dai2 = dx * dx + dy * dy
  if (dai2 === 0) return Math.hypot(diem.x - tu.x, diem.y - tu.y)
  const t = Math.min(
    1,
    Math.max(0, ((diem.x - tu.x) * dx + (diem.y - tu.y) * dy) / dai2),
  )
  return Math.hypot(diem.x - (tu.x + t * dx), diem.y - (tu.y + t * dy))
}

/**
 * Toạ độ dọc (`x`) của **người cuối cùng ngoài thủ môn** của một đội.
 *
 * Người sâu nhất của một đội là **thủ môn**, nên đường việt vị — và chỗ đứng
 * của trợ lý biên — bám người sâu **thứ hai**. Bám người sâu nhất thì hai trợ
 * lý đứng cạnh hai khung thành cả trận.
 *
 * ⚠️ **Đây là chỗ DUY NHẤT định nghĩa ấy tồn tại (T825).** Trước T825 nó có
 * hai bản viết tay: một hàm nội bộ không xuất trong `tranLienTuc.ts` và một
 * đoạn viết thẳng trong thân vòng lặp AC-38.10(c) của `doCoHoc.ts`. Hai bản ấy
 * là hai chỗ để trôi khỏi nhau, và khi chúng trôi thì **AC-41.7 báo đạt ở bộ
 * đo mà sai trên sân** — bộ đo và engine không còn đo cùng một đại lượng.
 *
 * 📌 **"Ngoài thủ môn" là phép ĐẾM theo độ sâu, không phải phép đọc vai trò.**
 * Hàm không biết ai mang áo số 1: nó lấy phần tử **thứ hai** của danh sách đã
 * xếp theo độ sâu. Cả hai bản chép tay đều làm đúng thế, nên gộp chúng không
 * đổi một con số nào. Hệ quả phải nói ra: một đội đã mất thủ môn thì "người
 * cuối ngoài thủ môn" là người cuối **thật**. Đó là hành vi cũ, giữ nguyên.
 *
 * 📌 **`undefined` là một CÂU TRẢ LỜI, không phải một lỗi — và đó là lý do
 * chữ ký này trả `number | undefined` chứ không trả `number`.** Hai nơi gọi
 * muốn hai thứ khác nhau ở đúng chỗ danh sách rỗng: `tranLienTuc.ts` cần một
 * toạ độ để đặt trợ lý nên nó lui về tâm sân, còn bộ đo phải **bỏ qua lượt
 * đo** — đo một trợ lý so với một con số bịa ra là cộng một đơn vị rác vào
 * **mẫu số** của AC-38.10(c). Trả `number` kèm một đường lui dựng sẵn sẽ **ép
 * cả hai dùng một đường lui**, và một trong hai nơi mất đúng hành vi của nó.
 * Nên đường lui thuộc về **nơi gọi**.
 *
 * ⚠️ **Và nói cho đúng mức: HÔM NAY việc gộp hai đường lui sẽ KHÔNG đổi một
 * con số nào** — đếm bằng máy trên 10 mã, **241.360/241.360** lượt gọi có đúng
 * 11 ô và **0** lượt rỗng, nên nhánh ấy chưa bao giờ được chạm. Một bản nháp
 * của chú thích này khai rằng gộp chúng *"làm bẩn con số 11.958 mà
 * `doCoHoc.test.ts` ghim"*, và lượt thẩm đối kháng **bác** điều đó bằng cách
 * thử: bỏ hẳn nhánh lui của bộ đo ⇒ `tsc` sạch, bộ kiểm xanh, 11.958 y nguyên.
 * Nên lý lẽ ở đây là **rủi ro tương lai**, không phải một thiệt hại hiện tại:
 * ngày một đội hình ngắn đi làm nhánh ấy được chạm, hai nơi gọi phải sẵn sàng
 * khác nhau. Giữ một mệnh đề đúng-nhưng-mạnh-quá là cách một chú thích mất
 * uy tín.
 *
 * ⚠️ Một người thì trả **chính người ấy**, KHÔNG phải `undefined`: tầng
 * `?? xs[0]` này **cả hai** bản chép tay đều đã có, nên "dưới 2 người" không
 * phải một ca duy nhất mà là **hai** ca, và chỉ ca **rỗng** là chỗ hai bản cũ
 * khác nhau. Lẫn hai ca ấy vào nhau là đổi hành vi của cả hai nơi gọi.
 */
export function hangThuCuoiNgoaiThuMon(
  cacO: readonly Diem[],
  ben: BenSan,
): number | undefined {
  const xs = cacO.map((d) => d.x)
  // Đội nhà giữ khung ở `x` nhỏ, đội khách ở `x` lớn: sâu nhất lên đầu bảng.
  xs.sort(ben === 'nha' ? (a, b) => a - b : (a, b) => b - a)
  return xs[1] ?? xs[0]
}

/**
 * Đích của ba điểm trọng tài ở một mốc.
 *
 * **Trọng tài chính** đứng cách bóng `KHOANG_TRONG_TAI` mét, lệch **vuông góc**
 * với đường chuyền đang diễn. Vuông góc chứ không tuỳ ý: đó là hướng làm mệnh đề
 * (b) đúng **bằng cấu trúc** — ở khoảng cách 25 m theo phương vuông góc thì ông
 * ta cách đường chuyền đúng 25 m, dư xa hơn lề 3 m. Không có đường chuyền nào
 * đang diễn thì lệch theo một hướng cố định, để phép tính vẫn tất định (P1).
 *
 * **Hai trợ lý** chạy trên hai đường biên dọc, mỗi người **ngang hàng hậu vệ
 * cuối cùng** của nửa sân mình phụ trách — mệnh đề (c).
 *
 * Hàm trả **đích**, không trả vị trí. Ba điểm ấy đi tới đích qua chính
 * `buocCoHoc` như mọi người khác, nên chúng **không teleport** và AC-38.2 đúng
 * cho chúng y như cho cầu thủ — đúng điều D133 chốt.
 */
/** Điểm nằm trong sân và cách mọi đường biên ít nhất `LE_TRONG_SAN_TRONG_TAI`. */
function trongSanCoLe(d: Diem): boolean {
  const le = LE_TRONG_SAN_TRONG_TAI
  return (
    trongSan(d.x, d.y) &&
    d.x >= le &&
    d.x <= DAI_SAN - le &&
    d.y >= le &&
    d.y <= RONG_SAN - le
  )
}

/** `x` của một trợ lý, kẹp vào trong sân theo `LE_DUONG_BIEN_TRO_LY`. */
function xTroLy(x: number): number {
  return Math.min(
    Math.max(x, LE_DUONG_BIEN_TRO_LY),
    DAI_SAN - LE_DUONG_BIEN_TRO_LY,
  )
}

export function viTriTrongTai(
  bong: Diem,
  duongChuyen: { readonly tu: Diem; readonly den: Diem } | null,
  hangThuCuoi: { readonly nha: number; readonly khach: number },
  viTriHienTai: Diem,
): DichToTrongTai {
  /*
    Thử `SO_HUONG_TRONG_TAI` hướng quanh quả bóng, tất cả cách bóng ĐÚNG
    `KHOANG_TRONG_TAI`, rồi lọc hai lần và chọn hướng **GẦN CHỖ ĐANG ĐỨNG NHẤT**.

    Hai bản trước đều sai, và sai theo hai kiểu khác nhau — cả hai đều đo được:

    1. **Một hướng vuông góc rồi kẹp vào sân.** Phép kẹp kéo trọng tài về sát
       bóng: **376/5.640 mốc** ngoài dải [15; 35], chỗ gần nhất **0,52 m** — ông
       ta đứng ngay trên quả bóng ở những pha sát biên.
    2. **16 hướng, chọn hướng XA ĐƯỜNG CHUYỀN NHẤT.** Khoảng cách tới bóng nay
       đúng 25 m **theo cấu trúc**, nhưng đích **nhảy sang phía đối diện** mỗi
       lần đường chuyền đổi chiều, và trọng tài phải **đi xuyên qua quả bóng**
       để tới đó. Đo trên 5 trận: **1.471/28.440 mốc (5,17%)** có khoảng cách
       **dưới 15 m**, trung vị của chúng 11,2 m — gần hết số vi phạm nằm ở đầu
       GẦN của dải, không phải đầu xa.

    Chọn hướng gần chỗ đang đứng nhất thì đích **đi liền** theo quả bóng: nó
    giữ nguyên phía, nên trọng tài không bao giờ phải băng qua bóng. Quy tắc này
    vẫn **thuần và tất định** (P1) — nó đọc vị trí hiện tại, không đọc đồng hồ.
  */
  let tot: Diem | null = null
  let dTot = Infinity
  let duTot: Diem | null = null
  let xaNhat = -Infinity
  for (let k = 0; k < SO_HUONG_TRONG_TAI; k += 1) {
    const goc = (k * Math.PI * 2) / SO_HUONG_TRONG_TAI
    const thu = {
      x: bong.x + Math.cos(goc) * KHOANG_TRONG_TAI,
      y: bong.y + Math.sin(goc) * KHOANG_TRONG_TAI,
    }
    if (!trongSanCoLe(thu)) continue
    const xaDuong = duongChuyen
      ? khoangToiDoan(thu, duongChuyen.tu, duongChuyen.den)
      : KHOANG_TRONG_TAI
    // Dự bị: nếu KHÔNG hướng nào đủ lề thì lấy hướng xa đường chuyền nhất.
    if (xaDuong > xaNhat) {
      xaNhat = xaDuong
      duTot = thu
    }
    if (xaDuong < LE_NGOAI_DUONG_CHUYEN) continue
    const d = Math.hypot(thu.x - viTriHienTai.x, thu.y - viTriHienTai.y)
    if (d < dTot) {
      dTot = d
      tot = thu
    }
  }

  /*
    Không hướng nào trong sân thì lùi về tâm sân — chỉ xảy ra nếu bóng ra ngoài
    biên, mà lúc ấy pha bóng đã chết.
  */
  const chon = tot ?? duTot ?? { x: DAI_SAN / 2, y: RONG_SAN / 2 }

  return {
    trongTai: chon,
    troLy1: { x: xTroLy(hangThuCuoi.nha), y: LE_DUONG_BIEN_TRO_LY },
    troLy2: { x: xTroLy(hangThuCuoi.khach), y: RONG_SAN - LE_DUONG_BIEN_TRO_LY },
  }
}
