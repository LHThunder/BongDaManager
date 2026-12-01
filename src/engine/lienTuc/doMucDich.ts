import type { PositionId } from '../../domain/types'
import { TAM_X } from '../hinhHocSan'
import { LE_TOC, LE_TRON_MET } from './doCoHoc'
import { CHI_SO_TRONG_TAI } from './moc'
import { NGUONG_DUNG_YEN, type TepXuat } from './tepXuat'

/*
  ====================================================================
  BỘ ĐO MỤC ĐÍCH & HÌNH KHỐI, CHẠY TRÊN CHÍNH TỆP XUẤT (T822, D159).
  ====================================================================

  File **mới**, không nhồi vào `doCoHoc.ts` — **D159**: file ấy 749 dòng, xuất
  **đúng một** hàm đo và không có registry vế, nên 36 AC mới vào trong thân một
  hàm vốn đã dài là làm cả hai bộ đo không đọc được nữa. Hai bộ đo tách ra thì
  `doCoHoc.ts` giữ nguyên vai trò **lưới canh không-tệ-đi** của mười một vế nợ
  spec 007 — một việc khác hẳn việc đo AC mới.

  **DÙNG LẠI từ `doCoHoc.ts`, không chép:** `LE_TRON_MET` và `LE_TOC` nhập
  thẳng — và nhập `LE_TOC` là **đã** dùng `LE_QUANG` cùng `DT_NHO_NHAT`, vì
  `doCoHoc.ts:223` khai `LE_TOC = LE_QUANG / DT_NHO_NHAT`. Nhập thêm hai cái tên
  kia để **không dùng** chúng là một dòng `import` mà `noUnusedLocals` chặn, nên
  quan hệ ấy được ghi ở đây bằng chữ thay vì bằng một hằng số bắc cầu. Cả bốn
  dẫn xuất từ `SO_LE_MET` của tệp, và đặt lại một bản thứ hai ở đây là dựng đúng
  chỗ sẽ trôi.

  ⚠️ **`bangCot` thì PHẢI chép, và đây là lý do.** `doCoHoc.ts:290` khai nó là
  `function bangCot` **không xuất**, mà `T822` **không có `doCoHoc.ts` trong
  danh sách file** — nên không được thêm một từ `export` vào đó ở task này.
  Bản chép dưới đây giữ nguyên tính chất quan trọng duy nhất của khuôn ấy: **tra
  cột bằng TÊN, không bằng số thứ tự**. `D151` thêm một cột vào khối mỏng, và
  một bộ đo đếm cột bằng tay sẽ **im lặng đo nhầm đại lượng** ngày cột ấy vào.
  📌 Việc hợp nhất hai bản thuộc một task có `doCoHoc.ts` trong danh sách file
  (`T825` là task gần nhất đang mở `doCoHoc.ts`) — xem ghi chú ở `saiTrongTasks`
  của bản thiết kế này.

  ⚠️ **Năm vế dưới đây đều là mệnh đề mức TRẬN, theo khuôn AC-38.9**
  (`doCoHoc.ts:716-746`): `o = 'TRAN'`, `giay = 0`, **một** mẫu cho một mệnh đề
  về cả trận. Lý do không phải tiết kiệm: cả năm AC nói *"ở ít nhất 70% số
  mốc"*, *"hệ số tương quan đo trên cả trận"*, *"tỉ lệ ấy dưới 10%"* — thứ
  **vi phạm được** là **tỉ lệ**, không phải một mốc lẻ. Đẩy mỗi mốc lệch dải
  thành một `ViPham` là đổi nghĩa của AC và đồng thời dựng ~80.000 đối tượng
  một mã cho một con số duy nhất.

  ⚠️ **`soMau` ở đây đếm MẪU NỀN — TRỪ hai vế, và chỗ trừ ấy phải nói ra.**
  `AC-40.3` và `AC-40.5` là mệnh đề **mức trận cho mỗi đội**, nên `soMau` của
  chúng là **2** — số **mệnh đề**, không phải số mốc. Mẫu nền thật của chúng
  nằm ở `soDo['AC-40.3:soMoc-<đội>']` và `soDo['AC-40.5:soMocCoBong-<đội>']` /
  `soMocKhongBong`, và `doMucDich.test.ts` **ghim** những con số ấy. 🐞 Bản
  nháp chỉ khẳng định `soMau`, nên hai `it` mang nhãn ⚠️ CHỐNG RỖNG của hai vế
  ấy **vẫn xanh trên một tệp hai mốc** — tức chúng không chống rỗng gì. Lượt
  thẩm đối kháng bắt được bằng cách chạy đúng tệp hai mốc ấy.

  ⚠️ **Với ba vế còn lại thì `soMau` đếm MẪU NỀN, không đếm mệnh đề.** `soMau['AC-40.1']` là số
  **mốc thoả điều kiện lọc** — đúng cái mẫu số mà *"ít nhất 70%"* nói tới. Một
  vế 0 mẫu trả về "không vi phạm" y hệt một vế đã đo xong và đạt; `soMau` là thứ
  duy nhất phân biệt hai chuyện ấy, nên nó là **nửa quan trọng hơn** của kết quả
  và `VE_CHUA_CO_MAU_MUC_DICH` khai thẳng những vế hôm nay rỗng.

  ⚠️ **`soDo` là trường THỨ BA, và nó có mặt vì `{ viPham, soMau }` KHÔNG CHỞ
  NỔI con số `T823` phải báo.** `T823` đòi *"dải dọc khối, m"* và *"tương quan
  Pearson"* — hai con số mà một danh sách vi phạm **rỗng** (vế đạt) không mang
  theo được. Không có `soDo` thì con số nền chỉ tồn tại trong một `console.log`,
  đúng thứ mà điều kiện ra của `T823` ("ghi vào bảng mục 9") không nhận.
*/

/** Một vi phạm đo được trên tệp — cùng hình dạng `ViPham` của `doCoHoc.ts`. */
export interface ViPhamMucDich {
  /** Mã AC, ví dụ `AC-40.1`. */
  readonly ve: string
  /** Giây trong trận; **0** cho mọi mệnh đề mức trận (khuôn AC-38.9). */
  readonly giay: number
  /** `TRAN` cho mọi mệnh đề mức trận; mã ngắn của ô cho mệnh đề mức mốc. */
  readonly o: string
  readonly doDuoc: number
  readonly nguong: number
  readonly ghiChu: string
}

export interface KetQuaDoMucDich {
  readonly viPham: readonly ViPhamMucDich[]
  /** Số mẫu **nền** của từng vế — 0 nghĩa là vế ấy **rỗng**, không phải đạt. */
  readonly soMau: Readonly<Record<string, number>>
  /**
   * Những con số **đo được** mà `T823` ghi vào `plan.md` mục 9: trung bình dải,
   * hệ số tương quan, tỉ lệ. Một vế **đạt** không sinh `ViPham` nào, nên nếu
   * không có bảng này thì con số nền của một vế đạt **không tồn tại ở đâu cả**.
   */
  readonly soDo: Readonly<Record<string, number>>
}

