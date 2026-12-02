import {
  SAU_VONG_CAM,
  TAM_X,
  TAM_Y,
  tamKhungThanh,
  type BenSan,
} from '../hinhHocSan'
import {
  BAN_KINH_TRANH,
  kepDichThuMon,
  kepTrongSan,
  SAN_GIAN_NGUOI,
  type Diem,
} from './coHoc'
import { GIAN_TRONG_VUNG, LUI_VE_SAN_MINH, TI_LE_COT_MET } from './viTriMet'
import type { HinhKhoi, PhanUngMatBong } from './khoiDoiHinh'

/*
  MỤC ĐÍCH CỦA NGƯỜI KHÔNG CẦM BÓNG (T824 + T826 + T827, spec 009 US-41).

  Ba task ở **cùng một file** vì chúng là một câu chuyện: A đặt danh mục, B
  biến một mục đích thành một **điểm đích**, C chia vai cho **cả đội**. Tách ra
  ba file thì B phải import A và C phải import B, và không chỗ nào đọc được một
  lượt — một module nửa vời giữa hai task là một module không đọc được.

  ⚠️ **FILE NÀY LÀ HÀM THUẦN, VÀ ĐÓ LÀ MỘT RÀNG BUỘC ĐƯỢC KIỂM.** Không đọc
  đồng hồ, không `Math.random`, không trạng thái cấp module. `mucDich.test.ts`
  giữ điều ấy bằng một phép kiểm **đếm số lần `Math.random` bị gọi** — không
  phải bằng một câu chú thích. Lý do: `phanMucDich` chạy 2 lần mỗi mốc × 6.440
  mốc; một lần rút ở đây là **đổi dòng sự kiện** của mọi trận đã lưu (P1/P2),
  và `tasks.md` T827 nói thẳng *"không tiêu một lần rút nào"*.

  ⚠️ **FILE NÀY CHƯA ĐƯỢC CẮM VÀO ĐÂU — T829 mới cắm.** Nó là một **lá** của
  đồ thị import: nó nhập `coHoc`/`viTriMet`/`hinhHocSan`, và **không mã sản
  phẩm nào nhập nó**. Nên lát này **không thể** dời một vị trí nào: bảng vân
  tay 10 mã của `vanTayLienTuc.test.ts` và 11 tỉ lệ nợ của `doCoHoc.test.ts`
  đều khớp từng ký tự, vì không đường nào từ `tranLienTuc.ts` hay `doCoHoc.ts`
  với tới đây.
*/

// ===========================================================================
// GIAI ĐOẠN A (T824) — danh mục đóng, cộng bảng mã
// ===========================================================================

/**
 * Mục đích của một người **không** cầm bóng — tập **đóng** sáu giá trị.
 *
 * Bốn giá trị đầu là **mục đích sân**, dùng cho mười người ngoài thủ môn. Hai
 * giá trị cuối **chỉ** của thủ môn: `giu-khung` khi đối phương cầm bóng,
 * `bo-tro-hang-thu` khi đội mình cầm bóng.
 *
 * Union chứ không `string`: trình biên dịch bắt được một mục đích lạ ở **mọi**
 * nơi gọi, và `maMucDich` ngay dưới đây là `Record<MucDich, number>` nên thiếu
 * một mục là **lỗi biên dịch**, không phải một ô trống trong tệp xuất.
 */
export type MucDich =
  | 'giu-vi-tri'
  | 'chay-cho-sau-lung'
  | 'kem-nguoi'
  | 'lui-ve-giu-khoi'
  | 'giu-khung'
  | 'bo-tro-hang-thu'

/**
 * Mã ngắn của từng mục đích — thứ đi vào `oMucDich` và tệp xuất (AC-41.2).
 *
 * ⚠️ **`giu-vi-tri` = 0 là một RÀNG BUỘC, không phải một thứ tự tuỳ ý**
 * (`plan.md` **D175**). Hai đường cùng ghi số 0 mà **không ai quyết định gì**:
 * `oMucDich` là `Int8Array` nên ô chưa ghi đọc ra `0`, và nhánh của
 * `dienPha.ts` không có `thucTheCuaMoc` cũng ghi 0 cho cả 22 ô. Mã 0 vì thế
 * phải là mục đích **có nghĩa khi chưa ai quyết định gì** — và đó đúng là
 * *"giữ vị trí"*. Đổi `giu-vi-tri` sang mã khác là biến mọi ô khuyết thành
 * một lời khai sai, mà **không gì đỏ**.
 *
 * 🧪 **Đã thử bằng tay một lần** (2026-11-30): xoá dòng `'kem-nguoi': 2` rồi
 * `npx tsc --noEmit` cho `error TS2741: Property ''kem-nguoi'' is missing in
 * type ... but required in type 'Record<MucDich, number>'`. Cổng ấy có thật,
 * không phải một lời hứa trong chú thích.
 */
export const maMucDich: Record<MucDich, number> = {
  'giu-vi-tri': 0,
  'chay-cho-sau-lung': 1,
  'kem-nguoi': 2,
  'lui-ve-giu-khoi': 3,
  'giu-khung': 4,
  'bo-tro-hang-thu': 5,
}

/**
 * Sáu mục đích, **suy ra** từ `maMucDich` chứ không viết tay lần thứ hai.
 *
 * Viết tay một mảng thứ hai là dựng nguồn sự thật thứ hai cho cùng một danh
 * mục: thêm một mục vào `maMucDich` mà quên mảng này thì `tsc` **không** đỏ,
 * và phép kiểm "sáu mã đôi một khác nhau" sẽ chỉ kiểm năm mã.
 */
export const CAC_MUC_DICH: readonly MucDich[] = Object.keys(
  maMucDich,
) as MucDich[]

/** Hai mục đích **chỉ** của thủ môn. */
export const MUC_DICH_THU_MON: readonly MucDich[] = [
  'giu-khung',
  'bo-tro-hang-thu',
]

// ===========================================================================
// GIAI ĐOẠN B (T826) — một mục đích thành một điểm đích
// ===========================================================================

