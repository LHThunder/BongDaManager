import { CHI_SO_TRONG_TAI, SO_THUC_THE } from './moc'

/*
  Lô mốc: bộ đệm ĐẦU RA của một phút trận (T704, quyết định D119, mục 0).

  HÌNH DẠNG. Một lô mang các mốc phát ra trong MỘT phút — **ba** mảng:
    • `oLieu`  — `Float32Array`, stride **8** mỗi thực thể:
                 `x, y, z, vx, vy, vz, huong, coMat`
    • `oTieuDe` — `Int32Array`, **2 ô** mỗi mốc: `[chiSoMoc, nguoiGiu]`
                 (`nguoiGiu = -1` nghĩa là không ai giữ bóng, AC-37.6)
    • `oMucDich` — `Int8Array`, **22 ô** mỗi mốc: mã mục đích `0..5` của 22 ô
                 người (T847, spec 009 AC-41.2; mã ở `mucDich.ts` `maMucDich`)

  Trường hợp xấu nhất (cả phút dày 0,5 giây) là 120 mốc:
    120 × 26 × 8 × 4 B = **99.840 byte ≈ 97,5 KiB**, cộng header 120 × 2 × 4 B
    = 960 byte, cộng mục đích 120 × 22 × 1 B = **2.640 byte**.
    Tổng: **103.440 byte**.

  ❗❗ **VÌ SAO MỤC ĐÍCH LÀ MỘT MẢNG THỨ BA, KHÔNG PHẢI MỘT Ô THỨ CHÍN CỦA
  `oLieu`** (`plan.md` **D150**). Nới `STRIDE` 8 → 9 tốn `120 × 26 × 4 =`
  **12.480 byte** (**+12,5%**) thay vì 2.640 (**+2,6%**) — gấp **4,7 lần** — và
  nó còn bắt **ba trọng tài cộng quả bóng** mang một trường vô nghĩa, tức bốn
  thực thể mang một *"mục đích"* mà không tra được về danh mục nào. `Int8Array`
  đủ vì danh mục **đóng** sáu giá trị; nó vỡ ở giá trị thứ 128, mà một danh mục
  union sáu phần tử không tới đó được mà không qua `tsc`.

  VÌ SAO LÔ THEO PHÚT. Bộ đệm trọn trận là 3,09–3,43 MB thường trú để xem một
  trận. Bộ đệm vòng 1024 bước là 922 KiB **cộng** một phép đánh chỉ số có quấn
  vòng **cộng** một file test riêng cho nó — và nó mua đúng không gì cả hôm nay.
  Lô theo phút trùng đúng nhịp `setTimeout` đang có của `useMatch`: một lần nổ =
  một phút = một lần ghi store.

  ⚠️ LÔ LÀ ĐẦU RA CHỈ-GHI. Trạng thái mô phỏng sống trong biến `float64` cục bộ
  và **không bao giờ đọc lại** từ `Float32Array`. Nếu engine đọc `v(n−1)` ra từ
  đây thì bố cục bộ đệm thành một phần HỢP ĐỒNG của engine, và đổi stride về
  sau là đổi kết quả của mọi trận đã lưu. `docMoc` dưới đây là để lớp VẼ và
  lớp XUẤT TỆP đọc, không phải để engine đọc.
*/

/** Số ô `Float32Array` cho một thực thể. */
export const STRIDE = 8

/** Số ô `Int32Array` cho một mốc. */
export const STRIDE_TIEU_DE = 2

/**
 * Số ô mục đích mỗi mốc — **22**, và nó được **suy ra** chứ không gõ tay.
 *
 * ⚠️ **`CHI_SO_TRONG_TAI` là chỗ DUY NHẤT trong `moc.ts` mang con số 22**, và
 * nó mang nó với nghĩa *"ô đầu tiên không phải cầu thủ"* — tức số cầu thủ trên
 * sân đúng bằng nó. `tranLienTuc.ts` có `SO_NGUOI_TREN_SAN = CHI_SO_TRONG_TAI`
 * nhưng **không xuất** hằng ấy, nên file này không nhập được; gõ `22` trần ở
 * đây là dựng **bản chép tay thứ ba** của cùng một con số.
 *
 * 📌 Ba trọng tài (ô 22–24) và quả bóng (ô 25) **không** có mục đích, và đó là
 * cả lý do mảng này dài 22 chứ không `SO_THUC_THE`.
 */
export const SO_O_MUC_DICH = CHI_SO_TRONG_TAI

/** Tên tám ô, theo đúng thứ tự trong `oLieu`. */
export const TEN_O = [
  'x',
  'y',
  'z',
  'vx',
  'vy',
  'vz',
  'huong',
  'coMat',
] as const

/** Giá trị `nguoiGiu` khi không ai giữ bóng (bóng đang bay). */
export const KHONG_AI_GIU = -1