/** Các vế mà bộ đo này canh. */
export const CAC_VE_MUC_DICH = [
  'AC-40.1',
  'AC-40.2',
  'AC-40.3',
  'AC-40.5',
  'AC-41.4',
  'AC-41.6',
  'AC-41.7',
] as const

export type VeMucDich = (typeof CAC_VE_MUC_DICH)[number]

/**
 * Những vế mà tệp hôm nay **không có mẫu** để đo, kèm lý do.
 *
 * Hôm nay **rỗng** — đo trên 10 mã `MA_TRAN_CO_DINH` ngày 2026-11-29, cả năm vế
 * có mẫu bốn chữ số trở lên. Hằng này tồn tại dù rỗng vì nó là **chỗ phải khai**
 * khi một vế mất mẫu: `doCoHoc.ts` đã mất và được một vế đúng theo cách ấy ở
 * T816, và chỗ duy nhất nói ra điều đó là hằng tương ứng của nó.
 */
export const VE_CHUA_CO_MAU_MUC_DICH: readonly VeMucDich[] = []

/*
  ====================================================================
  CÁC NGƯỠNG — NGUYÊN VĂN TỪ `spec.md`, VÀ LỀ THÌ DẪN XUẤT.
  ====================================================================
*/

/**
 * Lề của phép so một **dải**, m.
 *
 * Một dải là hiệu của **hai** toạ độ đã làm tròn, nên sai số của nó là
 * `2 · LE_TRON_MET`, **không** phải `LE_QUANG` — con số kia là lề của một
 * `hypot` trên **bốn** toạ độ (`doCoHoc.ts:211`) và dùng nó ở đây là nới lề
 * gấp đôi mà không có lý do nào.
 */
export const LE_DAI = 2 * LE_TRON_MET

/** AC-40.1: dải **dọc** của mười người ngoài thủ môn, m. */
export const DAI_DOC_THAP = 30
export const DAI_DOC_CAO = 40

/** AC-40.2 và AC-40.5: dải **ngang** của mười người ấy, m. */
export const DAI_NGANG_THAP = 35
export const DAI_NGANG_CAO = 45

/** AC-40.1 và AC-40.2: tỉ lệ mốc thoả dải tối thiểu. */
export const TI_LE_MOC_TOI_THIEU = 0.7

/** AC-40.3: hệ số tương quan Pearson tối thiểu. */
export const TUONG_QUAN_TOI_THIEU = 0.6

/** AC-40.5: chênh dải ngang có bóng − không bóng, m. */
export const CHENH_NGANG_TOI_THIEU = 5

/** AC-41.6: trần tỉ lệ lượt *"không tham gia mà đứng im"*. */
export const TI_LE_DUNG_IM_TOI_DA = 0.1

/**
 * AC-41.4: góc tối thiểu giữa **hai nhóm hướng**, độ — và phép so là **>**.
 *
 * ⚠️ **Spec viết *"cách nhau TRÊN 90°"*, nên 90° chẵn KHÔNG tính.** Một `>=` ở
 * đây là tự nới AC một bậc, và `doMucDich.test.ts` có một ca ngược bơm đúng
 * **90,000°** để đòi vế này **đỏ** — nên chỗ ấy không trôi được.
 */
export const GOC_HAI_NHOM_TOI_THIEU = 90

/**
 * AC-41.4: góc tối đa **trong** một nhóm hướng, độ.
 *
 * ⚠️⚠️ **Hằng này được KHAI mà KHÔNG được dùng trong phép đo, và đó là một
 * lựa chọn phải nói ra.** Spec định nghĩa *"nhóm hướng"* là một tập vectơ lệch
 * nhau dưới 45°, rồi đòi *"ít nhất hai nhóm cách nhau trên 90°"*. Phép đo dưới
 * đây **không gom nhóm**; nó đo **góc lớn nhất giữa hai vectơ bất kỳ** rồi so
 * với 90°. Hai cách cho **cùng** kết luận, và đây là lý do:
 *
 * - Có hai vectơ lệch **> 90°** ⟹ mỗi vectơ ấy tự nó là một nhóm hợp lệ (một
 *   tập một phần tử có độ rộng 0 < 45°), và hai nhóm ấy cách nhau > 90°. ⟸ đủ.
 * - Có hai nhóm cách nhau > 90° ⟹ lấy một đại diện mỗi nhóm thì hai vectơ ấy
 *   cách nhau > 90°, nên góc lớn nhất cũng > 90°. ⟸ cần.
 *
 * 📌 **Và cách này TẤT ĐỊNH, còn phép gom nhóm thì không.** Gom tham lam phụ
 * thuộc **thứ tự** quét: cùng 22 vectơ, quét từ ô 0 hay từ ô 21 cho hai cách
 * chia nhóm khác nhau. Một phép đo mà kết quả đổi theo thứ tự ô là một phép đo
 * không ghim được. Góc lớn nhất là một đại lượng của **tập**, không của thứ tự.
 *
 * 📌 Số nhóm **đọc được** vẫn được báo, qua `soDo['AC-41.4:soCungChiem']` —
 * đếm số cung 45° có vectơ. Đó là một **xấp xỉ** (một nhóm thật có thể nằm vắt
 * qua hai cung), nên nó là con số để **xem**, không phải con số để **gác**.
 */
export const GOC_TRONG_NHOM_TOI_DA = 45

/** AC-41.4: vectơ **không dài hơn** ngưỡng này thì không vào mẫu, m. */
export const QUANG_VECTO_TOI_THIEU = 0.2

/** AC-41.4: tỉ lệ **cặp mốc** tối thiểu phải có hai nhóm hướng. */
export const TI_LE_CAP_MOC_TOI_THIEU = 0.7

/** AC-41.7: trần tỉ lệ mốc người tấn công **vượt qua** hàng thủ đối phương. */
export const TI_LE_VUOT_TOI_DA = 0.2

/**
 * Lề **góc** của phép so 90°, độ — dẫn xuất, không chọn.
 *
 * Một vectơ dài đúng `QUANG_VECTO_TOI_THIEU` là vectơ **ngắn nhất còn vào
 * mẫu**, nên nó mang sai số hướng **lớn nhất**: hai đầu mỗi đầu lệch tới
 * `LE_TRON_MET` mỗi trục ⇒ thành phần vuông góc lệch tới `LE_DAI · √2`, tức
 * `atan(LE_DAI · √2 / 0,2)` ≈ **4,05°**. Góc giữa **hai** vectơ cộng hai lần
 * sai số ấy ⇒ **8,09°**.
 *
 * 📌 **Lề này được BÁO, không được CỘNG** — cùng quy ước với `LE_TOC` ở AC-41.6
 * ngay dưới: nới ngưỡng 90° thêm 8° là tự cho mình một tỉ lệ cao hơn thực tế.
 * Số cặp mốc nằm trong dải ấy ở `soDo['AC-41.4:capMoHoGoc']`, và nó là **thước
 * đo độ tin** của con số chính.
 */