/**
 * Phần khoảng cách mà người `giu-vi-tri` dịch về phía bóng.
 *
 * ⚠️ **Con số này là `PHAN_DICH_THEO_BONG` của `viTriMet.ts` chuyển sang đây,
 * không phải một hằng số mới** — và nó được **chép giá trị** chứ không
 * `import`, vì **T829 gỡ** `PHAN_DICH_THEO_BONG` cùng `dichNguoiKhongBong`.
 * Nhập nó vào đây là buộc một file sắp bị gỡ phải sống thêm một spec nữa.
 *
 * Giữ đúng `0,25` là một lời hứa đọc được: mã **0** (`giu-vi-tri`) cho **đúng
 * chuyển động mà engine có hôm nay**, nên khi T829 đổi đường, thứ đổi là *ai
 * mang mục đích nào*, không phải *mục đích 0 đi đâu*.
 *
 * ⚠️ **Với một ngoại lệ, và nó là ngoại lệ bắt buộc:** đích của `giu-vi-tri`
 * đi qua `kepSauHangThu`, nên với người đã việt vị nó **không** còn trùng
 * chuyển động hôm nay — xem phép kiểm *"ca ngược: `giu-vi-tri` KHÔNG qua phép
 * kẹp thì `ST` vượt đúng 5,25 m"*. Đó chính là chỗ **AC-41.7** được trả.
 */
export const PHAN_BAM_BONG = 0.25

/**
 * Lề giữ người `chay-cho-sau-lung` **ở phía sân mình** so với hàng thủ cuối
 * của đối phương, mét.
 *
 * 🧮 **Dẫn xuất, không đặt tay: `BAN_KINH_TRANH / 2`.** Sau khi đích được kẹp,
 * còn **đúng một** lực nữa tác động trong cùng một mốc — `tachChen`, và nó đẩy
 * mỗi phía của một cặp chen nhau nhiều nhất `BAN_KINH_TRANH / 2`. Lề bằng
 * đúng khoản ấy là lề nhỏ nhất mà phép kẹp **không bị chính `tachChen` xoá**.
 */
export const LE_SAU_HANG_THU = BAN_KINH_TRANH / 2

/*
  🐞 **Hằng trên mang TOÀN BỘ lề việt vị của AC-41.7, và bản nháp của nó KHÔNG
  bị một phép kiểm nào ràng.** Lượt thẩm đối kháng đặt nó bằng `0.001` và
  **39/39 phép kiểm vẫn xanh**, trong khi mọi hằng khác của file đều có răng
  (`HE_SO_CO_KHOI` 0,8→0,5 đỏ; `SAU_GIU_KHUNG` 2→30 đỏ; `PHAN_BAM_BONG`
  0,25→0,9 đỏ; `SO_NGUOI_MOT_VAI` 3→1 đỏ). Lý do: mọi khẳng định đều viết lại
  chính ký hiệu ấy, nên giá trị hoàn toàn tự do.

  Lý lẽ khai cho con số là *"lề nhỏ nhất mà `tachChen` không xoá được"*, và đó
  là một **tính chất kiểm được**: `tachChen` đẩy mọi cặp người về
  `BAN_KINH_TRANH`, nên một lề nhỏ hơn **nửa** khoảng ấy có thể bị chính phép
  tách đẩy ngược qua hàng thủ. `mucDich.test.ts` nay ràng đúng tính chất ấy.
*/

/**
 * Hệ số **co khối** khi lùi về giữ khối.
 *
 * 🧮 **Dẫn xuất từ hai hằng số đã có, và nó phải thoả một tính chất:** phép co
 * là một phép **đồng dạng** quanh tâm khối, nên hai chỗ đứng khác nhau cho hai
 * đích khác nhau — đúng lời hứa của `T814` (*"hai người không được cùng một
 * điểm đích"*) mà một phép "mọi người về tâm khối" sẽ vỡ ngay. Khoảng cách nhỏ
 * nhất giữa hai chỗ đứng cùng vùng là `GIAN_TRONG_VUNG` (10 m), nên để sau khi
 * co vẫn còn hơn `BAN_KINH_TRANH` thì hệ số phải trên
 * `BAN_KINH_TRANH / GIAN_TRONG_VUNG = 0,2`. Lấy `1 − 0,2 = 0,8`: co **một
 * phần năm**, và hai người cùng vùng còn **8 m** — xa gấp **bốn lần**
 * `BAN_KINH_TRANH`.
 */
export const HE_SO_CO_KHOI = 1 - BAN_KINH_TRANH / GIAN_TRONG_VUNG

/**
 * Thủ môn `giu-khung` đứng cách tâm khung thành bao nhiêu mét.
 *
 * ⏳ **Bản TỐI THIỂU có chủ ý.** `chonViTriThuMon` (**T840**, AC-40.17) mới là
 * nơi chỗ đứng thủ môn **suy từ chỉ số**; ở lát này con số chỉ phải *tồn tại*,
 * *tất định*, và *nằm trong một phần ba sân nhà* (AC-30.7 của spec 005). Lấy
 * `BAN_KINH_TRANH` để khỏi đặt thêm một con số mới cho một chỗ sắp bị thay.
 */
export const SAU_GIU_KHUNG = BAN_KINH_TRANH

/**
 * Thủ môn đi ra bao xa khi đội mình cầm bóng (`bo-tro-hang-thu`), tính từ vạch
 * vôi — **rìa vòng cấm**, không phải rìa một phần ba sân.
 *
 * ❗ **Con số này do người dùng chốt ngày 2026-11-30, và nó sửa một thiệt hại
 * ĐO ĐƯỢC của bản thiết kế đầu.** Bản ấy nhắm ra rìa một phần ba sân (35 m),
 * nên thủ môn đi đi về về giữa 2 m và 35 m **mỗi lần bóng đổi chủ** — 297 lần
 * một trận theo **D161**, tức `297 × 2 × 33 m ≈ 19,6 km`, gần **ba lần** trần
 * 6 km của **AC-40.11**. Một con số vỡ ba lần không phải một con số để lại cho
 * lát sau dọn: nó sẽ làm AC-40.11 đỏ ở lát 3 và chờ tới lát 4 mới có chủ.
 *
 * 📌 `SAU_VONG_CAM` chứ không phải một con số mới: rìa vòng cấm là chỗ xa nhất
 * mà một thủ môn còn được dùng tay, nên nó là biên **có nghĩa** chứ không phải
 * một con số chọn cho vừa. Giá: `297 × 2 × 14,5 m ≈ 8,6 km` — **vẫn trên** trần
 * 6 km, nên **T840** còn việc; nhưng nó vượt **1,4 lần** thay vì **3,3 lần**.
 */
export const SAU_BO_TRO = SAU_VONG_CAM

