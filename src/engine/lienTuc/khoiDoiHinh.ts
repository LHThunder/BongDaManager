import type { PositionId } from '../../domain/types'
import { DAI_SAN, RONG_SAN, TAM_Y, type BenSan } from '../hinhHocSan'
import { CAC_COT, CAC_DAI, vungCuaViTri } from '../vung'
import { BAN_KINH_TRANH, SAN_GIAN_NGUOI, type Diem } from './coHoc'
import { GIAN_TRONG_VUNG } from './viTriMet'

/*
  ====================================================================
  KHỐI ĐỘI HÌNH CÓ HÌNH DẠNG, VÀ HÌNH DẠNG ẤY ĐỌC TRẠNG THÁI (T832).
  ====================================================================

  ❗ **File này tồn tại vì hai bảng tỉ lệ của `viTriMet.ts` là nguyên nhân SỐ
  HỌC của việc ba AC khối không đạt được** — không phải vì một mô hình đẹp hơn.
  `plan.md` **D165** viết phép tính đầy đủ; đây là phần kết luận:

  - `TI_LE_DAI_MET × 105` cho tâm bốn dải **10,5 / 36,75 / 68,25 / 94,5**; trừ
    `LUI_VE_SAN_MINH = 6` còn **4,5 / 30,75 / 62,25 / 88,5**. Mười người ngoài
    thủ môn của một 4-4-2 nằm ở dải 1–2–3, tức chỗ đứng trải **57,75 m** — so
    với **30–40 m** của **AC-40.1** là **vượt trần 44%**.
  - Bề ngang `(0,78 − 0,22) × 68 =` **38,08 m** là một **hằng số không đọc
    ai**. **AC-40.5** đòi bề ngang khi có bóng **lớn hơn ≥ 5 m** so với khi
    không có bóng, và hiệu của một hằng số với chính nó là **0**.

  Nên hai AC ấy không đạt được **dù `phanDichCuaO` có là gì** — đó là lý do
  task này **thay** hai bảng ấy chứ không nhân chúng với một hệ số.

  📊 **NỀN SAU LÁT 1, đo trên 10 mã, 18.089 mốc** (`doMucDich.test.ts`, bảng
  `T823` đã nêu lại ở `T865`) — đây là chỗ task này xuất phát, **không** phải
  con số 44,80 / 29,33 của `T823` (đo **trước** lát 1):

  | AC | nền sau lát 1 | **sau T832** | ngưỡng | |
  |---|---|---|---|---|
  | AC-40.1 dải dọc trung bình | 47,2628 m | **36,067 m** | 30–40 m | ✅ vào dải |
  | AC-40.1 tỉ lệ mốc trong dải | 33,15% | **51,68%** | ≥ 70% | ❌ ×1,56 |
  | AC-40.2 dải ngang trung bình | 32,5182 m | **39,966 m** | 35–45 m | ✅ |
  | AC-40.2 tỉ lệ mốc trong dải | 8,52% | **97,25%** | ≥ 70% | ✅ **ĐẠT** |
  | AC-40.3 tương quan `r` | 0,6743–0,7702 | **0,8488–0,8966** | ≥ 0,6 | ✅ lề 0,074 → **0,249** |
  | AC-40.5 chênh ngang | +1,090 m | **+1,250 m** | ≥ 5 m | ❌ — việc của `T834` |

  ⚠️ **Hai AC đòi hai chiều NGƯỢC NHAU trên cùng một đội hình** — nén dọc
  **và** nới ngang — nên một phép co giãn đồng dạng (phương án (b) của D165)
  không trả được cả hai. Khối phải có **hai** chiều rời nhau, và đó chính là
  hình dạng mà hàm dưới đây trả.
*/

/**
 * Hình dạng khối của **một** đội ở **một** mốc, tính bằng mét.
 *
 * `tamDoc` và `tamNgang` là toạ độ **tuyệt đối** trên sân (`x`, `y`), không
 * phải toạ độ theo chiều tấn công — nên cái hộp này đọc được mà không cần biết
 * đội nào. Chiều tấn công chỉ vào ở phép **xếp dải vào hộp**
 * (`choDungKhoiMet`), đúng một chỗ.
 */
export interface HinhKhoi {
  /** Tâm khối theo trục dọc sân, mét — toạ độ `x` tuyệt đối. */
  readonly tamDoc: number
  /** Tâm khối theo trục ngang sân, mét — toạ độ `y` tuyệt đối. */
  readonly tamNgang: number
  /** Bề dọc của khối, mét. */
  readonly daiDoc: number
  /** Bề ngang của khối, mét. */
  readonly daiNgang: number
}