export const LE_GOC_CAP =
  (2 * 180 * Math.atan((LE_DAI * Math.SQRT2) / QUANG_VECTO_TOI_THIEU)) / Math.PI

/** Mã vai trò thủ môn. Kiểu `PositionId` nên đổi danh mục là lỗi biên dịch. */
const VAI_TRO_THU_MON: PositionId = 'GK'

/** Số ô người mỗi bên, **suy ra** từ bố cục lô của `moc.ts`, không gõ tay 11. */
const SO_O_MOI_BEN = CHI_SO_TRONG_TAI / 2

interface Cot {
  readonly t: number
  readonly bong: Readonly<Record<string, number>>
  readonly nguoi: Readonly<Record<string, number>>
  readonly soCotNguoi: number
  readonly goc: number
}

/**
 * Bảng tra cột, dựng **từ hàng tiêu đề của chính tệp**.
 *
 * 📌 Chép từ `doCoHoc.ts:290` **vì hàm ấy không được xuất** và `T822` không có
 * `doCoHoc.ts` trong danh sách file — xem khối chú thích đầu file.
 *
 * ⚠️ **Và bản chép này đòi ÍT cột hơn bản gốc — nói ra chứ không để lặng lẽ.**
 * `doCoHoc.ts` đòi `['x','y','z','nguoi_giu']` cho bóng và
 * `['x','y','huong_nguoi']` cho người; bản này chỉ đòi `['x','y','nguoi_giu']`
 * và `['x','y']`. Đó là **đúng**, không phải một chỗ nới: bộ đo mục đích không
 * đọc `z` của bóng và không đọc `huong_nguoi`, nên đòi chúng là đòi một cột mà
 * mình không dùng — một phép kiểm sẽ đỏ vì lý do sai. Nhưng hai danh sách khác
 * nhau là hai chỗ để trôi khỏi nhau, nên khác biệt ấy được ghi ở đây và được
 * một `it` canh (*"thiếu một cột bắt buộc thì ĐỎ NGAY"*).
 */
function bangCot(tep: TepXuat): Cot {
  const bong: Record<string, number> = {}
  tep.moc.khoa_bong.forEach((k, i) => {
    bong[k] = 1 + i
  })
  const nguoi: Record<string, number> = {}
  tep.moc.khoa_nguoi.forEach((k, i) => {
    nguoi[k] = i
  })
  for (const k of ['x', 'y', 'nguoi_giu']) {
    if (bong[k] === undefined) throw new Error(`tệp không có cột bóng '${k}'`)
  }
  for (const k of ['x', 'y']) {
    if (nguoi[k] === undefined) throw new Error(`tệp không có cột người '${k}'`)
  }
  return {
    t: 0,
    bong,
    nguoi,
    soCotNguoi: tep.moc.khoa_nguoi.length,
    goc: 1 + tep.moc.khoa_bong.length,
  }
}

function oCua(cot: Cot, chiSoO: number, ten: string): number {
  return cot.goc + chiSoO * cot.soCotNguoi + cot.nguoi[ten]!
}

function soTai(hang: readonly number[], cot: number): number {
  const v = hang[cot]
  if (v === undefined) throw new Error(`hàng thiếu cột ${cot}`)
  return v
}

/** Ô nào thuộc đội nào, và ô nào là ô người. */
interface BoCucO {
  /** Mười ô **ngoài thủ môn** của đội nhà (ô 0–10). */
  readonly nha: readonly number[]
  /** Mười ô **ngoài thủ môn** của đội khách (ô 11–21). */
  readonly khach: readonly number[]
  /** **Mọi** ô người có mặt, **kể cả thủ môn** — mẫu số của AC-41.6 (D168). */
  readonly moiONguoi: readonly number[]
  /**
   * Ô người của từng đội **kể cả thủ môn** — chỉ AC-41.7 dùng, và nó dùng vì
   * spec viết thế.
   *
   * ⚠️ **AC-41.7 đọc HAI vai bằng HAI tập khác nhau, và chỗ ấy không phải lỗi
   * đánh máy của spec.** Vế ấy viết *"người của đội **đang tấn công** có toạ độ
   * dọc gần khung thành đối phương nhất"* — **không** loại thủ môn — rồi
   * *"người của đội phòng ngự … gần khung thành nhà họ nhất **ngoài thủ môn**"*
   * — loại tường minh. Nên người tấn công tra trên tập **cả thủ môn** và người
   * phòng ngự tra trên `nha`/`khach`.
   *
   * 📌 Hôm nay hai cách đọc trùng kết quả, vì thủ môn không bao giờ là người
   * tiến xa nhất. Nhưng *"hôm nay trùng"* là một phép đo, không phải một bất
   * biến — một thủ môn dâng lên đá phạt góc phá nó — nên tập đúng được dùng
   * ngay từ đầu thay vì chờ ngày nó lệch.
   */
  readonly nhaCaThuMon: readonly number[]
  readonly khachCaThuMon: readonly number[]
}

/**
 * Bố cục ô, đọc từ `khoi_dau.o` và `khoi_dau.nguoi` của chính tệp.
 *
 * ⚠️ **Thủ môn tra bằng `vai_tro`, không bằng "ô số 0 của mỗi bên".** Hai thứ
 * tình cờ trùng nhau hôm nay (`formations.ts:83` đặt ô thủ môn đầu sơ đồ), và
 * `doCoHoc.ts:629-634` đã chia đội bằng `i < 11` viết tay. Nhưng AC-40.1 nói
 * *"mười cầu thủ **ngoài thủ môn**"* — một mệnh đề về **vai trò**, nên phép đo
 * phải hỏi vai trò. Một sơ đồ khai ô thủ môn ở chỗ khác thì bản tra-bằng-chỉ-số
 * đo **chín người cộng một thủ môn** mà không gì đỏ.
 */
function boCucO(tep: TepXuat): BoCucO {
  const vaiTro = new Map<string, string>()
  for (const n of tep.khoi_dau.nguoi) vaiTro.set(n.ma, n.vai_tro)
  const nha: number[] = []
  const khach: number[] = []
  const moiONguoi: number[] = []
  const nhaCaThuMon: number[] = []
  const khachCaThuMon: number[] = []
  for (let i = 0; i < CHI_SO_TRONG_TAI; i += 1) {
    const ma = tep.khoi_dau.o[i] ?? ''
    /*
      Ô rỗng là ô của một người **không còn trên sân lúc hết trận** (thẻ đỏ,
      hoặc đội dưới 11 người). `khoi_dau.o` là **một** ảnh chụp cho cả tệp, nên
      ô ấy rỗng ở **mọi** mốc kể cả những mốc anh ta còn đá — đó là một giới hạn
      của tệp, không của phép đo, và nó được khai ở `soDo['oNguoiCoMat']`.
    */
    if (ma === '') continue
    moiONguoi.push(i)
    ;(i < SO_O_MOI_BEN ? nhaCaThuMon : khachCaThuMon).push(i)
    if ((vaiTro.get(ma) ?? '').split('/').includes(VAI_TRO_THU_MON)) continue
    ;(i < SO_O_MOI_BEN ? nha : khach).push(i)
  }
  return { nha, khach, moiONguoi, nhaCaThuMon, khachCaThuMon }
}