/** Bối cảnh của **một** người, đủ để quy một mục đích ra một điểm đích. */
export interface BoiCanhNguoi {
  /** Bên của **chính người này** — quyết chiều tấn công. */
  readonly ben: BenSan
  /** Chỗ đứng theo sơ đồ, từ `choDungDoiHinhMet`. */
  readonly choDung: Diem
  readonly bong: Diem
  /**
   * Tâm khối của **đội mình**.
   *
   * 📌 **T832 KHÔNG thay nguồn của trường này, và lời hẹn ở trên phải đọc lại.**
   * `hinhKhoi` cho tâm của **chỗ đứng theo sơ đồ**; trường này là tâm của **chỗ
   * 11 người đang thật sự đứng** (`tamDoiHinh` trên `coHoc`). `lui-ve-giu-khoi`
   * co khối quanh chỗ người ta **đang** đứng, nên đổi nó sang tâm sơ đồ là đổi
   * phép co thành một phép dời — hai thứ khác nhau. Hộp khối vào đây bằng
   * trường `khoi` riêng ở dưới.
   */
  readonly tamKhoi: Diem
  /**
   * Hộp khối của **đội mình** ở mốc này (**T832**).
   *
   * ❗ **Trường này là thứ trả AC-40.1, và nó được thêm sau một PHÉP ĐO bác bỏ
   * thiết kế đầu của T832.** Bản đầu chỉ đặt *chỗ đứng* vào trong hộp và để
   * `dichTheoMucDich` nguyên vẹn. Đo trên 10 mã: dải dọc của mười người **không
   * nhúc nhích theo bề hộp** — độ dốc `−0,116` m trên mỗi mét `daiDoc`, và dấu
   * thì **ngược**. Chẩn đoán đọc được từ cột mục đích của tệp xuất:
   *
   * | đầu dải | mục đích giữ nó | tỉ lệ mốc |
   * |---|---|---|
   * | **sâu nhất** | `giu-vi-tri` | **82,29%** |
   * | **cao nhất** | `chay-cho-sau-lung` | **64,83%** |
   *
   * Bỏ `giu-vi-tri` ra khỏi khối thì dải còn **16,32 m**; chỉ `giu-vi-tri` cộng
   * `lui-ve-giu-khoi` thì **21,84 m**. Tức dải dọc do **đích của mục đích** giữ,
   * không do bề của hộp — và cả ba mục đích ấy nhắm ra **ngoài** hộp:
   * `giu-vi-tri` về phía bóng, `chay-cho-sau-lung` về đường việt vị,
   * `lui-ve-giu-khoi` về tâm chỗ đứng thật.
   *
   * 📌 **Vì sao trục NGANG không cần trường này:** cả bốn đích ngang đều đã nằm
   * quanh hộp (`giu-vi-tri` về `bong.y`, mà `tamNgang` theo `bong.y`;
   * `chay-cho-sau-lung` **giữ nguyên** `choDung.y`; `lui-ve-giu-khoi` co về tâm
   * ngang). Nên AC-40.2 đi **8,52% → 97,11%** chỉ bằng hộp, còn AC-40.1 cần
   * phép kẹp này. Sự bất đối xứng ấy là một phép đo, không một lựa chọn.
   *
   * ⚠️ **Người dùng chốt mở rộng phạm vi T832 sang file này ngày 2026-12-02**,
   * sau khi phép đo trên cho thấy ngưỡng 70% của AC-40.1 không dựng được từ
   * `khoiDoiHinh.ts` một mình.
   */
  readonly khoi: HinhKhoi
  /** Toạ độ dọc hàng thủ cuối **ngoài thủ môn** của đối phương, mét. */
  readonly hangThuDoiPhuong: number
  /**
   * Chỗ người đang bị kèm, `null` nếu ô này không kèm ai.
   *
   * 📌 `plan.md` mục 5 viết *"ô đang kèm"* — một **chỉ số**. Nơi gọi tra chỉ số
   * ấy ra toạ độ, vì đó đúng là phép **O(1) mỗi người kèm, mỗi mốc** mà
   * **D161** mua AC-41.15 bằng: phân công ai kèm ai chạy mỗi lần bóng đổi chủ,
   * còn *đích* đọc lại mỗi mốc. Để file này tự tra là phải nhận cả 11 ô đối
   * phương vào một hàm chỉ tính cho một người.
   */
  readonly nguoiBiKem: Diem | null
}

/** Kẹp một số vào `[tu, den]`. */
/*
  📌 **`kepTrongSan` đã DỜI sang `coHoc.ts` (T863) và file này NHẬP LẠI nó.**

  `tachChen` nay cần đúng phép kẹp ấy, và `mucDich.ts` **nhập từ** `coHoc.ts` —
  nên để nó ở đây rồi nhập ngược là một **vòng phụ thuộc**, còn nhân bản nó là
  dựng hai bản chép tay của một phép kẹp sân, đúng bài học của **T825**. Chú
  thích đầy đủ (kể cả chuyện `trongSan` là một vị từ chứ không một phép kẹp)
  nay ở `coHoc.ts` cạnh định nghĩa.
*/

/** `+1` nếu bên này tấn công về phía `x` lớn, `−1` nếu ngược lại. */
function chieuTan(ben: BenSan): number {
  return ben === 'nha' ? 1 : -1
}

/**
 * Kẹp một đích **về phía sân mình** so với hàng thủ cuối của đối phương.
 *
 * ⚠️ **Đây là chỗ NHẬN THỨC CHÉO HAI ĐỘI vào engine lần đầu**, và nó là cơ chế
 * duy nhất trả **AC-41.7** — con số đầu bài của cả spec: hôm nay **99,6%** số
 * mốc người cao nhất của bên tấn công đứng **vượt** hàng thủ cuối đối phương,
 * trung vị vượt **10,3 m**, và AC đòi **dưới 20%**.
 *
 * 📌 **Vì sao *"chạy chỗ sau lưng"* lại bị kẹp lại trước hàng thủ.** Tên gọi
 * nói về **khoảng trống** sau lưng hàng thủ, nhưng một người **đứng** ở đó khi
 * bóng chưa đi là **việt vị**. Thứ một tiền đạo thật làm là ép sát **đường
 * việt vị** rồi chờ — nên đích ở phía sân mình, cách đường ấy
 * `LE_SAU_HANG_THU`.
 *
 * 🧮 **Bất biến, chứng minh được chứ không chỉ đo:** sau hàm này `x` cách
 * `hangThuDoiPhuong` ít nhất `LE_SAU_HANG_THU` về phía sân mình; và vì
 * `hangThuDoiPhuong` luôn **trong sân**, phép kẹp sân đi sau cũng không đưa
 * `x` **vượt** qua nó — nhiều nhất là ăn hết cái lề.
 */