/** Trạng thái mà hình khối đọc. */
export interface BoiCanhKhoi {
  readonly ben: BenSan
  readonly bong: Diem
  /**
   * Đội này đang là bên **tổ chức pha** hay không — quyết **bề ngang**
   * (**T834**, AC-40.5).
   *
   * 📌 Đọc theo **pha**, không theo *"ai đang chạm bóng"*, cùng lý lẽ mà
   * `BoiCanhDoi.doiPhuongCamBong` đã ghi: quả bóng bay thì không ai giữ, nhưng
   * pha vẫn có một bên tấn công.
   */
  readonly coBong: boolean
  /** Phút đang chơi. */
  readonly phut: number
  /** Tổng số phút của trận, **kể cả bù giờ** — đo được **94–99** (**D167**). */
  readonly tongPhut: number
  /** Hiệu số bàn thắng **của chính đội này**; dương nghĩa là đang dẫn. */
  readonly hieuSoBanThang: number
}

/*
  ====================================================================
  BA CON SỐ HIỆU CHỈNH, VÀ MỌI THỨ CÒN LẠI LÀ DẪN XUẤT.
  ====================================================================

  ⚠️ **`DAI_KHOI_DOC`, `DAI_KHOI_NGANG` và `LUI_TAM_KHOI` là BA THAM SỐ HIỆU
  CHỈNH, không phải ba dẫn xuất — và việc ấy phải nói ra.** Chúng là bề và tâm
  của **chỗ đứng**, còn AC đo bề của **vị trí thật**, và giữa hai thứ ấy có cả
  `dichTheoMucDich` cộng `tachChen`. Đây là **R70 đúng khuôn**: *"một bài hiệu
  chỉnh, không phải một bài cấu trúc"*.

  🐞 **Bản đầu của task này dẫn hai con số từ một tỉ số, và PHÉP ĐO BÁC CẢ PHÉP
  DẪN.** Lý lẽ ấy là: bề đo được bằng `0,8184` lần bề chỗ đứng (đo trên nền sau
  lát 1: `47,2628 / 57,75`), nên muốn bề đo được `35 m` thì lấy `35 / 0,8184 =
  42,8`. Quét trên 10 mã cho thấy tỉ số ấy **không phải một hằng số** — nó còn
  **không cùng dấu**:

  | `DAI_KHOI_DOC` | bề dọc đo được | tỉ lệ mốc trong dải |
  |---|---|---|
  | 20 | 46,33 | 0,1773 |
  | 42,8 | **51,34** | 0,3138 |
  | 57,75 | 59,79 | 0,0574 |

  Độ dốc là **−0,116** m trên mỗi mét — nén hộp làm bề đo được **tăng**. Chẩn
  đoán đọc được từ cột mục đích của tệp xuất: hai đầu dải do **đích của mục
  đích** giữ, không do bề hộp — `giu-vi-tri` giữ đầu sâu ở **82,29%** số mốc,
  `chay-cho-sau-lung` giữ đầu cao ở **64,83%**, và cả hai nhắm ra **ngoài** hộp.
  Đó là lý do `mucDich.ts` phải có `kepDocTrongKhoi`, và là lý do người dùng
  chốt mở rộng phạm vi `T832` sang file ấy ngày 2026-12-02.

  📊 **Sau phép kẹp, tỉ số thành ổn định và phép dẫn mới thành đúng:**

  | `DAI_KHOI_DOC` | bề dọc đo được | tỉ số | tỉ lệ mốc trong dải |
  |---|---|---|---|
  | 34 | 29,46 | 0,866 | 0,3648 |
  | 36 | 30,94 | 0,859 | 0,4281 |
  | 38 | 32,38 | 0,852 | 0,5276 |
  | **42,8** | **36,07** | **0,843** | **0,5168** |

  `42,8` được giữ chứ `38` dù `38` cho tỉ lệ hơn **một điểm**: `36,07` nằm
  **đúng giữa** dải `30–40`, tức lề lớn nhất về cả hai biên, còn `32,38` sát
  sàn `30`. Cả hai đều **chưa đạt** ngưỡng `70%`, nên một điểm không đổi kết
  luận, còn lề thì đổi.

  ❗ **Và ngưỡng 70% của AC-40.1 KHÔNG đạt được trong phạm vi này — 51,68%.**
  Bảy giả thuyết đã được đo và bác: bề hộp, `LUI_TAM_KHOI`, nhịp của trục dọc
  (mỗi mốc / biên chuỗi), sàn mép sau, phép trôi theo tâm thật, thứ tự hai phép
  kẹp, và kẹp cả `kem-nguoi`. Cái cuối mua **+0,6 điểm** cho AC-40.1 mà mất
  **13 điểm** của AC-41.15, nên nó bị bỏ. Phần còn thiếu nằm ở `tachChen` và ở
  `kem-nguoi` — xem **R86**.
*/

/** Số dải của lưới vùng — **dẫn xuất**, để lưới đổi thì phép xếp đổi theo. */
export const SO_DAI_LUOI = CAC_DAI.length

/** Số cột của lưới vùng — **dẫn xuất**, cùng lý lẽ. */
export const SO_COT_LUOI = CAC_COT.length