/** Dải và tâm của một khối ô ở một hàng. */
function daiKhoi(
  hang: readonly number[],
  cot: Cot,
  khoi: readonly number[],
): {
  readonly doc: number
  readonly ngang: number
  readonly tamNgang: number
  readonly trungDiemNgang: number
} {
  let xMin = Infinity
  let xMax = -Infinity
  let yMin = Infinity
  let yMax = -Infinity
  let tongY = 0
  for (const i of khoi) {
    const x = soTai(hang, oCua(cot, i, 'x'))
    const y = soTai(hang, oCua(cot, i, 'y'))
    if (x < xMin) xMin = x
    if (x > xMax) xMax = x
    if (y < yMin) yMin = y
    if (y > yMax) yMax = y
    tongY += y
  }
  /*
    ⚠️ **`tamNgang` là TRUNG BÌNH CỘNG của `y`, và spec KHÔNG nói là cái nào.**
    AC-40.3 chỉ viết *"tâm ngang của khối"*. Chọn trung bình cộng vì (1) nó là
    **tâm khối** theo nghĩa vật lý, nên cả 10 người đóng góp, trong khi
    `(min+max)/2` chỉ đọc **hai** người ngoài cùng và một người chạy biên lôi
    nó đi cả mét; (2) hệ số Pearson định nghĩa trên một trung bình, nên trộn
    hai loại tâm vào một phép tương quan là trộn hai đại lượng.
    📌 Trung điểm cũng được đo và báo ở `soDo` để người dùng bác được lựa chọn
    này mà không phải chạy lại gì.
  */
  return {
    doc: xMax - xMin,
    ngang: yMax - yMin,
    tamNgang: tongY / khoi.length,
    trungDiemNgang: (yMin + yMax) / 2,
  }
}

/** Toạ độ dọc nhỏ nhất và lớn nhất của một khối ô ở một hàng, m. */
function bienX(
  hang: readonly number[],
  cot: Cot,
  khoi: readonly number[],
): { readonly min: number; readonly max: number } {
  let min = Infinity
  let max = -Infinity
  for (const i of khoi) {
    const x = soTai(hang, oCua(cot, i, 'x'))
    if (x < min) min = x
    if (x > max) max = x
  }
  return { min, max }
}

/** Hệ số tương quan Pearson; `NaN` khi một trong hai dãy không có phương sai. */
function pearson(t: {
  n: number
  sx: number
  sy: number
  sxx: number
  syy: number
  sxy: number
}): number {
  const tren = t.n * t.sxy - t.sx * t.sy
  const duoi = Math.sqrt(
    (t.n * t.sxx - t.sx * t.sx) * (t.n * t.syy - t.sy * t.sy),
  )
  return duoi === 0 ? NaN : tren / duoi
}

interface GomTuongQuan {
  n: number
  sx: number
  sy: number
  sxx: number
  syy: number
  sxy: number
}

function gomMoi(): GomTuongQuan {
  return { n: 0, sx: 0, sy: 0, sxx: 0, syy: 0, sxy: 0 }
}

function gomThem(g: GomTuongQuan, x: number, y: number): void {
  g.n += 1
  g.sx += x
  g.sy += y
  g.sxx += x * x
  g.syy += y * y
  g.sxy += x * y
}

/**
 * Đo năm AC hình khối và đứng yên trên một tệp xuất.
 *
 * Hàm **thuần**: cùng tệp ra cùng kết quả. Không đọc đồng hồ, không rút ngẫu
 * nhiên, không chạy lại trận — nó chỉ đọc những con số đã có trong tệp, đúng
 * nghĩa *"kiểm được từ bên ngoài"* của AC-45.6.
 */