export function kepSauHangThu(
  diem: Diem,
  hangThuDoiPhuong: number,
  ben: BenSan,
): Diem {
  const chieu = chieuTan(ben)
  /*
    ⚠️ **Một đầu vào không hữu hạn phải NÉM, không được đi tiếp.** Lượt thẩm
    đối kháng gọi `dichTheoMucDich('chay-cho-sau-lung', { … hangThuDoiPhuong:
    NaN })` và nhận về `{ x: NaN, y: 29 }` — không ném, không bị bắt, và phép
    kiểm *"mọi đích trongSan"* không với tới vì nó chỉ quét đầu vào hữu hạn.
    Một `NaN` đi vào toạ độ mốc là một `NaN` đi vào tệp xuất và vào bộ đo, nơi
    nó làm mọi phép so **im lặng sai** thay vì đỏ. Đúng triết lý của chính file
    này: *"một ô khuyết là một mốc khuyết"*.
  */
  if (!Number.isFinite(hangThuDoiPhuong)) {
    throw new Error(
      `kepSauHangThu: hangThuDoiPhuong = ${hangThuDoiPhuong}, phải là số hữu hạn`,
    )
  }
  const tran = hangThuDoiPhuong - chieu * LE_SAU_HANG_THU
  const x = chieu > 0 ? Math.min(diem.x, tran) : Math.max(diem.x, tran)
  return { x, y: diem.y }
}

/**
 * Kẹp thành phần **dọc** của một đích vào trong hộp khối (**T832**).
 *
 * ❗ **Đây là cơ chế trả AC-40.1**, và nó là một phép kẹp chứ một phép dời: một
 * đích đã nằm trong hộp **không dịch một mét nào**, nên nó không đổi hành vi ở
 * những mốc mà khối vốn đã gọn — chỉ cắt đúng những mốc có người nhắm ra ngoài.
 * Cùng lý lẽ đã giữ AC-30.5 ở lớp vẽ: một lực kéo đều tay sẽ dồn mọi người lại
 * một chỗ, còn một phép kẹp thì không.
 *
 * 🧮 **Và nó làm dải dọc thành một tính chất CẤU TRÚC, không một con số đo
 * được:** sau phép kẹp, `x` của mọi người mang ba mục đích ấy nằm trong một
 * đoạn dài đúng `khoi.daiDoc`, nên dải của họ **không thể** vượt bề hộp. Phần
 * duy nhất còn ngoài là `kem-nguoi` — xem `dichTheoMucDich`.
 *
 * ⚠️ **Trục NGANG không bị kẹp**, và đó là chủ ý: `tamNgang` đã theo `bong.y`
 * nên bốn đích ngang vốn quanh hộp (AC-40.2 đo **97,11%** khi chưa có phép kẹp
 * nào). Kẹp thêm trục ngang là cắt chuyển động mà không mua một AC nào.
 */
export function kepDocTrongKhoi(diem: Diem, khoi: HinhKhoi): Diem {
  const nua = khoi.daiDoc / 2
  return {
    x: Math.min(Math.max(diem.x, khoi.tamDoc - nua), khoi.tamDoc + nua),
    y: diem.y,
  }
}

/**
 * Tâm chỗ đứng của những ô **đang có người**, mét.
 *
 * ⏳ Bản tối thiểu: `hinhKhoi` (**T832**) đo cả tâm **và** dải của khối, có
 * đọc bóng và hiệu số. Ở đây chỉ cần một điểm để `lui-ve-giu-khoi` co về, và
 * nó phải sống ở **một** chỗ mà cả `phanMucDich` và nơi gọi `dichTheoMucDich`
 * cùng dùng — bài học của **T825**: hai bản chép tay là hai chỗ để trôi.
 *
 * Không ai có mặt thì trả tâm sân: một đội rỗng không có khối, và ném ở đây là
 * ném giữa lúc mô phỏng.
 */
export function tamDoiHinh(
  choDung: readonly Diem[],
  coMat: readonly boolean[],
): Diem {
  let tx = 0
  let ty = 0
  let n = 0
  for (let o = 0; o < choDung.length; o += 1) {
    if (!coMat[o]) continue
    tx += choDung[o]!.x
    ty += choDung[o]!.y
    n += 1
  }
  if (n === 0) return { x: TAM_X, y: TAM_Y }
  return { x: tx / n, y: ty / n }
}

/**
 * Điểm đích của một mục đích, mét — **luôn** trong sân.
 *
 * Bốn mục đích sân cho bốn đích **khác hướng** ở cùng một bối cảnh, và đó
 * chính là cơ chế của **AC-41.4**: hôm nay 22 vectơ dịch chuyển **song song
 * tuyệt đối** (`viTriMet.ts` chứng minh bằng đại số, không bằng phép đo), nên
 * *"ít nhất hai nhóm hướng cách nhau trên 90°"* đang là **0%**.
 *
 * - `giu-vi-tri` → về phía **bóng**, một phần `PHAN_BAM_BONG`.
 * - `chay-cho-sau-lung` → về phía **khung thành đối phương**, ép sát đường
 *   việt vị.
 * - `kem-nguoi` → về phía **người bị kèm**, lệch về phía khung thành nhà.
 * - `lui-ve-giu-khoi` → về phía **khung thành nhà**, khối co lại.
 * - `giu-khung` / `bo-tro-hang-thu` → trên tia khung thành nhà → bóng, kẹp
 *   trong một phần ba sân nhà.
 *
 * ⚠️ **Ba trong bốn mục đích sân đi qua `kepSauHangThu`, chỉ `kem-nguoi` thì
 * không — và ranh giới ấy có lý lẽ, không phải một danh sách trừ.** Người mang
 * `kem-nguoi` đang theo **một đối thủ cụ thể**, và `phanMucDich` chỉ phát mục
 * đích ấy khi đội mình **không** cầm bóng, nên việt vị không áp cho anh ta;
 * kẹp anh ta lại là bắt một hậu vệ thôi kèm một người đứng cao. Ba mục đích
 * còn lại là *"đi về một chỗ trên sân"*, và không chỗ nào trong số đó được
 * nằm bên kia đường việt vị. 🐞 Bản đầu chỉ kẹp `chay-cho-sau-lung` và **đo ra
 * người cao nhất vượt 5,25 / 7,13 / 13,38 m** ở ba trong bốn bối cảnh thử —
 * vì người cao nhất **không** phải người chạy chỗ.
 *
 * Không ném: một mốc không có đích là một mốc khuyết, và `switch` phủ hết tập
 * đóng nên `tsc` gác thay cho một nhánh `default` ném lỗi chết.
 */