/**
 * Bề **dọc** của khối chỗ đứng, mét.
 *
 * 🧮 Hiệu chỉnh — xem bảng quét ở khối chú thích trên. Bề đo được là **36,07 m**
 * (tỉ số `0,843`), đúng giữa dải **30–40 m** của **AC-40.1**.
 */
export const DAI_KHOI_DOC = 42.8

/**
 * Bề **ngang** của khối chỗ đứng, mét.
 *
 * 🧮 Hiệu chỉnh cho **AC-40.2**: bề đo được **39,97 m**, đúng giữa dải
 * **35–45 m**, và **97,25%** số mốc nằm trong dải — vế này **ĐẠT**, đi từ
 * **8,52%**.
 *
 * ❗ **Và nó đạt mà KHÔNG cần một phép kẹp nào**, khác hẳn trục dọc. Lý do là
 * cả bốn đích ngang vốn đã quanh hộp: `giu-vi-tri` về `bong.y` mà `tamNgang`
 * theo `bong.y`; `chay-cho-sau-lung` **giữ nguyên** `choDung.y`;
 * `lui-ve-giu-khoi` co về tâm ngang; `kem-nguoi` về `y` của một đối thủ, người
 * cũng đứng trong khối của đội anh ta. Sự bất đối xứng giữa hai trục là một
 * **phép đo**, không một lựa chọn thiết kế.
 *
 * ⚠️ Con số này còn phải chừa chỗ cho **AC-40.5** (`T834`): bề ngang **khi có
 * bóng** rộng hơn ≥ 5 m, nên `46,8 + 5 = 51,8 m` vẫn phải lọt trong sân rộng
 * 68 m cùng với phần dịch tâm — xem `HE_SO_TAM_NGANG`.
 */
export const DAI_KHOI_NGANG = 34

/**
 * Bề ngang **cộng thêm** khi đội này đang có bóng, mét (**T834**, AC-40.5).
 *
 * ❗ **AC-40.5 đòi hiệu của hai bề ĐO ĐƯỢC ≥ 5 m**, không hiệu của hai bề hộp,
 * và bộ đo gác **từng đội** — nên cả 20 giá trị (10 mã × 2 đội) phải qua, không
 * chỉ cái trung bình. Con số này được **quét rồi chốt**; bảng quét ở khối chú
 * thích dưới `DAI_KHOI_NGANG_TOI_DA`.
 *
 * 📌 **Một hằng ở MỘT chỗ**, đúng điều kiện ra của `T834`: cả `hinhKhoi` lẫn
 * `DAI_KHOI_NGANG_TOI_DA` đọc chính nó, nên không có một con số thứ hai để trôi.
 */
export const GIAN_KHI_CO_BONG = 16

/**
 * Bề ngang **lớn nhất** mà một khối có thể có — hộp của đội đang có bóng.
 *
 * ❗❗ **`HE_SO_TAM_NGANG` phải dẫn từ con số NÀY, không từ bề của mốc** — và
 * một phép đo bác phương án kia: dẫn từ `DAI_KHOI_NGANG` cho `tamNgang` dịch
 * tới `±10,6 m`, nên hộp của đội **có bóng** (rộng `50`) chạm `44,6 + 25 = 69,6`
 * — **ra khỏi sân rộng 68**. Dẫn từ bề lớn nhất thì hộp **rộng nhất** vừa lọt,
 * nên hộp hẹp hơn càng lọt.
 */
export const DAI_KHOI_NGANG_TOI_DA = DAI_KHOI_NGANG + GIAN_KHI_CO_BONG

/**
 * Phần mà tâm ngang khối dịch theo `bong.y` — **dẫn xuất, không chọn**.
 *
 * 🧮 **Cái hộp không được ra khỏi sân, và điều đó CHỐT luôn hệ số.** Tâm ngang
 * dịch nhiều nhất `(RONG_SAN / 2) × hệ số` khi bóng ra sát biên, nên để
 * `tamNgang ± daiNgang/2` còn trong `[0, RONG_SAN]` thì
 *
 *     (RONG_SAN/2) × hệ số + daiNgang/2 ≤ RONG_SAN/2
 *     ⟺ hệ số ≤ 1 − daiNgang / RONG_SAN
 *
 * Lấy **đúng** biên ấy: khối dịch ngang **xa nhất mà sân còn chứa nổi nó**.
 *
 * 📌 **Vì sao biên chứ không một con số nhỏ hơn cho an toàn:** **AC-40.3** đo
 * tương quan giữa `bong.y` và tâm ngang khối, và lề của nó chỉ còn **0,074**
 * sau lát 1. Mọi phần hệ số bỏ đi là một phần tương quan bỏ đi.
 *
 * ⚠️ **Và nó khiến một phép kẹp trở thành KHÔNG CẦN** — đó là cả giá trị của
 * dẫn xuất này. Kẹp cái hộp vào sân sẽ làm `tamNgang` **phẳng** ở hai biên,
 * tức thôi đơn điệu tăng đúng chỗ `T832` đòi nó đơn điệu tăng, và ăn thêm
 * tương quan ở đúng những mốc bóng ra biên — những mốc có sức phân biệt
 * **cao nhất**.
 */