export function doMucDich(tep: TepXuat): KetQuaDoMucDich {
  const viPham: ViPhamMucDich[] = []
  const soMau: Record<string, number> = {}
  const soDo: Record<string, number> = {}
  for (const ve of CAC_VE_MUC_DICH) soMau[ve] = 0

  const cot = bangCot(tep)
  const hang = tep.moc.hang
  const bc = boCucO(tep)
  const khoiCua = { nha: bc.nha, khach: bc.khach } as const
  const CAC_DOI = ['nha', 'khach'] as const
  type Doi = (typeof CAC_DOI)[number]

  soDo['oNguoiCoMat'] = bc.moiONguoi.length
  soDo['oNgoaiThuMonNha'] = bc.nha.length
  soDo['oNgoaiThuMonKhach'] = bc.khach.length
  soDo['soHang'] = hang.length

  const bongX = (r: readonly number[]) => soTai(r, cot.bong['x']!)
  const bongY = (r: readonly number[]) => soTai(r, cot.bong['y']!)
  const nguoiGiu = (r: readonly number[]) => soTai(r, cot.bong['nguoi_giu']!)

  /** Đội **đang chạm** bóng ở một hàng, hoặc `null` khi `nguoi_giu = -1`. */
  const doiChamBong = (r: readonly number[]): Doi | null => {
    const g = nguoiGiu(r)
    if (g < 0 || g >= CHI_SO_TRONG_TAI) return null
    return g < SO_O_MOI_BEN ? 'nha' : 'khach'
  }

  /*
    ⚠️⚠️ **"ĐỘI CÓ BÓNG" LÀ CHUYỆN CỦA MỘT PHA, KHÔNG CỦA MỘT CÁI CHẠM — VÀ
    ĐỌC NÓ THEO CÁI CHẠM LÀM AC-40.1 XANH MÀ KHÔNG ĐO GÌ.**

    Đo trên 10 mã ngày 2026-11-29: `nguoi_giu ≥ 0` ở **1.691–1.966 / ~6.000**
    mốc (**≈30%**) — sau `T816` quả bóng mang `nguoi_giu = -1` suốt quãng **đang
    bay**. Và tệ hơn: ở những mốc **có** người giữ, `x` của bóng gần như chỉ
    nhận **hai giá trị**, `36,75` và `68,25` (phân vị 25/50/75 đều là một trong
    hai) — tức quả bóng trong chân người **luôn ở nửa sân của chính đội ấy**.
    Nên điều kiện *"đội không có bóng **và** bóng ở phần sân của họ"* đọc theo
    cái chạm cho **34 mốc trên cả 10 mã**, và **một mã cho 0**. Một AC đo trên
    34 mẫu (trong đó một trận góp 0) là một AC **xanh vì rỗng** — đúng loại lỗi
    mà quy ước `⚠️ CHỐNG RỖNG` tồn tại để chặn.

    Nên *"đội có bóng"* đọc là **đội của lần chạm gần nhất, lấp tiến về trước**:
    một đường chuyền đang bay vẫn thuộc đội vừa phát nó, đúng nghĩa "sở hữu" của
    một pha. Trước cái chạm đầu tiên của trận thì không đội nào có bóng và mốc ấy
    **không vào mẫu** (`null`).

    📌 Con số theo **cả hai** cách đọc đều được báo: `soMau['AC-40.1']` dùng cách
    lấp tiến, còn `soDo['AC-40.1:mauTheoCaiCham']` giữ con số của cách đọc kia,
    để người đọc thấy ngay vì sao cách này được chọn.
  */
  const doiCoBong: (Doi | null)[] = new Array<Doi | null>(hang.length).fill(null)
  let gan: Doi | null = null
  for (let h = 0; h < hang.length; h += 1) {
    gan = doiChamBong(hang[h]!) ?? gan
    doiCoBong[h] = gan
  }

  /** Bóng có đang ở **phần sân của** `doi` không. Đội nhà giữ khung ở `x = 0`. */
  const bongOSanCua = (r: readonly number[], doi: Doi): boolean =>
    doi === 'nha' ? bongX(r) < TAM_X : bongX(r) > TAM_X

  // ---- AC-40.1 và AC-40.2: dải khối khi KHÔNG có bóng, bóng ở sân mình ----
  let tongDoc = 0
  let docTrongDai = 0
  let docThapNhat = Infinity
  let docCaoNhat = -Infinity
  let tongNgangPhong = 0
  let ngangTrongDai = 0

  // ---- AC-40.3: tương quan tâm ngang khối với `bong.y`, cả trận ----
  const gom: Record<Doi, GomTuongQuan> = { nha: gomMoi(), khach: gomMoi() }
  const gomTrungDiem: Record<Doi, GomTuongQuan> = {
    nha: gomMoi(),
    khach: gomMoi(),
  }

  /*
    ---- AC-41.7: người tiến xa nhất của đội tấn công có **vượt qua** người
    cuối cùng ngoài thủ môn của đội phòng ngự ----

    ⚠️ **Mẫu số là *"mốc có một đội đang tấn công"*, và *"đang tấn công"* đọc
    theo PHA** — cùng `doiCoBong` đã lấp tiến ở trên, không theo cái chạm. Lý lẽ
    giống AC-40.1 từng chữ: đọc theo cái chạm cho mẫu **hai chữ số** trên cả 10
    mã, vì sau `T816` quả bóng mang `nguoi_giu = -1` suốt quãng đang bay.

    📌 **Chiều sân đọc từ `bongOSanCua`, không gõ lại:** *"Đội nhà giữ khung ở
    `x = 0`"*, nên đội nhà **tấn công về `x` lớn** và người tiến xa nhất của họ
    là `max x`; đội khách thì ngược lại. Hai dấu trừ đặt sai ở đây cho một con
    số **gần đúng mà sai dấu**, nên nó được viết **một** lần thành `vuotCua`.
  */
  let mocCoTanCong = 0
  let mocVuot = 0
  let tongVuot = 0
  let vuotLonNhat = 0
  let mocMoHoVuot = 0
  /*
    Trung vị của *"vượt bao nhiêu mét"* — spec ghi nền bằng **trung vị** (10,3 m)
    chứ bằng trung bình, nên con số so sánh phải là cùng một đại lượng. Lược sử
    `0,5` m một ô là đủ: nền cần so là một con số **mét**, và `soDo` chỉ chở
    được `number` nên một mảng 6.000 phần tử không đi qua được kiểu công khai.
  */
  const O_LUOC = 0.5
  const SO_O_LUOC = 213
  const luocVuot = new Int32Array(SO_O_LUOC)

  // ---- AC-40.5: dải ngang khi CÓ bóng so với khi KHÔNG có bóng ----
  const ngangCo: Record<Doi, { tong: number; n: number }> = {
    nha: { tong: 0, n: 0 },
    khach: { tong: 0, n: 0 },
  }
  const ngangKhong: Record<Doi, { tong: number; n: number }> = {
    nha: { tong: 0, n: 0 },
    khach: { tong: 0, n: 0 },
  }

  let mauTheoCaiCham = 0
  for (let h = 0; h < hang.length; h += 1) {
    const r = hang[h]!
    const giu = doiCoBong[h] ?? null
    const cham = doiChamBong(r)
    const yBong = bongY(r)
    if (cham !== null) {
      for (const doi of CAC_DOI) {
        if (doi !== cham && khoiCua[doi].length > 0 && bongOSanCua(r, doi)) {
          mauTheoCaiCham += 1
        }
      }
    }

    /*
      AC-41.7 — đo **trước** vòng `doi` vì nó là một mệnh đề về **cặp** hai
      khối, không về một khối: nó cần cả người tấn công và người phòng ngự của
      cùng một mốc.
    */
    if (giu !== null && bc.nha.length > 0 && bc.khach.length > 0) {
      mocCoTanCong += 1
      const xTanCong = bienX(
        r,
        cot,
        giu === 'nha' ? bc.nhaCaThuMon : bc.khachCaThuMon,
      )
      const xPhongNgu = bienX(r, cot, giu === 'nha' ? bc.khach : bc.nha)
      const vuot =
        giu === 'nha'
          ? xTanCong.max - xPhongNgu.max
          : xPhongNgu.min - xTanCong.min
      /*
        **Phép so là `> 0` chẵn, không nới lề** — cùng quy ước với AC-41.6: nới
        `LE_DAI` vào đây là tự hạ tỉ lệ việt vị xuống dưới con số thật. Số mốc
        nằm trong dải mờ `|vuot| ≤ LE_DAI` được đếm riêng ở `mocMoHoVuot`.
      */
      if (vuot > 0) {
        mocVuot += 1
        tongVuot += vuot
        if (vuot > vuotLonNhat) vuotLonNhat = vuot
        const o = Math.min(SO_O_LUOC - 1, Math.floor(vuot / O_LUOC))
        luocVuot[o] = (luocVuot[o] ?? 0) + 1
      }
      if (Math.abs(vuot) <= LE_DAI) mocMoHoVuot += 1
    }

    for (const doi of CAC_DOI) {
      const khoi = khoiCua[doi]
      if (khoi.length === 0) continue
      const d = daiKhoi(r, cot, khoi)

      /*
        AC-40.3 đo *"trên cả trận"* — **mọi** mốc, kể cả mốc không ai giữ bóng.
        Spec không đặt điều kiện lọc nào cho AC này, và thêm một điều kiện là
        đo một thứ khác với thứ AC viết.
      */
      gomThem(gom[doi], yBong, d.tamNgang)
      gomThem(gomTrungDiem[doi], yBong, d.trungDiemNgang)

      if (giu === null) continue
      if (giu === doi) {
        ngangCo[doi].tong += d.ngang
        ngangCo[doi].n += 1
      } else {
        ngangKhong[doi].tong += d.ngang
        ngangKhong[doi].n += 1
        /*
          Điều kiện lọc của AC-40.1 và AC-40.2: *"đội không có bóng **và** bóng
          đang ở phần sân của họ"*. Hai điều kiện, cả hai bắt buộc — và `giu`
          phải là một đội **thật**: `nguoi_giu = -1` nghĩa là **không đội nào**
          có bóng, chứ không nghĩa là cả hai đội đều *"không có bóng"*.
        */
        if (bongOSanCua(r, doi)) {
          soMau['AC-40.1'] = (soMau['AC-40.1'] ?? 0) + 1
          soMau['AC-40.2'] = (soMau['AC-40.2'] ?? 0) + 1
          tongDoc += d.doc
          tongNgangPhong += d.ngang
          if (d.doc < docThapNhat) docThapNhat = d.doc
          if (d.doc > docCaoNhat) docCaoNhat = d.doc
          if (d.doc >= DAI_DOC_THAP - LE_DAI && d.doc <= DAI_DOC_CAO + LE_DAI) {
            docTrongDai += 1
          }
          if (
            d.ngang >= DAI_NGANG_THAP - LE_DAI &&
            d.ngang <= DAI_NGANG_CAO + LE_DAI
          ) {
            ngangTrongDai += 1
          }
        }
      }
    }
  }

  /*
    ---- AC-41.6: tỉ lệ lượt *"không tham gia mà đứng im"* ----

    ⚠️ **Đo TỐC ĐỘ, không đo dịch chuyển** — người dùng chốt 2026-11-29
    (**D173**, `spec.md` AC-41.6). *"Đứng im"* ⟺ `tốc độ < NGUONG_DUNG_YEN`
    = 0,3 m/s, **chính** hằng số mà `trangThaiCuaNguoi` (`tepXuat.ts:221`) dùng
    để gọi một người là `dung_yen` trong **chính dữ liệu mà bộ đo này đọc**. Bản
    đầu của D173 đề xuất một `NGUONG_DUNG_YEN_MET` riêng và nó **đã bị gỡ**: hai
    cái tên cách nhau bốn ký tự cho hai đại lượng khác nhau.

    ⚠️ **KHỐI MỎNG KHÔNG CÓ CỘT TỐC ĐỘ** (`KHOA_NGUOI = ['x','y',
    'huong_nguoi']`), nên tốc độ phải **suy** từ hai mốc liền nhau:
    `|Δvị trí| / Δt`, với `Δt` lấy từ **cột `t` của chính hai hàng ấy** (cột 0,
    làm tròn một chữ số). Cái giá của phép suy ấy là `LE_TOC` =
    `LE_QUANG / DT_NHO_NHAT` = **0,04 m/s**, tức **13,3%** của ngưỡng 0,3 — nên
    một lượt có tốc độ trong dải `[0,26; 0,34]` m/s là một lượt mà **phép làm
    tròn của tệp** quyết định nó đứng im hay không, chứ không phải mô hình.
    Số lượt ấy được đếm riêng ở `soDo['AC-41.6:soLuotMoHo']`: nó là **thước đo
    độ tin** của con số chính, và bỏ nó đi là báo một tỉ lệ mà không báo sai số.

    📌 **Phép so dùng ngưỡng TRẦN, không nới lề.** Nới `NGUONG_DUNG_YEN` thêm
    `LE_TOC` là tự cho mình một tỉ lệ đứng im **thấp hơn** thực tế, tức tự nới
    cái AC đang đo. Lề được **báo ra** chứ không được **cộng vào**.
  */
  /*
    ---- AC-41.4: ở ≥ 70% cặp mốc phải có **hai nhóm hướng cách nhau > 90°** ----

    ❗ **Vế này dùng CHUNG vòng lặp với AC-41.6, và đó là một lựa chọn phải nói
    ra.** Hai vế đọc **đúng cùng một** đại lượng — vectơ dịch chuyển của một ô
    người giữa hai mốc liền nhau — nên một vòng lặp thứ hai là đọc lại 1,5 triệu
    toạ độ để tính lại cùng con số. ⚠️ Cái giá: thân vòng nay phục vụ hai vế,
    nên `luot` và `huongs` phải **tách điều kiện** rất rõ:

      - **AC-41.6** bỏ ô đang giữ bóng (`i === giuNay`) — **D168**.
      - **AC-41.4** lấy **cả 22 ô người**, kể cả ô đang giữ bóng: spec viết
        *"hướng dịch chuyển của **22 cầu thủ**"*, không trừ ai.

    Nên `continue` của AC-41.6 đã được **hạ xuống** thành một `if` quanh đúng
    bốn bộ đếm của nó; vectơ thì tính cho mọi ô. Con số `luot` được ghim bằng
    một phép kiểm (**129.786** cho mã[0]), nên nếu phép tách điều kiện này sai
    thì nó đỏ ngay chứ không trôi.
  */
  let capMoc = 0
  let capCoHaiNhom = 0
  let capMoHoGoc = 0
  let tongGocMax = 0
  let tongVectoDai = 0
  let capCoCungChiem = 0
  let tongCungChiem = 0
  const huongs: number[] = []
  /*
    Tám cung 45° — **xấp xỉ** số nhóm hướng, để người đọc thấy *"bao nhiêu
    hướng"* chứ không chỉ *"có hai nhóm hay không"*. Nó **không** gác vế nào;
    lý do đầy đủ ở chú thích của `GOC_TRONG_NHOM_TOI_DA`.
  */
  const SO_CUNG = Math.round(360 / GOC_TRONG_NHOM_TOI_DA)
  const coCung = new Uint8Array(SO_CUNG)

  let luot = 0
  let luotDungIm = 0
  let luotMoHo = 0
  let luotKhongThuMon = 0
  let luotDungImKhongThuMon = 0
  let luotHaiMoc = 0
  let luotDungImHaiMoc = 0
  const laThuMon = new Set<number>(bc.moiONguoi)
  for (const i of bc.nha) laThuMon.delete(i)
  for (const i of bc.khach) laThuMon.delete(i)

  for (let h = 1; h < hang.length; h += 1) {
    const truoc = hang[h - 1]!
    const nay = hang[h]!
    const dt = soTai(nay, cot.t) - soTai(truoc, cot.t)
    if (dt <= 0) continue
    /*
      *"Không tham gia"* = **mọi ô người không phải `nguoi_giu` của mốc ấy**
      (**D168**). *"Mốc ấy"* đọc là **mốc sau** của cặp: nó là mốc mà tốc độ
      vừa tính ra thuộc về. Số đo với cách đọc kia (loại ô nếu giữ bóng ở **một
      trong hai** mốc) chênh không đáng kể và được báo ở bản thiết kế.
    */
    const giuNay = nguoiGiu(nay)
    const giuTruoc = nguoiGiu(truoc)
    huongs.length = 0
    coCung.fill(0)
    for (const i of bc.moiONguoi) {
      const dx =
        soTai(nay, oCua(cot, i, 'x')) - soTai(truoc, oCua(cot, i, 'x'))
      const dy =
        soTai(nay, oCua(cot, i, 'y')) - soTai(truoc, oCua(cot, i, 'y'))
      const quang = Math.hypot(dx, dy)

      /*
        AC-41.4 — **mọi** ô người, kể cả ô đang giữ bóng. Lọc `> 0,2 m` là
        **nguyên văn** spec: dưới quãng ấy hướng của một vectơ là hướng của
        phép làm tròn, không của một ý định.
      */
      if (quang > QUANG_VECTO_TOI_THIEU) {
        const h0 = Math.atan2(dy, dx)
        huongs.push(h0)
        const cung = Math.floor(
          ((h0 + 2 * Math.PI) % (2 * Math.PI)) / ((2 * Math.PI) / SO_CUNG),
        )
        coCung[Math.min(SO_CUNG - 1, cung)] = 1
      }

      // AC-41.6 — **bỏ** ô đang giữ bóng của mốc này (D168).
      if (i === giuNay) continue
      const toc = quang / dt
      luot += 1
      const imLang = toc < NGUONG_DUNG_YEN
      if (imLang) luotDungIm += 1
      if (Math.abs(toc - NGUONG_DUNG_YEN) <= LE_TOC) luotMoHo += 1
      if (!laThuMon.has(i)) {
        luotKhongThuMon += 1
        if (imLang) luotDungImKhongThuMon += 1
      }
      if (i !== giuTruoc) {
        luotHaiMoc += 1
        if (imLang) luotDungImHaiMoc += 1
      }
    }

    /*
      **Góc lớn nhất giữa hai vectơ bất kỳ** — tương đương *"có hai nhóm hướng
      cách nhau > 90°"*, và tất định; chứng minh ở `GOC_TRONG_NHOM_TOI_DA`.

      📌 Giá: `22 · 21 / 2 = 231` phép trừ một cặp mốc, tức ~1,38 triệu một
      trận — đo được **+8,6 ms** một mã trên nền 15,4 ms của chính bộ đo này.
      Một vòng gom nhóm `O(k log k)` rẻ hơn về lý thuyết và **không** tất định
      (xem lý lẽ ở hằng ấy), nên 8,6 ms là giá của tính tất định, trả tường
      minh.
    */
    capMoc += 1
    tongVectoDai += huongs.length
    let gocMax = 0
    for (let a = 0; a < huongs.length; a += 1) {
      for (let b = a + 1; b < huongs.length; b += 1) {
        let d = Math.abs(huongs[a]! - huongs[b]!)
        if (d > Math.PI) d = 2 * Math.PI - d
        if (d > gocMax) gocMax = d
      }
    }
    const gocMaxDo = (gocMax * 180) / Math.PI
    tongGocMax += gocMaxDo
    if (gocMaxDo > GOC_HAI_NHOM_TOI_THIEU) capCoHaiNhom += 1
    if (Math.abs(gocMaxDo - GOC_HAI_NHOM_TOI_THIEU) <= LE_GOC_CAP) {
      capMoHoGoc += 1
    }
    let soCung = 0
    for (let c = 0; c < SO_CUNG; c += 1) soCung += coCung[c] ?? 0
    tongCungChiem += soCung
    if (soCung >= 2) capCoCungChiem += 1
  }
  soMau['AC-41.4'] = capMoc
  soMau['AC-41.6'] = luot

  /*
    ====================================================================
    NĂM MỆNH ĐỀ MỨC TRẬN — KHUÔN AC-38.9 (`o = 'TRAN'`, `giay = 0`).
    ====================================================================
  */
  const them = (
    ve: VeMucDich,
    doDuoc: number,
    nguong: number,
    ghiChu: string,
  ) => {
    viPham.push({ ve, giay: 0, o: 'TRAN', doDuoc, nguong, ghiChu })
  }

  soDo['AC-40.1:mauTheoCaiCham'] = mauTheoCaiCham

  const nMoc = soMau['AC-40.1'] ?? 0
  if (nMoc > 0) {
    const tiLeDoc = docTrongDai / nMoc
    const tiLeNgang = ngangTrongDai / nMoc
    soDo['AC-40.1:daiDocTrungBinh'] = tongDoc / nMoc
    soDo['AC-40.1:daiDocThapNhat'] = docThapNhat
    soDo['AC-40.1:daiDocCaoNhat'] = docCaoNhat
    soDo['AC-40.1:tiLeTrongDai'] = tiLeDoc
    soDo['AC-40.2:daiNgangTrungBinh'] = tongNgangPhong / nMoc
    soDo['AC-40.2:tiLeTrongDai'] = tiLeNgang
    if (tiLeDoc < TI_LE_MOC_TOI_THIEU) {
      them(
        'AC-40.1',
        tiLeDoc,
        TI_LE_MOC_TOI_THIEU,
        `dải dọc trong 30–40 m ở ${(tiLeDoc * 100).toFixed(1)}% / ${nMoc} mốc; trung bình ${(tongDoc / nMoc).toFixed(2)} m`,
      )
    }
    if (tiLeNgang < TI_LE_MOC_TOI_THIEU) {
      them(
        'AC-40.2',
        tiLeNgang,
        TI_LE_MOC_TOI_THIEU,
        `dải ngang trong 35–45 m ở ${(tiLeNgang * 100).toFixed(1)}% / ${nMoc} mốc; trung bình ${(tongNgangPhong / nMoc).toFixed(2)} m`,
      )
    }
  }

  for (const doi of CAC_DOI) {
    const g = gom[doi]
    if (g.n === 0) continue
    soMau['AC-40.3'] = (soMau['AC-40.3'] ?? 0) + 1
    /*
      ⚠️ **Mẫu NỀN của vế này, ghi riêng — vì `soMau['AC-40.3']` KHÔNG phải mẫu
      nền.** Vế này là một mệnh đề **mức trận** cho mỗi đội, nên `soMau` của nó
      đếm **số mệnh đề** (2: một mỗi đội), không đếm số mốc đã đo. Hai con số
      khác nhau tới ba nghìn lần, và nếu chỉ `soMau` được khẳng định thì một tệp
      **hai mốc** — nơi Pearson vô định — vẫn báo `soMau = 2` và một phép kiểm
      chống rỗng sẽ **xanh**. `doMucDich.test.ts` ghim con số dưới đây, nên cái
      bẫy ấy có người canh.
    */
    soDo[`AC-40.3:soMoc-${doi}`] = g.n
    const r = pearson(g)
    soDo[`AC-40.3:r-${doi}`] = r
    soDo[`AC-40.3:rTrungDiem-${doi}`] = pearson(gomTrungDiem[doi])
    /*
      `NaN` nghĩa là một trong hai dãy **không có phương sai** — quả bóng không
      hề dịch ngang, hoặc khối không hề dịch. Đó là một vi phạm **thật** của
      AC-40.3 (*"tâm ngang PHẢI dịch cùng chiều"*), không phải một số thiếu, nên
      nó được khai là vi phạm chứ không bị `continue` cho qua.
    */
    if (Number.isNaN(r) || r < TUONG_QUAN_TOI_THIEU) {
      them(
        'AC-40.3',
        Number.isNaN(r) ? 0 : r,
        TUONG_QUAN_TOI_THIEU,
        `tương quan tâm ngang khối ${doi} với bóng = ${Number.isNaN(r) ? 'NaN (không phương sai)' : r.toFixed(4)} trên ${g.n} mốc`,
      )
    }
  }

  for (const doi of CAC_DOI) {
    const co = ngangCo[doi]
    const khong = ngangKhong[doi]
    if (co.n === 0 || khong.n === 0) continue
    soMau['AC-40.5'] = (soMau['AC-40.5'] ?? 0) + 1
    /*
      ⚠️ Cùng lý do như AC-40.3: `soMau['AC-40.5']` đếm **mệnh đề** (2), không
      đếm mốc. Và ở đây mẫu nền có **hai nửa** phải cùng không rỗng — một hiệu
      của hai trung bình mà một nửa chỉ có một mốc là một hiệu vô nghĩa.
    */
    soDo[`AC-40.5:soMocCoBong-${doi}`] = co.n
    soDo[`AC-40.5:soMocKhongBong-${doi}`] = khong.n
    const tbCo = co.tong / co.n
    const tbKhong = khong.tong / khong.n
    const chenh = tbCo - tbKhong
    soDo[`AC-40.5:ngangCoBong-${doi}`] = tbCo
    soDo[`AC-40.5:ngangKhongBong-${doi}`] = tbKhong
    soDo[`AC-40.5:chenh-${doi}`] = chenh
    if (chenh < CHENH_NGANG_TOI_THIEU) {
      them(
        'AC-40.5',
        chenh,
        CHENH_NGANG_TOI_THIEU,
        `dải ngang ${doi}: có bóng ${tbCo.toFixed(2)} m (${co.n} mốc) − không bóng ${tbKhong.toFixed(2)} m (${khong.n} mốc)`,
      )
    }
  }

  if (capMoc > 0) {
    const tiLe = capCoHaiNhom / capMoc
    soDo['AC-41.4:tiLeCoHaiNhom'] = tiLe
    soDo['AC-41.4:capCoHaiNhom'] = capCoHaiNhom
    soDo['AC-41.4:capMoHoGoc'] = capMoHoGoc
    soDo['AC-41.4:gocMaxTrungBinh'] = tongGocMax / capMoc
    soDo['AC-41.4:soVectoDaiTrungBinh'] = tongVectoDai / capMoc
    soDo['AC-41.4:soCungChiem'] = tongCungChiem / capMoc
    soDo['AC-41.4:tiLeCoHaiCung'] = capCoCungChiem / capMoc
    if (tiLe < TI_LE_CAP_MOC_TOI_THIEU) {
      them(
        'AC-41.4',
        tiLe,
        TI_LE_CAP_MOC_TOI_THIEU,
        `hai nhóm hướng cách > ${GOC_HAI_NHOM_TOI_THIEU}° ở ${capCoHaiNhom}/${capMoc} cặp mốc (${(tiLe * 100).toFixed(1)}%); góc lớn nhất trung bình ${(tongGocMax / capMoc).toFixed(1)}°, ${capMoHoGoc} cặp trong dải mờ ±${LE_GOC_CAP.toFixed(2)}°`,
      )
    }
  }

  soMau['AC-41.7'] = mocCoTanCong
  if (mocCoTanCong > 0) {
    const tiLe = mocVuot / mocCoTanCong
    soDo['AC-41.7:tiLeVuot'] = tiLe
    soDo['AC-41.7:mocCoTanCong'] = mocCoTanCong
    soDo['AC-41.7:mocVuot'] = mocVuot
    soDo['AC-41.7:mocMoHoVuot'] = mocMoHoVuot
    soDo['AC-41.7:vuotTrungBinh'] = mocVuot === 0 ? 0 : tongVuot / mocVuot
    soDo['AC-41.7:vuotLonNhat'] = vuotLonNhat
    /*
      Trung vị xấp xỉ `0,5` m — cùng đại lượng với nền **10,3 m** mà `spec.md`
      ghi cho vế này. Một trung bình **không** so được với một trung vị, nên
      con số nền chỉ có nghĩa nếu phép đo trả về đúng loại thống kê ấy.
    */
    let doc = 0
    let oGiua = 0
    for (let o = 0; o < SO_O_LUOC; o += 1) {
      doc += luocVuot[o] ?? 0
      if (doc * 2 >= mocVuot) {
        oGiua = o
        break
      }
    }
    soDo['AC-41.7:vuotTrungVi'] = mocVuot === 0 ? 0 : (oGiua + 0.5) * O_LUOC
    if (tiLe >= TI_LE_VUOT_TOI_DA) {
      them(
        'AC-41.7',
        tiLe,
        TI_LE_VUOT_TOI_DA,
        `người tiến xa nhất vượt hàng thủ ở ${mocVuot}/${mocCoTanCong} mốc (${(tiLe * 100).toFixed(1)}%); vượt trung vị ${((oGiua + 0.5) * O_LUOC).toFixed(2)} m, lớn nhất ${vuotLonNhat.toFixed(2)} m, ${mocMoHoVuot} mốc trong dải mờ ±${LE_DAI} m`,
      )
    }
  }

  if (luot > 0) {
    const tiLe = luotDungIm / luot
    soDo['AC-41.6:tiLeDungIm'] = tiLe
    soDo['AC-41.6:soLuotDungIm'] = luotDungIm
    soDo['AC-41.6:soLuotMoHo'] = luotMoHo
    soDo['AC-41.6:tiLeKhongThuMon'] =
      luotKhongThuMon === 0 ? NaN : luotDungImKhongThuMon / luotKhongThuMon
    soDo['AC-41.6:soLuotKhongThuMon'] = luotKhongThuMon
    soDo['AC-41.6:soLuotDungImKhongThuMon'] = luotDungImKhongThuMon
    soDo['AC-41.6:soLuotHaiMoc'] = luotHaiMoc
    soDo['AC-41.6:soLuotDungImHaiMoc'] = luotDungImHaiMoc
    if (tiLe >= TI_LE_DUNG_IM_TOI_DA) {
      them(
        'AC-41.6',
        tiLe,
        TI_LE_DUNG_IM_TOI_DA,
        `${luotDungIm}/${luot} lượt dưới ${NGUONG_DUNG_YEN} m/s (${luotMoHo} lượt trong dải mờ ±${LE_TOC.toFixed(2)} m/s)`,
      )
    }
  }

  return { viPham, soMau, soDo }
}