export function dichTheoMucDich(mucDich: MucDich, bc: BoiCanhNguoi): Diem {
  const chieu = chieuTan(bc.ben)

  switch (mucDich) {
    case 'giu-vi-tri':
      return kepTrongSan(
        kepSauHangThu(
          kepDocTrongKhoi(
          {
            x: bc.choDung.x + (bc.bong.x - bc.choDung.x) * PHAN_BAM_BONG,
            y: bc.choDung.y + (bc.bong.y - bc.choDung.y) * PHAN_BAM_BONG,
          },
            bc.khoi,
          ),
          bc.hangThuDoiPhuong,
          bc.ben,
        ),
      )

    /*
      Đích là **đường việt vị**, không phải một quãng tiến viết tay: nhắm thẳng
      vào `hangThuDoiPhuong` rồi để `kepSauHangThu` lùi lại đúng một lề. Giữ
      nguyên `y` của chỗ đứng là thứ cho **bảo đảm một người một khoảng trống**
      của `phanMucDich` chạy được — hai người chạy chỗ có `choDung.y` cách nhau
      ít nhất `GIAN_TRONG_VUNG`, nên hai đích cũng vậy.
    */
    case 'chay-cho-sau-lung':
      return kepTrongSan(
        kepSauHangThu(
          kepDocTrongKhoi(
          { x: bc.hangThuDoiPhuong, y: bc.choDung.y },
            bc.khoi,
          ),
          bc.hangThuDoiPhuong,
          bc.ben,
        ),
      )

    /*
      Đứng **phía khung thành nhà** so với người bị kèm, đúng một
      ⚠️ **Bản đầu lấy `BAN_KINH_TRANH`; T864 đổi sang `SAN_GIAN_NGUOI`** —
      cùng lý lẽ mà `LUI_VE_SAN_MINH` của `viTriMet.ts` ghi lại, nhưng với con
      số **đúng**: lệch phải bằng khoảng mà `tachChen` **thật sự** muốn giữ.
      Lấy lệch nhỏ hơn là đặt đích vào chỗ `tachChen` sẽ đẩy ra, tức bắt hai
      lớp đánh nhau mỗi mốc — xem khối ❗❗ ngay trên `case 'kem-nguoi'`.

      Không kèm ai thì **ép quả bóng**: một người mang `kem-nguoi` mà không có
      đối tượng vẫn phải đi đâu đó, và đi về phía bóng là thứ gần nhất với ý
      của mục đích ấy. `phanMucDich` không bao giờ phát nhánh này — nó chỉ phát
      `kem-nguoi` kèm một ô đối phương — nhưng hàm này **thuần** và gọi được từ
      bất cứ đâu, nên nhánh phải có nghĩa.
    */
    /*
      ❗❗ **LỆCH LÀ `SAN_GIAN_NGUOI`, KHÔNG `BAN_KINH_TRANH` — T864, D184.**

      Chú thích ngay trên khai lệch `BAN_KINH_TRANH = 2,0` là *"đúng khoảng mà
      `tachChen` muốn giữ"*, và nó **đúng cho tới T860**, khi người dùng chốt
      nâng sàn giãn **2,0 → 3,1** (D179). Từ mốc ấy câu ấy sai và chính nó mô
      tả cái lỗi của mình: *"lấy lệch nhỏ hơn là đặt đích vào chỗ `tachChen` sẽ
      đẩy ra, tức bắt hai lớp đánh nhau mỗi mốc"*. `T829` là thứ đầu tiên phát
      `kem-nguoi`, nên lỗ ấy mới nổ ở đây.

      📊 **Đo được, 3 mã / 1.336.690 cặp:** AC-49.6 đếm **23.597** cặp không
      phân biệt được trên sa bàn (**1,765%**, cổng là 1% và dây bẫy 0,2%), `d`
      trung vị **2,296 m** và p75 **2,411 m** — dồn ngay **trên 2,0 m**, đúng
      chỗ hàm này nhắm. **95,1%** cặp xấu có `d < 3,1` m, tức **bên trong** cái
      sàn mà `tachChen` phải thi hành.

      🐞 **Và phép đo ấy bác một chẩn đoán tôi đã đưa người dùng:** tôi khai
      AC-49.6 trên sa bàn *"vỡ theo cấu trúc"* vì ngưỡng chồng đĩa theo trục sâu
      là **3,6062 m** > `3,1`. Chiều sâu chỉ giải thích **4,9%** số cặp xấu, tức
      **0,087%** số cặp — **dưới** dây bẫy 0,2%. Và `dy/d` trung bình **0,333**:
      chúng lệch **ngang**, không theo chiều sâu.

      📌 **`SAN_GIAN_NGUOI`, không `SAN_GIAN_NGUOI + LE_TACH`:** `tachChen` chỉ
      ra tay khi `d < SAN_GIAN_NGUOI`, nên nhắm **đúng** sàn là lệch **nhỏ
      nhất** mà hai lớp không đánh nhau — tức phép kèm **chặt nhất** còn hợp lệ.
      `mucDich.test.ts` ràng đúng **tính chất** ấy (`lệch ≥ sàn`), không ràng
      con số, nên ngày ai nâng sàn lần nữa thì phép kiểm **đỏ** chứ không trôi.
    */
    case 'kem-nguoi': {
      const nham = bc.nguoiBiKem ?? bc.bong
      return kepTrongSan({
        x: nham.x - chieu * SAN_GIAN_NGUOI,
        y: nham.y,
      })
    }

    /*
      Khối **co** quanh tâm rồi **lùi** về sân mình. Co bằng một phép đồng dạng
      nên hai chỗ đứng khác nhau vẫn cho hai đích khác nhau — xem
      `HE_SO_CO_KHOI`.
    */
    case 'lui-ve-giu-khoi':
      return kepTrongSan(
        kepSauHangThu(
          kepDocTrongKhoi(
          {
            x:
              bc.tamKhoi.x +
              (bc.choDung.x - bc.tamKhoi.x) * HE_SO_CO_KHOI -
              chieu * LUI_VE_SAN_MINH,
            y: bc.tamKhoi.y + (bc.choDung.y - bc.tamKhoi.y) * HE_SO_CO_KHOI,
          },
            bc.khoi,
          ),
          bc.hangThuDoiPhuong,
          bc.ben,
        ),
      )

    case 'giu-khung':
      return kepTrongSan(
        kepDichThuMon(diemTrenTiaKhungThanh(bc, SAU_GIU_KHUNG), bc.ben),
      )

    /*
      Thủ môn bổ trợ hàng thủ: ra tới **rìa một phần ba sân** của mình trên
      cùng tia ấy, rồi để `kepDichThuMon` giữ anh ta trong dải — hai mục đích
      thủ môn vì thế cho hai điểm cách nhau gần cả một phần ba sân, không phải
      hai biến thể của một chỗ.
    */
    case 'bo-tro-hang-thu':
      return kepTrongSan(
        kepDichThuMon(diemTrenTiaKhungThanh(bc, SAU_BO_TRO), bc.ben),
      )
  }
}