export const HE_SO_TAM_NGANG = 1 - DAI_KHOI_NGANG_TOI_DA / RONG_SAN

/**
 * Tâm khối lùi **sau** quả bóng bao nhiêu mét, theo chiều tấn công.
 *
 * ⚠️ **Tham số hiệu chỉnh thứ ba, và nó THAY một dẫn xuất đã bị phép đo bác.**
 * Bản đầu dẫn tâm dọc không một tham số tự do nào: *"khối theo bóng xa nhất mà
 * sân còn chứa nổi nó"*, tức `tamDoc = daiDoc/2 + bDoc × (DAI_SAN − daiDoc) /
 * DAI_SAN`. Phép dẫn ấy **sai bóng đá**: ở `bDoc = 26` nó đặt tâm khối ở `36,8`
 * — **10,8 m TRƯỚC quả bóng** — tức một khối phòng ngự đứng cao hơn quả bóng nó
 * đang phòng ngự. Thay bằng *"lùi sau bóng một quãng, kẹp ở hai đầu sân"*, và
 * quãng ấy là một con số đo.
 *
 * 📊 Quét trên 10 mã (với `daiDoc = 42,8`, trước khi có `kepDocTrongKhoi`): bề
 * dọc đo được **51,34 / 57,25 / 65,71 m** ở `lui = 2 / 8 / 16`, tức mỗi mét
 * `lui` cộng **≈ 1,03 m** vào bề. Nên `2` là giá trị nhỏ nhất còn mang nghĩa —
 * *"khối đứng sau bóng"* — mà chưa trả giá. `0` sẽ làm hằng này thành mã chết,
 * và một phép kiểm ở `khoiDoiHinh.test.ts` ràng nó **lớn hơn 0** đúng vì thế.
 */
export const LUI_TAM_KHOI = 2

/**
 * Số phút cuối trận mà đội **đang dẫn** lùi khối (**T834**, AC-40.16).
 *
 * ⚠️ **Nó đếm từ `tongPhut`, không từ 90** — tức phút **79–84** trên 10 mã, chứ
 * **không** phút 75. Không trận nào dài đúng 90 phút: đo được **94–99** phút vì
 * bù giờ, và **D167** chốt đọc *"trận 90 phút"* của AC là *"trận đủ độ dài"*.
 * Lấy 90 làm mốc ở đây sẽ cho một cửa sổ dài **19–24** phút thay vì 15.
 */
export const SO_PHUT_CUOI = 15

/**
 * Tâm dọc khối lùi bao nhiêu mét khi đội đang dẫn ở 15 phút cuối, mét.
 *
 * ❗ **Con số được QUÉT, và độ dốc của nó chỉ `0,51` mỗi mét** — không `1` như
 * một phép tịnh tiến thuần sẽ cho, vì cú lùi đi qua `kepSauHangThu` cùng phép
 * kẹp `docThapNhat` và cả `tachChen`. Xem **R88** cho phép đo đầy đủ và cho lý
 * do ngưỡng *"mỗi mẫu ≥ 3 m"* của AC-40.16 **không dựng được**.
 */
export const LUI_KHI_DAN = 12
/**
 * Chỗ đứng theo sơ đồ của thủ môn, cách vạch vôi nhà bao nhiêu mét.
 *
 * 🧮 **Dẫn xuất, không đặt tay:** `SAU_GIU_KHUNG` của `mucDich.ts` là chỗ thủ
 * môn **thật sự** đứng khi `giu-khung`, nên chỗ đứng *theo sơ đồ* của anh ta
 * bằng đúng khoản ấy là chỗ duy nhất không sinh một con số thứ hai cho cùng
 * một người. Nhập ngược từ `mucDich.ts` là một **vòng phụ thuộc** (`mucDich`
 * nhập file này), nên con số được **dẫn lại** từ cùng hằng gốc —
 * `BAN_KINH_TRANH` — và một phép kiểm ở `khoiDoiHinh.test.ts` ràng hai thứ
 * bằng nhau, nên ngày một bên đổi thì phép kiểm đỏ chứ không trôi.
 */
export const SAU_KHUNG_THU_MON = BAN_KINH_TRANH