/** Một thực thể tại một mốc. Đơn vị: mét, mét/giây, độ. */
export interface ThucTheTaiMoc {
  readonly x: number
  readonly y: number
  readonly z: number
  readonly vx: number
  readonly vy: number
  readonly vz: number
  /** Hướng người, 0–360 độ (AC-38.11). */
  readonly huong: number
  /** 1 nếu thực thể có trên sân ở mốc này, 0 nếu không (đã bị thay/đuổi). */
  readonly coMat: number
}

/** Một mốc đã đọc ra khỏi lô. */
export interface MocDaDoc {
  readonly chiSoMoc: number
  /** Chỉ số thực thể đang giữ bóng, hoặc `KHONG_AI_GIU`. */
  readonly nguoiGiu: number
  readonly cacThucThe: readonly ThucTheTaiMoc[]
  /**
   * Mã mục đích của **22 ô người**, đúng thứ tự ô 0–21 (T847).
   *
   * ⚠️ **Dài 22, không `SO_THUC_THE`** — nên `cacMucDich[o]` chỉ đúng với
   * `cacThucThe[o]` khi `o < 22`. Hai mảng **khác độ dài** là một chỗ để lệch
   * chỉ số, nên nó được nói ra ở đây và `loMoc.test.ts` ràng cả hai con số.
   */
  readonly cacMucDich: readonly number[]
}

/** Lô mốc của một phút trận. */
export interface LoMoc {
  readonly oLieu: Float32Array
  readonly oTieuDe: Int32Array
  /** Mã mục đích, `SO_O_MUC_DICH` ô mỗi mốc. Giá trị `0..5` (`maMucDich`). */
  readonly oMucDich: Int8Array
  /** Số mốc đã ghi vào lô. Tăng dần theo `ghiMoc`. */
  soMocDaGhi: number
  /** Số mốc tối đa lô này chứa được. */
  readonly sucChua: number
}

/**
 * Cấp một lô rỗng cho `sucChua` mốc.
 *
 * Cấp theo sức chứa XẤU NHẤT của một phút (120 mốc) thay vì cấp lại mỗi lần
 * làm dày: một lần cấp 97,5 KiB rẻ hơn nhiều lần cấp lại, và nó làm việc "phút
 * này có dày hay không" thôi ảnh hưởng tới bộ nhớ.
 */
export function taoLoMoc(sucChua: number): LoMoc {
  return {
    oLieu: new Float32Array(sucChua * SO_THUC_THE * STRIDE),
    oTieuDe: new Int32Array(sucChua * STRIDE_TIEU_DE),
    oMucDich: new Int8Array(sucChua * SO_O_MUC_DICH),
    soMocDaGhi: 0,
    sucChua,
  }
}

/**
 * Dọn lô để dùng lại cho phút sau, không cấp mới.
 *
 * ⚠️ **Nó KHÔNG xoá mảng nào — cả ba mảng giữ lại số của phút trước** (T847
 * nói lại điều đã đúng từ T704). Điều giữ cho việc ấy an toàn là **`docMoc`
 * chặn mọi `chiSo >= soMocDaGhi`**, nên không ai đọc được ô chưa ghi lại.
 *
 * ❗ Và với `oMucDich` thì **cái giá của một ngày lỗ ấy bị mở sẽ cao hơn**: một
 * ô `Int8Array` sót đọc ra `0` = `giu-vi-tri`, tức một **lời khai có nghĩa**
 * chứ không phải một con số lộ ra là rác. Nên nếu một ngày `docMoc` thôi chặn
 * thì `oLieu` sẽ cho toạ độ `(0,0)` ai cũng thấy là sai, còn `oMucDich` sẽ cho
 * một mục đích hợp lệ mà **không gì đỏ**. Đó là lý do câu này ở đây.
 */
export function donLoMoc(lo: LoMoc): void {
  lo.soMocDaGhi = 0
}

/**
 * Ghi một mốc vào cuối lô.
 *
 * `cacThucThe` phải đủ `SO_THUC_THE` phần tử: thiếu một thực thể là một mốc
 * khuyết, và AC-37.4 đòi "không khuyết mốc".
 *
 * ❗❗ **`cacMucDich` là tham số BẮT BUỘC, không tuỳ chọn — và đó là một lựa
 * chọn, không một chỗ bỏ sót** (T847, `plan.md` **D175**). Một `cacMucDich?`
 * rẻ hơn **11 nơi gọi** trong `loMoc.test.ts`, nhưng nó đổi một **lỗi biên
 * dịch** thành một **mốc im lặng khai `giu-vi-tri` cho cả 22 người** — và vì
 * mã `0` là một mục đích **có nghĩa** (xem `donLoMoc`), lời khai ấy không lộ ra
 * là rác. Cả `src/engine/lienTuc` hôm nay chỉ có hai tham số tuỳ chọn
 * (`nganSach?` của `tachChen`, `thucTheCuaMoc?` của `dienChuoiRaMoc`) và **cả
 * hai là tính năng bật/tắt**, không phải dữ liệu mà một bản ghi thiếu nó thì
 * không còn đầy đủ. Mục đích thuộc loại thứ hai, nên tiền lệ không đỡ cho nó.
 *
 * 📌 **Phép kiểm độ dài đặt SAU phép kiểm `SO_THUC_THE`**, không trước:
 * `loMoc.test.ts` ghim thông điệp *"phải đúng 26"* bằng một nơi gọi truyền
 * thiếu thực thể, và đảo thứ tự hai phép kiểm là làm phép kiểm ấy đỏ vì một
 * thông điệp khác — tức đổi một hợp đồng mà task này không được giao đổi.
 */