/**
 * Điểm cách tâm khung thành **nhà** đúng `quang` mét, trên tia hướng tới bóng.
 *
 * Bóng nằm đúng tâm khung thành thì tia không có hướng — lúc ấy lấy chiều tấn
 * công, vì đó là hướng duy nhất còn nghĩa.
 */
function diemTrenTiaKhungThanh(bc: BoiCanhNguoi, quang: number): Diem {
  const goc = tamKhungThanh(bc.ben)
  const dx = bc.bong.x - goc.x
  const dy = bc.bong.y - goc.y
  const dai = Math.hypot(dx, dy)
  if (dai === 0) return { x: goc.x + chieuTan(bc.ben) * quang, y: goc.y }
  return { x: goc.x + (dx / dai) * quang, y: goc.y + (dy / dai) * quang }
}

// ===========================================================================
// GIAI ĐOẠN C (T827) — phân công CẤP ĐỘI, tất định, không một lần rút
// ===========================================================================

/** Số ô trong một đội hình — bố cục 26 ô của `loMoc` cho mỗi đội đúng 11 ô. */
export const SO_O_DOI_HINH = 11

/**
 * Nhiều nhất bao nhiêu người cùng nhận **một** vai.
 *
 * 🧮 **Dẫn xuất: số cột của lưới vùng** (`TI_LE_COT_MET`, 3 cột). Một người
 * mỗi cột là lời phát biểu chiến thuật nhỏ nhất đọc được — và nó buộc con số
 * này đổi theo lưới chứ không theo cảm tính.
 */
export const SO_NGUOI_MOT_VAI = Object.keys(TI_LE_COT_MET).length

/** Bối cảnh của **cả đội** — đầu vào duy nhất của `phanMucDich`. */
export interface BoiCanhDoi {
  readonly ben: BenSan
  /** 11 chỗ đứng theo sơ đồ, thứ tự `doiHinhTrenSan`. */
  readonly choDung: readonly Diem[]
  /** 11 vị trí **hiện tại** — thứ quyết ai gần người cầm bóng nhất. */
  readonly viTri: readonly Diem[]
  /**
   * 11 cờ: ô này có người **trên sân** không.
   *
   * ⚠️ **Không có trường này thì trường hợp biên thẻ đỏ của `spec.md` mục 6
   * không dựng được**, và nó không có trong `plan.md` mục 5. Ô của người bị
   * thẻ đỏ **vẫn tồn tại** trong bố cục 26 ô — `cacThucTheCuaMoc`
   * (`tranLienTuc.ts:530`) đặt `coMat = 0` ở `tranLienTuc.ts:534` — nên không
   * có cờ này thì người gần người cầm bóng nhất **có thể là một người đã rời
   * sân**, và AC-41.14 báo đạt bằng một người không có trên sân.
   */
  readonly coMat: readonly boolean[]
  /** 11 cờ: ô này là thủ môn không. */
  readonly laThuMon: readonly boolean[]
  readonly bong: Diem
  /** 11 vị trí hiện tại của đối phương, cùng bố cục ô. */
  readonly viTriDoiPhuong: readonly Diem[]
  readonly coMatDoiPhuong: readonly boolean[]
  /**
   * Ô đối phương **đang cầm bóng**, hoặc `-1` khi bóng đang bay / không ai cầm.
   */
  readonly oCamBongDoiPhuong: number
  /**
   * Đối phương đang là bên **cầm bóng của pha** hay không.
   *
   * 📌 **Không phải *"có ai đang chạm bóng không"*.** Bóng bay thì không ai
   * giữ (`tranLienTuc.ts:809` đặt `giuThucSu = KHONG_AI_GIU` khi `dangBay`),
   * nhưng pha vẫn có `benCong`. Lấy bên của **pha** làm mốc giữ cho mỗi mốc có
   * một bên tấn công và một bên phòng ngự — nếu lấy *"ai đang chạm bóng"* thì ở
   * mọi mốc bóng bay cả 22 người rơi về `giu-vi-tri`, và **AC-41.3** (*từ 3 mục
   * đích trở lên ở ≥ 80% số mốc*) mất đúng những mốc ấy.
   */
  readonly doiPhuongCamBong: boolean
  /** Toạ độ dọc hàng thủ cuối **ngoài thủ môn** của đối phương, mét. */
  readonly hangThuDoiPhuong: number
  /**
   * Việc mà đội này đã chọn sau khi **vừa mất bóng**, hoặc `null` khi không ở
   * trong một cửa sổ phản ứng (**T833**, AC-40.4).
   *
   * ⚠️ **`'lui-ve'` TẮT HẲN bước kèm người**, không chỉ *"lùi thêm một chút"* —
   * và đó là điều kiện để mệnh đề (3) của AC-40.4 (*"việc đã chọn PHẢI đọc được
   * trong dữ liệu trận"*) đạt được **qua chính cột mục đích**. Nhánh phòng ngự
   * vốn phát **cả** `kem-nguoi` **và** `lui-ve-giu-khoi`, nên hai nhánh chỉ
   * phân biệt được nếu một trong hai **vắng hẳn** một mã.
   *
   * 🧮 Giá: mỗi cửa sổ `'lui-ve'` là một quãng **không ai kèm**, nên nó ăn vào
   * **AC-41.14** (*"≥ 90% số mốc có người kèm"*). Hai AC ấy **đối nhau theo cấu
   * trúc** — xem khối chú thích ở `khoiDoiHinh.ts`.
   */
  readonly phanUng: PhanUngMatBong | null
}

/**
 * Một ô đã được chia vai: mục đích, và **ai** là đối tượng kèm.
 *
 * ⚠️ **`plan.md` mục 5 khai output là `readonly MucDich[]` — và như thế thì
 * hai câu "Xong khi" của `tasks.md` T827 không dựng được:** *"không hai người
 * cùng kèm một đối thủ"* là một tính chất của **phép phân công**, không của
 * danh mục, nên nó phải đọc được từ **kết quả trả về**. `oKem` chính là
 * `oDangKem` của `TrangThaiNguoiLienTuc` (`plan.md` mục 4.2), và nó là thứ
 * **D161** giữ qua các mốc để AC-41.15 đơn điệu. Mười một `MucDich` vẫn lấy
 * được bằng một `.map`.
 */
export interface PhanCongMucDich {
  readonly mucDich: MucDich
  /** Ô đối phương đang kèm, hoặc `-1`. */
  readonly oKem: number
}