/**
 * Hình khối của một đội ở một mốc.
 *
 * 🧮 **Tâm dọc là một dẫn xuất, không một tham số:** khối theo bóng **xa nhất
 * mà sân còn chứa nổi nó**. Bóng ở vạch vôi sân mình (`0` theo chiều tấn
 * công) thì khối lùi hết mức — tâm ở `daiDoc/2`; bóng ở vạch vôi đối phương
 * (`DAI_SAN`) thì khối dâng hết mức — tâm ở `DAI_SAN − daiDoc/2`. Thẳng ở
 * giữa. Không một hệ số tự do nào.
 *
 * ⚠️ **Bóng được kẹp vào sân TRƯỚC khi đọc**, nên cái hộp **luôn** trong sân
 * và `choDungKhoiMet` không cần một phép kẹp từng người — phép kẹp ấy mới là
 * thứ phá lời hứa *"bề đúng bằng `daiDoc`"*. Giá: hàm đơn điệu **tăng chặt**
 * theo `bong.y` **trên sân**, và phẳng ở ngoài sân. Quả bóng ra ngoài sân là
 * quả bóng chết, nên tập ấy không mang một mốc nào của AC-40.3.
 *
 * Ném khi toạ độ bóng không hữu hạn — cùng lý lẽ `kepSauHangThu` đã ghi: một
 * `NaN` đi vào toạ độ mốc là một `NaN` đi vào tệp xuất và vào bộ đo, nơi nó
 * làm mọi phép so **im lặng sai** thay vì đỏ.
 */
export function hinhKhoi(bc: BoiCanhKhoi): HinhKhoi {
  if (!Number.isFinite(bc.bong.x) || !Number.isFinite(bc.bong.y)) {
    throw new Error(
      `hinhKhoi: bóng ở (${bc.bong.x}, ${bc.bong.y}), phải là hai số hữu hạn`,
    )
  }

  const daiDoc = DAI_KHOI_DOC
  /*
    ❗ **Bề ngang rộng ra khi đội này có bóng** (T834, AC-40.5). Đó là nửa thứ
    hai của mệnh đề mà `D165` dùng để bác phương án *"chỉ nhân hai bảng tỉ lệ"*:
    hiệu của một **hằng số** với chính nó là `0`, nên bề ngang **phải** đọc
    quyền sở hữu mới có một hiệu để đo.
  */
  const daiNgang = bc.coBong ? DAI_KHOI_NGANG_TOI_DA : DAI_KHOI_NGANG

  const bx = Math.min(Math.max(bc.bong.x, 0), DAI_SAN)
  const by = Math.min(Math.max(bc.bong.y, 0), RONG_SAN)

  /* Toạ độ dọc của bóng **theo chiều tấn công của chính đội này**. */
  const bDoc = bc.ben === 'nha' ? bx : DAI_SAN - bx
  /*
    ❗❗ **MÉP SAU CỦA KHỐI KHÔNG ĐƯỢC CHẠM VẠCH VÔI, và con số này do PHÉP ĐO
    đòi chứ do một lý lẽ bóng đá.**

    🐞 Bản đầu kẹp `tamDoc >= daiDoc/2`, tức mép sau **đúng trên vạch vôi** mỗi
    khi bóng ở sâu sân nhà. Bốn hậu vệ cộng thủ môn vì thế dồn vào vài mét vuông
    trong khung thành, `tachChen` phải ra tay mỗi mốc, và **nợ cơ học của spec
    007 nổ**: AC-38.1(i) trên 10 mã `1.375 -> 5.434` (×3,95), AC-38.1(ii)
    `196 -> 2.908` (×14,8), tổng mã[0] `1.596 -> 3.098`.

    🧮 **Sàn dẫn xuất:** mép sau phải cách chỗ đứng thủ môn ít nhất đúng cái sàn
    mà `tachChen` thi hành, nên nó không bao giờ phải tách một hậu vệ khỏi thủ
    môn của chính mình.
  */
  const docThapNhat = SAU_KHUNG_THU_MON + SAN_GIAN_NGUOI + daiDoc / 2
  /*
    ❗ **Đội đang DẪN ở 15 phút cuối thì lùi khối** (T834, AC-40.16).

    ⚠️ Phép lùi đi **trước** phép kẹp, không sau: kẹp sau thì cú lùi không bao
    giờ đẩy mép sau qua vạch vôi, còn lùi sau khi kẹp thì nó đẩy được — đúng lỗi
    mà `docThapNhat` được dựng để chặn, và `luiKhoi` của `T833` cũng áp lại phép
    kẹp vì cùng lý do.

    📌 **Hoà thì KHÔNG lùi**: `hieuSoBanThang > 0` chứ `>= 0`. AC nói *"một đội
    đang dẫn"*, và một đội hoà không đang dẫn — nếu đọc `>= 0` thì **cả hai** đội
    lùi ở mọi trận hoà, tức phép đo của AC-40.16 có mẫu mà mệnh đề thì sai.
  */
  const cuoiTran = bc.phut >= bc.tongPhut - SO_PHUT_CUOI
  const luiVeGiuTiSo = cuoiTran && bc.hieuSoBanThang > 0 ? LUI_KHI_DAN : 0
  const tamTheoChieu = Math.min(
    Math.max(bDoc - LUI_TAM_KHOI - luiVeGiuTiSo, docThapNhat),
    DAI_SAN - daiDoc / 2,
  )

  return {
    tamDoc: bc.ben === 'nha' ? tamTheoChieu : DAI_SAN - tamTheoChieu,
    tamNgang: TAM_Y + (by - TAM_Y) * HE_SO_TAM_NGANG,
    daiDoc,
    daiNgang,
  }
}