export function ghiMoc(
  lo: LoMoc,
  chiSoMoc: number,
  nguoiGiu: number,
  cacThucThe: readonly ThucTheTaiMoc[],
  cacMucDich: readonly number[],
): void {
  if (lo.soMocDaGhi >= lo.sucChua) {
    throw new Error(
      `lô mốc đã đầy: sức chứa ${lo.sucChua}, không ghi thêm được mốc ${chiSoMoc}`,
    )
  }
  if (cacThucThe.length !== SO_THUC_THE) {
    throw new Error(
      `mốc ${chiSoMoc} có ${cacThucThe.length} thực thể, phải đúng ${SO_THUC_THE}`,
    )
  }
  if (cacMucDich.length !== SO_O_MUC_DICH) {
    throw new Error(
      `mốc ${chiSoMoc} có ${cacMucDich.length} mục đích, phải đúng ${SO_O_MUC_DICH}`,
    )
  }

  const chiSo = lo.soMocDaGhi
  lo.oTieuDe[chiSo * STRIDE_TIEU_DE] = chiSoMoc
  lo.oTieuDe[chiSo * STRIDE_TIEU_DE + 1] = nguoiGiu

  let o = chiSo * SO_THUC_THE * STRIDE
  for (const t of cacThucThe) {
    lo.oLieu[o] = t.x
    lo.oLieu[o + 1] = t.y
    lo.oLieu[o + 2] = t.z
    lo.oLieu[o + 3] = t.vx
    lo.oLieu[o + 4] = t.vy
    lo.oLieu[o + 5] = t.vz
    lo.oLieu[o + 6] = t.huong
    lo.oLieu[o + 7] = t.coMat
    o += STRIDE
  }

  const oMd = chiSo * SO_O_MUC_DICH
  for (let i = 0; i < SO_O_MUC_DICH; i += 1) {
    lo.oMucDich[oMd + i] = cacMucDich[i]!
  }

  lo.soMocDaGhi = chiSo + 1
}

/** Đọc mốc thứ `chiSo` (0-based) ra khỏi lô. Dành cho lớp vẽ và lớp xuất tệp. */
export function docMoc(lo: LoMoc, chiSo: number): MocDaDoc {
  if (chiSo < 0 || chiSo >= lo.soMocDaGhi) {
    throw new Error(
      `không có mốc thứ ${chiSo} trong lô: lô đang giữ ${lo.soMocDaGhi} mốc`,
    )
  }

  const cacThucThe: ThucTheTaiMoc[] = []
  let o = chiSo * SO_THUC_THE * STRIDE
  for (let i = 0; i < SO_THUC_THE; i += 1) {
    cacThucThe.push({
      x: lo.oLieu[o]!,
      y: lo.oLieu[o + 1]!,
      z: lo.oLieu[o + 2]!,
      vx: lo.oLieu[o + 3]!,
      vy: lo.oLieu[o + 4]!,
      vz: lo.oLieu[o + 5]!,
      huong: lo.oLieu[o + 6]!,
      coMat: lo.oLieu[o + 7]!,
    })
    o += STRIDE
  }

  const oMd = chiSo * SO_O_MUC_DICH
  return {
    chiSoMoc: lo.oTieuDe[chiSo * STRIDE_TIEU_DE]!,
    nguoiGiu: lo.oTieuDe[chiSo * STRIDE_TIEU_DE + 1]!,
    cacThucThe,
    cacMucDich: Array.from(lo.oMucDich.subarray(oMd, oMd + SO_O_MUC_DICH)),
  }
}

/**
 * Số byte lô này đang chiếm — để `plan.md` mục 2.3 có một con số đo được.
 *
 * ⚠️ **Phải cộng CẢ BA mảng.** Quên `oMucDich` ở đây làm điều kiện ra của T847
 * (*"`soByteCuaLo` tăng đúng 2.640 byte"*) **đứng yên**, và đường sửa dễ nhất
 * cho một con số đứng yên là nhồi mục đích vào `oLieu` — tức đúng phương án mà
 * **D150** đã bác bằng số học. Một hàm đo mà bỏ sót một mảng là một hàm đo
 * **khuyến khích** cái thiết kế sai.
 */
export function soByteCuaLo(lo: LoMoc): number {
  return lo.oLieu.byteLength + lo.oTieuDe.byteLength + lo.oMucDich.byteLength
}