/** Khoảng cách bình phương — so sánh thì không cần căn. */
function khoangBinhPhuong(a: Diem, b: Diem): number {
  const dx = a.x - b.x
  const dy = a.y - b.y
  return dx * dx + dy * dy
}

/**
 * Chia vai cho **cả đội**: 11 ô vào, 11 mục đích ra.
 *
 * ⚠️ **Một phép phân công, không phải mười một lựa chọn độc lập** (**D152**).
 * Ba AC và hai trường hợp biên đòi một tính chất của **tập hợp**: ít nhất một
 * người kèm người cầm bóng (**AC-41.14**), không hai người kèm cùng một đối
 * thủ (`spec.md` mục 6), **chỉ một** người đi vào một khoảng trống (mục 6).
 * Mười một quyết định độc lập không thoả được chúng, và mọi cách vá sau đó là
 * dựng lại một phép phân công bằng đường vòng.
 * 📌 *"Mỗi cầu thủ có suy nghĩ riêng"* **vẫn đúng**: mỗi người nhận mục đích
 * riêng và **đích** riêng; thứ ở cấp đội là **việc chia vai**.
 *
 * ⚠️ **KHÔNG TIÊU MỘT LẦN RÚT NÀO**, và đó là lý do chữ ký không có `rng`.
 * `plan.md` mục 5 liệt `rng` trong `BoiCanhDoi`; `tasks.md` T827 nói thẳng
 * *"không tiêu một lần rút nào"*. Hai câu không thể cùng đúng, và task thắng:
 * `rng` là của `phanUngMatBong` (**T833**), nơi cửa sổ 3–5 giây **phải** ngẫu
 * nhiên. Ở đây thứ tự **ô đội hình** (0..10) làm cả việc của một lần rút: nó
 * phá đối xứng, nó tất định, và nó đúng khuôn `choDungDoiHinhMet` đã dùng.
 *
 * Ném nếu một mảng khác 11 ô: một ô khuyết là một mốc khuyết.
 */
export function phanMucDich(bc: BoiCanhDoi): readonly PhanCongMucDich[] {
  for (const [ten, mang] of [
    ['choDung', bc.choDung],
    ['viTri', bc.viTri],
    ['coMat', bc.coMat],
    ['laThuMon', bc.laThuMon],
    ['viTriDoiPhuong', bc.viTriDoiPhuong],
    ['coMatDoiPhuong', bc.coMatDoiPhuong],
  ] as const) {
    if (mang.length !== SO_O_DOI_HINH) {
      throw new Error(
        `phanMucDich: ${ten} có ${mang.length} ô, phải đúng ${SO_O_DOI_HINH}`,
      )
    }
  }

  /*
    Mặc định là **mã 0**, không phải một ô trống.

    Ô vắng mặt (thẻ đỏ) giữ `giu-vi-tri` tới cuối hàm và không bao giờ nhận một
    vai nào — đúng trường hợp biên *"mục đích PHẢI phân lại cho số người còn
    lại"*, và `giu-vi-tri` = 0 là mục đích **có nghĩa khi chưa ai quyết định
    gì** (**D175**).
  */
  const ra: { mucDich: MucDich; oKem: number }[] = bc.choDung.map(() => ({
    mucDich: 'giu-vi-tri' as MucDich,
    oKem: -1,
  }))
  const daChia: boolean[] = bc.choDung.map(() => false)

  // ---- Bước 1: thủ môn, và chỉ thủ môn, nhận hai mục đích thủ môn ----
  for (let o = 0; o < SO_O_DOI_HINH; o += 1) {
    if (!bc.coMat[o] || !bc.laThuMon[o]) continue
    ra[o]!.mucDich = bc.doiPhuongCamBong ? 'giu-khung' : 'bo-tro-hang-thu'
    daChia[o] = true
  }

  const chieu = chieuTan(bc.ben)

  if (bc.doiPhuongCamBong) {
    /*
      ---- Bước 2: kèm người ----

      Người cầm bóng được kèm **TRƯỚC**, bởi người có mặt gần anh ta nhất:
      AC-41.14 vì thế đúng **theo cấu trúc**, không theo một tỉ lệ đo được. Hoà
      thì ô nhỏ hơn thắng, nên hàm tất định tới từng phần tử (**R73**).

      Bóng đang bay thì không ai cầm (`oCamBongDoiPhuong = -1`); lúc ấy nhắm
      **đối thủ gần bóng nhất**, vì đó là người sắp cầm nó.
    */
    /*
      ❗❗ **CẢ BƯỚC NÀY BỊ TẮT trong một cửa sổ `'lui-ve'`** (T833, AC-40.4).
      Không một ô nào nhận `kem-nguoi`, nên cột mục đích của những mốc ấy mang
      **đúng không** mã kèm — dấu hiệu mà phép đo đọc để nói đội ấy đã chọn
      *"lùi về giữ khối"* chứ *"ép lại ngay"*.
    */
    if (bc.phanUng !== 'lui-ve') {
      const uuTien: number[] = []
      const oNhamDau = oCamBongHoacGanBong(bc)
      if (oNhamDau >= 0) uuTien.push(oNhamDau)
      for (const d of thuTuDoiThuTheoBong(bc)) {
        if (d !== oNhamDau) uuTien.push(d)
      }

      let daKem = 0
      for (const oDoiThu of uuTien) {
        if (daKem >= SO_NGUOI_MOT_VAI) break
        const nguoiKem = oGanNhat(bc, daChia, bc.viTriDoiPhuong[oDoiThu]!)
        if (nguoiKem < 0) break
        ra[nguoiKem]!.mucDich = 'kem-nguoi'
        ra[nguoiKem]!.oKem = oDoiThu
        daChia[nguoiKem] = true
        daKem += 1
      }
    }

    /*
      ---- Bước 3: lùi về giữ khối ----

      Ai đang ở **phía trên** tâm khối của chính đội mình thì lùi về. Đọc
      `choDung` chứ không `viTri`: vai phải bám **sơ đồ**, không bám chỗ một
      người tình cờ đang đứng — nếu không thì một tiền đạo bị đẩy lùi một mốc
      sẽ đổi vai, và mục đích nhảy qua lại từng mốc thay vì đứng yên giữa hai
      lần chọn (AC-41.19).
    */
    /*
      ❗ **Trong một cửa sổ `'lui-ve'` thì CẢ ĐỘI lùi, không chỉ ai đứng trên tâm
      khối** (T833). Nhờ thế cột mục đích của cửa sổ ấy mang `lui-ve-giu-khoi` ở
      **mọi** ô sân, cộng hai mã thủ môn — một hình không lẫn được với nhánh
      `'ep-lai'`.

      📌 `giu-vi-tri` vì thế **vắng** ở đội ấy suốt cửa sổ. **AC-41.3** (≥ 3 mục
      đích ở ≥ 80% số mốc) vẫn đạt, vì nó đếm trên **cả 22 ô**: đội kia đang tấn
      công nên vẫn mang `bo-tro-hang-thu`, `chay-cho-sau-lung` và `giu-vi-tri`.
    */
    const tam = tamDoiHinh(bc.choDung, bc.coMat)
    for (let o = 0; o < SO_O_DOI_HINH; o += 1) {
      if (daChia[o] || !bc.coMat[o]) continue
      if (bc.phanUng === 'lui-ve' || (bc.choDung[o]!.x - tam.x) * chieu > 0) {
        ra[o]!.mucDich = 'lui-ve-giu-khoi'
        daChia[o] = true
      }
    }
  } else {
    /*
      ---- Bước 4: chạy chỗ sau lưng ----

      **Mỗi khoảng trống đúng một người**, và điều ấy đúng theo cấu trúc chứ
      không theo một phép dò sau: một ô chỉ nhận vai này nếu `choDung.y` của nó
      cách **mọi** người chạy đã chọn ít nhất `GIAN_TRONG_VUNG`. Vì
      `dichTheoMucDich` giữ nguyên `y` cho vai này, hai đích cũng cách nhau ít
      nhất khoản ấy — đúng con số mà `choDungDoiHinhMet` đã dùng để hai người
      cùng vùng không đứng chung một điểm (**T814**).

      ⚠️ **KHÔNG có điều kiện *"phải còn chỗ để chạy"*, và việc bỏ nó là một
      phép đo chứ không một sở thích.** Bản đầu loại người đã ở **bên kia** hàng
      thủ ra khỏi danh sách, với lý lẽ *"anh ta phải lùi về chứ không chạy
      tiếp"*. Đo ra: chính điều kiện ấy để hai `ST` rơi về `giu-vi-tri`, và
      người cao nhất của bên tấn công đứng **vượt 5,25–13,38 m** ở ba trong bốn
      bối cảnh thử — tức **AC-41.7 vỡ ở đúng ô duy nhất nó đo**. `chay-cho-sau-
      lung` là mục đích có đích **bị kẹp về đường việt vị**, nên với người đã
      việt vị nó đúng là *"lùi về cho hợp lệ"*. Ưu tiên anh ta **trước**, đừng
      loại anh ta ra.

      🐞 **Thứ tự duyệt là CAO NHẤT TRƯỚC, không phải ô 0 trước, và đó là một
      lỗi đã đo được chứ không phải một sở thích.** Duyệt theo ô thì ô 1–3 là
      **hậu vệ** và họ nhận cả ba suất chạy chỗ, nên hai tiền đạo rơi về
      `giu-vi-tri` — mà `giu-vi-tri` **không qua `kepSauHangThu`**. Đo trên đội
      hình 4-4-2: chỗ đứng của `ST` là `x = 88,5` còn hàng thủ cuối của đối
      phương ở `74,25`, nên đích `giu-vi-tri` của anh ta là `79,50` — **vượt
      5,25 m**, và **AC-41.7 vỡ ngay ở ô duy nhất mà nó đo**. Xếp người ở trên
      trước thì hai `ST` nhận suất chạy, đích của họ bị kẹp về `73,25`, và
      người cao nhất của bên tấn công **không còn vượt** hàng thủ.

      Vẫn **tất định**: khoá sắp xếp là `choDung.x` theo chiều tấn công, hoà thì
      ô nhỏ hơn thắng.
    */
    const ungVien = [...Array(SO_O_DOI_HINH).keys()].sort((p, q) => {
      const dp = bc.choDung[p]!.x * chieu
      const dq = bc.choDung[q]!.x * chieu
      return dp === dq ? p - q : dq - dp
    })
    const yDaChon: number[] = []
    for (const o of ungVien) {
      if (yDaChon.length >= SO_NGUOI_MOT_VAI) break
      if (daChia[o] || !bc.coMat[o] || bc.laThuMon[o]) continue
      const cho = bc.choDung[o]!
      if (yDaChon.some((y) => Math.abs(y - cho.y) < GIAN_TRONG_VUNG)) continue
      ra[o]!.mucDich = 'chay-cho-sau-lung'
      daChia[o] = true
      yDaChon.push(cho.y)
    }
  }

  return ra
}