/*
  ====================================================================
  PHẢN ỨNG MẤT BÓNG — ÉP LẠI HAY LÙI VỀ (T833, AC-40.4).
  ====================================================================

  ❗ **AC-40.4 là số hiệu và nội dung do SPEC 007 cấp** (dòng 971, ngày
  2026-11-22), không phải của spec này — `plan.md` mục 2 ghi đó là một **ngoại
  lệ có lý do** và spec sau không được viện nó làm tiền lệ.

  AC đòi ba thứ, và thứ thứ ba là thứ khó:

    1. một đội vừa **mất bóng** làm **một trong hai** việc;
    2. trong **3–5 giây** kế tiếp;
    3. việc đã chọn **đọc được trong dữ liệu trận**.

  📌 **Và nó đọc được qua CHÍNH cột mục đích, không một cột mới nào** — đúng
  điều kiện ra của `T833`. Khối mỏng của tệp xuất mang 22 mã mục đích ở **mọi**
  mốc từ `T848`, nên hai nhánh phân biệt được bằng những mã ấy:

  | nhánh | dấu trong cột mục đích | dấu ở vị trí |
  |---|---|---|
  | `'ep-lai'` | **≥ 2** ô mang `kem-nguoi` | hai người **giảm** khoảng cách tới người cầm bóng mới |
  | `'lui-ve'` | **0** ô mang `kem-nguoi`, phần lớn mang `lui-ve-giu-khoi` | **tâm dọc** khối lùi về phía khung thành nhà |

  ⚠️ **Hai nhánh phải LOẠI TRỪ nhau trên cột ấy, không chỉ khác nhau về mức
  độ.** `phanMucDich` khi phòng ngự vốn phát **cả hai** — tới 3 `kem-nguoi`
  **và** `lui-ve-giu-khoi` cho ai đứng trên tâm khối — nên nếu `'lui-ve'` chỉ
  *"lùi thêm một chút"* thì không phép đo nào trên cột mục đích phân biệt được
  nó với `'ep-lai'`, và mệnh đề (3) của AC **không** đạt được. Vì thế `'lui-ve'`
  **tắt hẳn** bước kèm người trong cửa sổ.

  🧮 **Giá của việc tắt ấy, nói trước:** `AC-41.14` đòi *"ít nhất một người kèm
  người cầm bóng ở ≥ 90% số mốc"*. Mỗi cửa sổ `'lui-ve'` là một quãng **không
  ai kèm**, nên nó **ăn vào** vế ấy — vế hiện ở `69,92%`. Hai AC này **đối
  nhau theo cấu trúc**, và đó là một mâu thuẫn của **spec**, không của mã:
  AC-40.4 cho phép *"lùi về giữ khối"* còn AC-41.14 đòi kèm **ở mọi lúc**. Phép
  đo sẽ báo cả hai con số; chọn ngưỡng nào nhường là việc của người dùng.
*/

/** Hai việc mà một đội vừa mất bóng được phép làm (**AC-40.4**). */
export type PhanUngMatBong = 'ep-lai' | 'lui-ve'

/** Cả hai nhánh, để phép kiểm chống rỗng quét được mà không viết tay. */
export const CAC_PHAN_UNG_MAT_BONG: readonly PhanUngMatBong[] = [
  'ep-lai',
  'lui-ve',
]

/**
 * Cửa sổ phản ứng dài bao nhiêu **giây**.
 *
 * 🧮 **Trung điểm của dải `3–5` giây mà AC-40.4 nêu** — chỗ xa cả hai biên
 * nhất, cùng lý lẽ đã chọn `35 m` làm đích cho dải `30–40` của AC-40.1. Một
 * cửa sổ `3` giây chạm sàn còn `5` chạm trần, và cả hai đều để phép đo của
 * `T835` không còn lề nào.
 */
export const GIAY_CUA_SO_MAT_BONG = 4

/**
 * Tâm dọc khối lùi bao nhiêu mét trong một cửa sổ `'lui-ve'`.
 *
 * 🧮 **Dẫn xuất: `SAN_GIAN_NGUOI`** — *lùi đúng một sàn giãn người*. Đó là
 * khoảng mà `tachChen` thi hành giữa hai người, tức đơn vị *"một bước lùi"* nhỏ
 * nhất mà mô hình có và vẫn **đo được**: nó lớn hơn `LE_DAI = 0,01 m` của tệp
 * xuất **380 lần**, nên phép đo của `T835` không phải phân biệt một cú lùi với
 * một phép làm tròn.
 *
 * 📌 Và nó cùng bậc với `LUI_KHI_DAN = 3` m mà `T834` dùng cho AC-40.16, nên
 * hai cú lùi của lát này đọc được cạnh nhau mà không ai phải quy đổi.
 */