/** Ô đối phương đang cầm bóng; không ai cầm thì ô gần bóng nhất, hoặc `-1`. */
function oCamBongHoacGanBong(bc: BoiCanhDoi): number {
  const o = bc.oCamBongDoiPhuong
  if (o >= 0 && o < SO_O_DOI_HINH && bc.coMatDoiPhuong[o]) return o
  return thuTuDoiThuTheoBong(bc)[0] ?? -1
}

/** Các ô đối phương **có mặt**, xếp theo khoảng cách tới bóng rồi theo ô. */
function thuTuDoiThuTheoBong(bc: BoiCanhDoi): readonly number[] {
  const co: number[] = []
  for (let d = 0; d < SO_O_DOI_HINH; d += 1) {
    if (bc.coMatDoiPhuong[d]) co.push(d)
  }
  return co.sort((p, q) => {
    const dp = khoangBinhPhuong(bc.viTriDoiPhuong[p]!, bc.bong)
    const dq = khoangBinhPhuong(bc.viTriDoiPhuong[q]!, bc.bong)
    return dp === dq ? p - q : dp - dq
  })
}

/**
 * Ô **chưa chia vai, có mặt, không phải thủ môn** gần `nham` nhất, hoặc `-1`.
 *
 * `daChia` là thứ cho bảo đảm *"không hai người cùng kèm một đối thủ"*: một ô
 * đã nhận vai thì không ứng cử lần nữa, nên phép phân công là một **đơn ánh**
 * từ người kèm sang đối thủ, không phải một phép chọn độc lập mười một lần.
 */
function oGanNhat(
  bc: BoiCanhDoi,
  daChia: readonly boolean[],
  nham: Diem,
): number {
  let tot = -1
  let totNhat = Infinity
  for (let o = 0; o < SO_O_DOI_HINH; o += 1) {
    if (daChia[o] || !bc.coMat[o] || bc.laThuMon[o]) continue
    const d = khoangBinhPhuong(bc.viTri[o]!, nham)
    if (d < totNhat) {
      totNhat = d
      tot = o
    }
  }
  return tot
}