export const LUI_KHI_PHAN_UNG = SAN_GIAN_NGUOI

/**
 * Chọn một trong hai việc, bằng **đúng một** lần rút từ dòng 2.
 *
 * ⚠️ **Một lần rút MỖI LẦN MẤT BÓNG, không mỗi mốc** — và đó là điều kiện để
 * cửa sổ có nghĩa: một lần rút mỗi mốc sẽ cho đội ấy đổi ý tám lần trong bốn
 * giây, tức không *"làm một trong hai việc"* mà làm cả hai xen kẽ. Nơi gọi giữ
 * kết quả trong `TrangThaiLienTuc` suốt cửa sổ.
 *
 * 📌 **`D164` dự báo đúng con số này:** *"~1 lần rút mỗi lần bóng đổi chủ"*.
 * Một trận có ~297 biên chuỗi, nên cả trận tiêu ~297 lần rút trên dòng 2 —
 * so với trần `RUT_MOI_MOC = 64` **mỗi mốc** thì đỉnh một mốc là **1**.
 *
 * Không ném: một lần rút không hợp lệ là một lần rút không tồn tại, và hàm này
 * chỉ đọc một số trong `[0, 1)`.
 */
export function phanUngMatBong(rng: {
  next(): number
}): PhanUngMatBong {
  return rng.next() < 0.5 ? 'ep-lai' : 'lui-ve'
}

/**
 * Hộp khối đã **lùi** về phía khung thành nhà đúng `lui` mét.
 *
 * ⚠️ **Phép kẹp của `hinhKhoi` được áp LẠI ở đây**, nên bất biến *"cái hộp luôn
 * trong sân"* còn nguyên sau khi lùi — nếu không thì một cú lùi ở sát khung
 * thành sẽ đẩy mép sau qua vạch vôi, đúng cái lỗi mà `docThapNhat` được dựng để
 * chặn. Lùi `0` trả **chính** cái hộp cũ, không một đối tượng mới nào.
 */
export function luiKhoi(
  khoi: HinhKhoi,
  ben: BenSan,
  lui: number,
): HinhKhoi {
  if (lui === 0) return khoi
  const docThapNhat = SAU_KHUNG_THU_MON + SAN_GIAN_NGUOI + khoi.daiDoc / 2
  const theoChieu = ben === 'nha' ? khoi.tamDoc : DAI_SAN - khoi.tamDoc
  const sauKhiLui = Math.min(
    Math.max(theoChieu - lui, docThapNhat),
    DAI_SAN - khoi.daiDoc / 2,
  )
  return {
    ...khoi,
    tamDoc: ben === 'nha' ? sauKhiLui : DAI_SAN - sauKhiLui,
  }
}

/**
 * Chỗ đứng của **cả đội hình** trong một hình khối, mét.
 *
 * Thay `choDungDoiHinhMet` của `viTriMet.ts`. Giữ **đúng** chữ ký cũ cộng một
 * tham số `khoi`, và giữ cả ba lời hứa mà `T814` mua được:
 *
 * 1. nhận **cả danh sách** — giãn cách là tính chất của một **tập hợp**;
 * 2. **tất định** theo thứ tự `doiHinhTrenSan`;
 * 3. **không hai người cùng một điểm** — phép chuẩn hoá là một phép affine có
 *    hệ số dương, nên nó là một **đơn ánh**: hai điểm thô khác nhau ra hai
 *    điểm khác nhau.
 *
 * ❗ **Và nó thêm một lời hứa thứ tư, thứ mà cả task này tồn tại vì nó:** bề
 * của **mười người ngoài thủ môn** đúng bằng `khoi.daiDoc × khoi.daiNgang`,
 * **theo cấu trúc** — không theo một phép đo. Phép chuẩn hoá cuối cùng ánh xạ
 * hộp bao của tập thô lên đúng cái hộp ấy, nên bề không phụ thuộc sơ đồ: một
 * 4-4-2 và một 4-5-1 cho **cùng** một bề khối, dù chúng lấp dải khác nhau.
 *
 * ⚠️ **Thủ môn NẰM NGOÀI khối, và đó là điều `AC-40.1` nói ra bằng chữ**
 * (*"mười cầu thủ ngoài thủ môn"*). Anh ta đứng ở `SAU_KHUNG_THU_MON` trước
 * vạch vôi nhà. Ô **trống** (thẻ đỏ) được nơi gọi gắn nhãn `'GK'` rồi bỏ đi,
 * nên nó cũng tự rơi ra khỏi khối — phép chuẩn hoá vì thế chạy trên **đúng**
 * những người đang trên sân, không cần một mảng `coMat` thứ hai.
 */
export function choDungKhoiMet(
  cacViTriO: readonly PositionId[],
  ben: BenSan,
  khoi: HinhKhoi,
): readonly Diem[] {
  const chieu = ben === 'nha' ? 1 : -1

  /*
    ---- Bước 1: xếp thô, bằng MÉT của chính cái hộp ----

    Dải `d` và cột `c` thành một điểm trong hộp: dải 0 ở đầu sân mình, dải
    `SO_DAI_LUOI − 1` ở đầu sân đối phương. Xếp thô bằng mét (chứ bằng tỉ lệ
    rồi mới nhân) là thứ cho lệch giãn-trong-vùng **cùng đơn vị** với hộp, nên
    sau khi chuẩn hoá nó còn lại một quãng đọc được chứ không một tỉ lệ.
  */
  const nhom = new Map<string, number[]>()
  const laThuMonCuaO: boolean[] = []
  for (let i = 0; i < cacViTriO.length; i += 1) {
    const v = vungCuaViTri(cacViTriO[i]!)
    laThuMonCuaO.push(v.dai === 0)
    if (v.dai === 0) continue
    const ds = nhom.get(v.id) ?? []
    ds.push(i)
    nhom.set(v.id, ds)
  }

  const tho: Diem[] = cacViTriO.map((viTriO) => {
    const v = vungCuaViTri(viTriO)
    const phanDai = v.dai / (SO_DAI_LUOI - 1)
    const phanCot = CAC_COT.indexOf(v.cot) / (SO_COT_LUOI - 1)
    return {
      x: chieu * (phanDai - 0.5) * khoi.daiDoc,
      y: (phanCot - 0.5) * khoi.daiNgang,
    }
  })

  /*
    ---- Bước 2: giãn hai người cùng một vùng, bằng mét ----

    Y nguyên phép của `T814`: người thứ `k` trong một nhóm `n` người cùng vùng
    lệch `(k − (n−1)/2) × GIAN_TRONG_VUNG` theo trục ngang. Nhóm một người lệch
    **0**.

    ⚠️ **Phép chuẩn hoá ở bước 3 SẼ CO lệch này lại**, và đó là chủ ý: nó phải
    co, nếu không thì bề khối thành `daiNgang + GIAN_TRONG_VUNG` và **AC-40.2**
    mất `10 m` của một dải rộng có `10 m`. Quãng còn lại là
    `GIAN_TRONG_VUNG × daiNgang / (daiNgang + GIAN_TRONG_VUNG)` khi hai cột
    biên đều có nhóm đông — một phép kiểm ghim rằng nó vẫn **trên** ngưỡng hai
    đĩa vẽ rời nhau của `T814`.
  */
  for (const ds of nhom.values()) {
    for (let k = 0; k < ds.length; k += 1) {
      const i = ds[k]!
      tho[i] = {
        x: tho[i]!.x,
        y: tho[i]!.y + (k - (ds.length - 1) / 2) * GIAN_TRONG_VUNG,
      }
    }
  }

  /*
    ---- Bước 3: chuẩn hoá hộp bao của MƯỜI NGƯỜI lên đúng cái hộp ----

    Một trục mà cả mười người cùng một toạ độ (sơ đồ chỉ lấp **một** dải) cho
    hộp bao bề `0`; lúc ấy đặt cả mười vào tâm trục ấy thay vì chia cho `0`.
    Trục kia vẫn chuẩn hoá bình thường, nên hai người cùng vùng **vẫn** rời
    nhau.
  */
  const trongKhoi: number[] = []
  for (let i = 0; i < cacViTriO.length; i += 1) {
    if (!laThuMonCuaO[i]) trongKhoi.push(i)
  }

  const ra: Diem[] = cacViTriO.map(() => ({ x: 0, y: 0 }))

  if (trongKhoi.length > 0) {
    let xTu = Infinity
    let xDen = -Infinity
    let yTu = Infinity
    let yDen = -Infinity
    for (const i of trongKhoi) {
      const d = tho[i]!
      if (d.x < xTu) xTu = d.x
      if (d.x > xDen) xDen = d.x
      if (d.y < yTu) yTu = d.y
      if (d.y > yDen) yDen = d.y
    }
    const beX = xDen - xTu
    const beY = yDen - yTu
    for (const i of trongKhoi) {
      const d = tho[i]!
      ra[i] = {
        x:
          beX === 0
            ? khoi.tamDoc
            : khoi.tamDoc +
              ((d.x - xTu) / beX - 0.5) * khoi.daiDoc,
        y:
          beY === 0
            ? khoi.tamNgang
            : khoi.tamNgang +
              ((d.y - yTu) / beY - 0.5) * khoi.daiNgang,
      }
    }
  }

  /* ---- Bước 4: thủ môn, ngoài khối ---- */
  for (let i = 0; i < cacViTriO.length; i += 1) {
    if (!laThuMonCuaO[i]) continue
    ra[i] = {
      x: ben === 'nha' ? SAU_KHUNG_THU_MON : DAI_SAN - SAU_KHUNG_THU_MON,
      y: TAM_Y,
    }
  }

  return ra
}
