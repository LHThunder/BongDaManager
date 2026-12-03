import type { LoaiHanhDong } from '../chuoiBong'
import { TAM_X, TAM_Y, type BenSan } from '../hinhHocSan'
import { type RngCoTrangThai, taoRngTuHatGiong } from '../rng'
import {
  dieuKienTuMaTran,
  gioCoAnVaoDuongBong,
  type DieuKienTran,
} from './dieuKien'
import {
  bongTaiThoiDiem,
  dinhQuyDao,
  gocPhatTatCanh,
  phatBong,
  quangLechGio,
  thoiGianBay,
  tocDoDuongBong,
  type TrangThaiBayBong,
} from './vatLyBong'
import {
  buocCoHoc,
  hangThuCuoiNgoaiThuMon,
  kepDichThuMon,
  kepTrongSan,
  tachChen,
  tranhNguoi,
  khongDayThuMonXaThem,
  TAM_CHAM_BONG,
  TOC_DO_TOI_DA_THAP,
  TRAN_TOC_DO_TUYET_DOI,
  viTriTrongTai,
  type Diem,
  type TrangThaiCoHoc,
} from './coHoc'
import { tamVungMet } from './viTriMet'
import {
  choDungKhoiMet,
  GIAY_CUA_SO_MAT_BONG,
  hinhKhoi,
  luiKhoi,
  LUI_KHI_PHAN_UNG,
  phanUngMatBong,
  type BoiCanhKhoi,
  type HinhKhoi,
  type PhanUngMatBong,
} from './khoiDoiHinh'
import type { PositionId } from '../../domain/types'
import {
  buocTiep,
  type CauHinhTran,
  CHE_DO_MAC_DINH,
  type CheDoMoPhong,
  doiHinhTrenSan,
  type KetCucPhaV6,
  taoTran,
  tongPhutTran,
  type TrangThaiTran,
} from '../tran'
import {
  type BoCucPha,
  boCucPha,
  BUOC_MOI_CHUOI,
  BUOC_MOI_HANH_DONG,
  dienChuoiRaMoc,
  type MocDaDien,
} from './dienPha'
import { hatGiongDong, hatGiongMoc, RUT_MOI_MOC } from './hatGiong'
import {
  type BoiCanhDoi,
  type BoiCanhNguoi,
  dichTheoMucDich,
  maMucDich,
  type MucDich,
  phanMucDich,
  SO_O_DOI_HINH,
  tamDoiHinh,
} from './mucDich'
import { cacPhaDay } from './mocChuoi'
import {
  CHI_SO_BONG,
  CHI_SO_TRO_LY_1,
  CHI_SO_TRO_LY_2,
  CHI_SO_TRONG_TAI,
  BUOC_MOI_PHUT,
  SO_THUC_THE,
} from './moc'
import {
  KHONG_AI_GIU,
  type LoMoc,
  taoLoMoc,
  type ThucTheTaiMoc,
} from './loMoc'

/*
  Vòng ngoài của engine liên tục: MỘT PHÚT một bước (T704, D119 + D136).

  CÁCH NÓ CHẠY, và vì sao không có một dòng luật nào ở đây:

  `taoTranLienTuc` gọi `taoTran` của v6 rồi đặt `hatGiong` về **dòng rút 1**
  (`hatGiongDong(ma, 1)`). `buocPhutLienTuc` gọi thẳng `buocTiep`, kèm một
  **callback quan sát** nhận `KetCucPhaV6` của từng pha bóng.

  Nhờ vậy hai chế độ chạy **cùng một code luật** trên **hai dòng rút khác
  nhau**: mọi luật — huỷ trận (AC-14.5), dòng riêng cho huỷ trận (AC-14.6),
  hết hiệp, kiệt sức, thẻ, thống kê — là đúng code của v6, không phải một bản
  gần giống rồi sẽ trôi. Và vì hai dòng rút khác nhau, một trận cụ thể ra tỉ số
  khác — đúng như **AC-45.3** phát biểu.

  Vì sao đặt hạt giống được: `maTran` chỉ dùng để rút ở **đúng một chỗ** trong
  `tran.ts` (`taoTran`), còn `buocTiep` lấy hạt giống **thuần từ `tt.hatGiong`**.
  Nên bù giờ và dòng mở đầu giống chế độ phút (cùng độ dài trận), còn từ pha
  bóng đầu tiên thì hai chế độ rẽ nhau.

  ⚠️ CHUYỂN ĐỘNG CHƯA CÓ Ở ĐÂY. Vị trí thực thể đến từ Phase 54 (cơ học) và
  T706 (bốn pha con lấp 20 giây). T704 dựng **lưới mốc, lô, đồng hồ và dòng
  rút**; mốc phát ra hôm nay mang toạ độ 0 và chỉ `coMat` là thật. Trường
  `rutMoiMoc` dưới đây là **dụng cụ đo** cho dải rút, và **từ T821 nó đo THẬT**:
  mỗi mốc có một `taoRngMoc` riêng, và `soLanRut()` của nguồn ấy là con số được
  ghi vào mảng.
  🐞 **Trước T821 câu này nói sai.** Nó khai rằng *"ngưỡng 64 có người canh"*,
  trong khi con số ghi vào mảng là một **hằng viết tay** — nên cổng dải là mã
  chết và ngưỡng 64 **không có ai canh**. Xem khối chú thích của `taoRngMoc` và
  quyết định **D164**.
*/

/** Engine liên tục mang số phiên bản RIÊNG, không đụng `PHIEN_BAN_ENGINE`. */
export const PHIEN_BAN_ENGINE_LIEN_TUC = 101

/**
 * Chế độ mô phỏng đã sinh ra một trạng thái trận.
 *
 * **Dẫn xuất, không cất.** `TrangThaiTran` đóng băng ở đúng 16 trường (D119),
 * nên chế độ không vào được trạng thái; và cất nó ở store sẽ là nguồn sự thật
 * thứ hai. `phienBanEngine` đã có sẵn trong trạng thái, đã đi vào bản ghi, và
 * **đã là** thứ `lyDoKhongDauLai` so — nên nó là chỗ hợp lẽ nhất để hỏi.
 *
 * Hệ quả cố ý: bản ghi nói ĐÚNG engine nào đã chạy, chứ không nói người dùng
 * đã bấm gì. Hôm nay `batDauTranNgay` còn gọi `taoTran` cho cả hai chế độ, nên
 * một trận người dùng chọn "liên tục" vẫn lưu ra `co-dien` — và đó là sự thật,
 * vì engine liên tục chưa được nối vào giao diện (T733). Nếu thay vào đó ta ghi
 * thẳng lựa chọn của người dùng thì bản ghi sẽ nói "liên tục" trong khi mang số
 * 6, và nó **không đấu lại được** — một bản ghi nói dối về chính nó.
 */
export function cheDoCuaTrangThai(tt: TrangThaiTran): CheDoMoPhong {
  return tt.phienBanEngine === PHIEN_BAN_ENGINE_LIEN_TUC
    ? 'lien-tuc'
    : CHE_DO_MAC_DINH
}

/** Trạng thái trận ở chế độ liên tục: **bọc** trạng thái v6, thêm đồng hồ mốc. */
export interface TrangThaiLienTuc {
  /** Trạng thái v6, nhưng chạy trên dòng rút 1. */
  readonly tran: TrangThaiTran
  readonly maTran: string
  /** Số nửa giây đã trôi từ tiếng còi khai cuộc. */
  readonly chiSoMoc: number
  /**
   * Trạng thái cơ học của **26 thực thể**, mang qua từng phút (T725).
   *
   * Phải sống ở đây chứ không dựng lại mỗi phút: một người đang chạy 7 m/s ở
   * giây cuối của phút 10 vẫn đang chạy 7 m/s ở giây đầu của phút 11. Dựng lại
   * từ 0 mỗi phút là cho cả sân **đứng khựng rồi lao đi** 90 lần một trận, và
   * phép kẹp gia tốc của AC-38.2 sẽ vỡ ở đúng ranh giới phút.
   *
   * KHÔNG vào bản ghi trận: AC-45.4 nói rõ vị trí **không được lưu**, nó sinh
   * lại từ mã trận. Đây là trạng thái lúc chạy, không phải dữ liệu.
   */
  readonly coHoc: readonly TrangThaiCoHoc[]
  /**
   * Thời tiết và gió của trận — dẫn xuất từ mã trận, **không** vào bản ghi.
   *
   * Mang theo thay vì băm lại ở mỗi mốc: một trận có ~5.400 mốc, và hàm băm là
   * thuần nên băm lại luôn ra đúng con số ấy — mang theo chỉ để khỏi băm 5.400
   * lần. `DB_VERSION` giữ 3, đúng AC-45.4.
   */
  readonly dieuKien: DieuKienTran
  /**
   * `chiSoMoc` của mốc ĐÃ GHI gần nhất, hoặc `null` ở mốc đầu trận.
   *
   * 🐞 **Phải sống qua ranh giới PHÚT, và đây là lý do.** Một bước cơ học dài
   * bằng khoảng cách tới mốc đã ghi trước nó. Ở phần thường khoảng ấy là 1
   * giây, trong cửa sổ dày của T731 là 0,5. Nếu phút trước **kết thúc bằng một
   * cửa sổ dày** thì mốc đầu của phút sau cách nó đúng **0,5 giây** — mà một
   * biến cục bộ trong `buocPhutLienTuc` lại khởi về `null` và đoán 1 giây. Phép
   * đo bắt được ngay: gia tốc đọc ra **10,40 m/s²**, đúng gấp đôi
   * `GIA_TOC_TOI_DA`, ở riêng những cặp mốc bắc qua ranh giới phút.
   */
  readonly mocDaGhiTruoc: number | null
  /**
   * Trạng thái **riêng của từng người** — 22 ô, mang qua biên phút đúng như
   * `coHoc`.
   *
   * ⚠️ **Nó KHÔNG nằm trong `TrangThaiTran`, và chỗ ấy là cả lời hứa 🔒.**
   * `spec.md` mục 1 chốt *"vị trí không quyết định kết cục"*, và **D163** phát
   * biểu bất biến giữ lời hứa ấy: spec 009 **không đổi một trường nào** của
   * `TrangThaiTran`. Mục đích, thể lực cơ học và quãng đường vì thế sống ở
   * **đây** — trong trạng thái của chế độ liên tục — chứ không ở trạng thái
   * trận mà v6 đọc.
   */
  readonly nguoi: readonly TrangThaiNguoiLienTuc[]
  /**
   * Cửa sổ **phản ứng mất bóng** đang mở, hoặc `null` (**T833**, AC-40.4).
   *
   * 🐞 **Phải sống qua ranh giới PHÚT, cùng lý do `mocDaGhiTruoc` phải sống.**
   * Một phút có **ba** pha, nên hai trong ba biên chuỗi nằm trong cùng một
   * phút — còn biên **thứ ba** bắc qua ranh giới phút. Một biến cục bộ trong
   * `buocPhutLienTuc` sẽ khởi về `null` ở đó, tức **một phần ba** số lần mất
   * bóng không có phản ứng nào, và AC-40.4 *"KHI một đội vừa mất bóng"* mất một
   * phần ba mẫu của nó mà không phép kiểm nào thấy.
   *
   * 📌 **Nó KHÔNG vào bản ghi trận**, đúng như `coHoc` và `nguoi`: AC-45.4 chốt
   * rằng vị trí sinh lại từ mã trận, và cửa sổ này là một hệ quả của mã trận
   * qua dòng rút 2 — nên nó sinh lại được, không cần lưu.
   */
  readonly matBong: CuaSoMatBong | null
}

/** Một cửa sổ phản ứng mất bóng đang mở (**T833**). */
export interface CuaSoMatBong {
  /** Chỉ số mốc mà quả bóng đổi chủ. */
  readonly mocMatBong: number
  /** Bên **vừa mất** bóng — bên phải phản ứng. */
  readonly ben: BenSan
  /** Việc đã chọn, rút **một lần** ở lúc mất bóng. */
  readonly phanUng: PhanUngMatBong
}

/** Thứ mà một ô người mang theo giữa các mốc và giữa các phút. */
export interface TrangThaiNguoiLienTuc {
  /** Vai đang nhận — chọn lại mỗi lần **bóng đổi chủ** (**D161**). */
  readonly mucDich: MucDich
  /** `chiSoMoc` của lần chọn vai gần nhất; `CHUA_CHON_MUC_DICH` khi chưa chọn. */
  readonly mocChonMucDich: number
  /** Ô người đang kèm, hoặc `KHONG_AI_GIU`. Giữ qua các mốc cho AC-41.15. */
  readonly oDangKem: number
  /** Thể lực **cơ học**, 0..100 — **D149**: KHÔNG phải `theLuc` của v6. */
  readonly theLucCoHoc: number
  /** Quãng đường tích luỹ, mét — nguồn của AC-40.10 và AC-40.11. */
  readonly quangDuong: number
  /** Đã dính chấn thương trong trận này chưa (AC-40.14). */
  readonly chanThuong: boolean
}

/*
  ⚠️ **`-1`, KHÔNG phải `0`, và chênh lệch ấy đổi hành vi ở MỐC ĐẦU TRẬN.**

  Cổng chọn lại là `chiSoMoc − mocChonMucDich >= MOC_MOI_LAN_CHON`. Mốc đầu
  trận có `chiSoMoc = 0`; với giá trị khởi tạo `0` thì hiệu bằng **0** và cổng
  **chặn chính lần chọn đầu tiên** — cả 22 người đi hết pha bóng đầu với mã 0
  mà không ai quyết định gì, và **không gì đỏ**. Với `-1` thì hiệu bằng 1 và
  lần chọn đầu đi qua.
*/
const CHUA_CHON_MUC_DICH = -1

/** Thể lực cơ học lúc khai cuộc. Lát 3 (`T837`) mới làm nó giảm. */
const THE_LUC_CO_HOC_DAU = 100


/**
 * Có được chọn lại vai ở mốc này không — **hai** điều kiện, không một.
 *
 * 1. **Bóng đã đổi chủ** (`doiChuSoHuu`). Đây là nhịp mà **D161** chốt: một
 *    pha bóng của v6 có **một** người sở hữu, nên vai chỉ cần chia lại ở biên
 *    pha — **297 lần** một trận, không 6.440.
 * 2. Và đã qua ít nhất `MOC_MOI_LAN_CHON` mốc kể từ lần chọn trước — trần của
 *    **AC-41.19**.
 *
 * ❗ **Thứ tự hai điều kiện ấy không quan trọng, nhưng việc có CẢ HAI thì rất.**
 * Một bản thiết kế trước chỉ thực hiện điều kiện (2), tức chia lại vai ở **mọi
 * mốc được ghi**, và hai thứ vỡ theo:
 *
 *   - **Nợ cơ học bùng lên tới ×182.** Đổi vai dời đích **hàng chục mét**, và
 *     `doCoHoc` đo gia tốc với đổi hướng **trên dịch chuyển** — nên nó đếm đúng
 *     những cú nhảy ấy là vi phạm. Ba vế tăng nặng nhất đều là vế gia tốc hoặc
 *     đổi hướng, đúng dấu hiệu.
 *   - **AC-41.15 không tồn tại được.** AC ấy đòi khoảng cách tới người cầm bóng
 *     **giảm đơn điệu**, tức một tính chất của **chuỗi** mốc. Chia lại vai mỗi
 *     mốc thì `oDangKem` bị ghi lại mỗi mốc: đo được **10,30%** số lần kèm đổi
 *     hẳn mục tiêu giữa hai mốc liền nhau, và bỏ **hẳn** phép mang trạng thái
 *     qua biên phút cho **đúng từng con số** — tức cơ chế bền bỉ không có một
 *     chút hiệu lực nào.
 *
 * Nên D161 **không phải** một phép tối ưu để tiết kiệm 29,6 ms: nó là **điều
 * kiện để AC-41.15 tồn tại**, và là lưới giữ món nợ cơ học của spec 007.
 */
export function nenChonLaiMucDich(
  chiSoMoc: number,
  mocChonTruoc: number,
  doiChuSoHuu: boolean,
): boolean {
  if (!doiChuSoHuu) return false
  return chiSoMoc - mocChonTruoc >= MOC_MOI_LAN_CHON
}

/**
 * 22 ô người lúc khai cuộc: **chưa ai quyết định gì**.
 *
 * `giu-vi-tri` là mã **0**, và `mucDich.ts` ghim rằng mã 0 nghĩa đúng *"chưa ai
 * quyết định gì"* (**D175**) — nên giá trị khởi tạo ở đây không phải một lựa
 * chọn chiến thuật, nó là phần tử duy nhất của tập đóng còn đúng khi chưa có
 * một pha bóng nào để đọc.
 */
function nguoiXuatPhat(): readonly TrangThaiNguoiLienTuc[] {
  return Array.from({ length: SO_NGUOI_TREN_SAN }, () => ({
    mucDich: 'giu-vi-tri' as MucDich,
    mocChonMucDich: CHUA_CHON_MUC_DICH,
    oDangKem: KHONG_AI_GIU,
    theLucCoHoc: THE_LUC_CO_HOC_DAU,
    quangDuong: 0,
    chanThuong: false,
  }))
}

/** Một phút đã mô phỏng: trạng thái sau, lô mốc, và số lần rút mỗi mốc. */
export interface MotPhutLienTuc {
  readonly tt: TrangThaiLienTuc
  readonly lo: LoMoc
  /** Số lần rút dòng CƠ HỌC mà mỗi mốc trong lô đã tiêu. */
  readonly rutMoiMoc: readonly number[]
  /** Kết cục ba pha bóng của phút này, theo đúng thứ tự. */
  readonly cacPha: readonly KetCucPhaV6[]
}

export function taoTranLienTuc(cauHinh: CauHinhTran): TrangThaiLienTuc {
  const tran = taoTran(cauHinh)
  return {
    /*
      ⚠️ `phienBanEngine` phải đổi theo, không chỉ `hatGiong`.

      Bản đầu của T704 chỉ đè hạt giống, nên trạng thái liên tục mang số **6**
      của v6. Mà `phienBanEngineHienTaiCua('lien-tuc')` trả **101** và
      `lyDoKhongDauLai` so bằng `!==` — nên MỌI trận liên tục vừa lưu xong là
      mất ngay nút đấu lại, đúng thứ mà hai số phiên bản riêng sinh ra để
      tránh. Phép kiểm ở `matchRepo.test.ts` đã ĐỎ trước khi dòng này tồn tại.

      Và nó là chỗ DUY NHẤT nói "trạng thái này do engine nào sinh ra":
      `TrangThaiTran` đóng băng ở đúng 16 trường (D119) nên không nhận thêm
      một trường chế độ, còn nhớ chế độ ở store là dựng nguồn sự thật thứ
      hai — rồi hai nguồn ấy lệch nhau mà không ai biết.
    */
    tran: {
      ...tran,
      hatGiong: hatGiongDong(cauHinh.maTran, 1),
      phienBanEngine: PHIEN_BAN_ENGINE_LIEN_TUC,
    },
    maTran: cauHinh.maTran,
    chiSoMoc: 0,
    coHoc: coHocXuatPhat(tran),
    dieuKien: dieuKienTuMaTran(tran.maTran),
    mocDaGhiTruoc: null,
    nguoi: nguoiXuatPhat(),
    matBong: null,
  }
}


/*
  ====================================================================
  NỐI CƠ HỌC VÀO VÒNG PHÚT (T725).
  ====================================================================

  Trước lát này, `dienChuoiRaMoc` ghi vào lô bằng `thucTheRong` — 26 ô mang
  `x = y = 0` ở **mọi** mốc. Cả lớp cơ học của Phase 54 (`coHoc.ts`) không có
  một người gọi nào: `grep -rn "buocCoHoc" src/` ngoài chính file nó và test
  của nó ra **rỗng**. Ba thứ đứng trên chỗ nối này — điều kiện ra của **T716**,
  vòng rAF của **T733**, và phép đo của **T742**.

  ⚠️ **Mô hình đích ở đây là TỐI THIỂU có chủ ý** — xem khối chú thích đầu
  `viTriMet.ts`. Hình khối đội hình là **US-40 của spec 009**.
*/

/**
 * Số ô NGƯỜI trong lô: 22, tức 11 mỗi bên.
 *
 * Dẫn xuất từ chỉ số ô trọng tài chứ không gõ tay 22: bố cục 26 ô là quy ước
 * của `moc.ts`, và viết lại một con số của nó ở đây là dựng nguồn sự thật thứ
 * hai — đúng thứ sẽ lệch ở lần sửa bố cục sau.
 */
const SO_NGUOI_TREN_SAN = CHI_SO_TRONG_TAI

/**
 * Quả bóng **được dẫn** nằm trước chân người dẫn bao nhiêu mét (T858, AC-41.9).
 *
 * 🧮 **`TAM_CHAM_BONG / 2`, và cả hai nửa của phép chia đều có lý do:**
 *
 * - **Không lớn hơn `TAM_CHAM_BONG`**, vì `nguoiChamBong` gọi một người là
 *   *"đang chạm bóng"* khi `cach <= TAM_CHAM_BONG`. Đặt lệch **đúng bằng** trần
 *   ấy là treo `nguoi_giu` của mọi mốc dẫn lên một phép so float ở đúng mép —
 *   và `nguoi_giu` là thứ `doCoHoc` dùng để **lọc mẫu** của AC-38.6. Một con số
 *   nằm ở mép thì một ngày `kepTrongSan` làm tròn khác đi là cả một vế đổi mẫu.
 * - **Không bằng 0**, vì bóng nằm **trùng khít** chân người là một lời khai sai
 *   về hình: trên sa bàn hai đĩa chồng nhau, và `AC-49.6` của spec 011 đếm đúng
 *   những cặp không phân biệt được. Bóng phải ở **trước** chân anh ta.
 *
 * 📌 Và `0,5` m thoả AC-41.9 (*"dưới 2 m"*) **theo cấu trúc**, với lề **gấp
 * bốn** — nên vế ấy không bao giờ là một phép đo chông chênh.
 */
const LECH_BONG_DAN = TAM_CHAM_BONG / 2

/**
 * Trần tốc độ của người **đang dẫn bóng**, m/s — người dùng chốt 2026-12-01.
 *
 * ❗❗ **`TOC_DO_TOI_DA_THAP = 6,4`, và nó là một hằng ĐÃ CÓ chứ không một con số
 * tôi chọn.** Mệnh đề: *không ai dẫn bóng nhanh hơn cầu thủ chậm nhất chạy
 * được*. Đó là một câu về bóng đá — dẫn bóng chậm hơn chạy không bóng — và nó
 * dùng lại đúng cái trần mà `coHoc.ts` đã đặt cho chỉ số tốc độ thấp nhất.
 *
 * ⚠️⚠️ **VÀ NÓ KHÔNG ĐƯỢC LÀ 6 m/s, dù 6 trông "tròn" hơn.** Chú thích của
 * `TOC_DO_TOI_DA_THAP` ra luật ấy: con số `6,4` được chọn **trên** ngưỡng `6`
 * m/s mà **AC-38.8** canh, *"thì mọi cầu thủ mới có mặt trong tập mà AC đó
 * đo"*. Hạ trần dẫn xuống `6` sẽ **rút người dẫn khỏi mẫu** của AC-38.8 — tức
 * làm một AC xanh bằng cách xoá mẫu của nó, đúng cái quy ước `⚠️ CHỐNG RỖNG`
 * của repo tồn tại để chặn. `6,4 > 6` giữ anh ta **trong** mẫu.
 *
 * 🧮 **Vì sao nó cần có, và đo được:** `viTriVe.test.ts` canh AC-38.8 ở lớp vẽ
 * với trần `TOC_QUAY_NHANH · dt + GOC_LECH_TACH_CHEN` = `45°`. Nhắm thẳng
 * `doanBong.den` cho **61,08°**; cho đích đi qua `tranhNguoi` hạ nó về
 * **48,93°** — hai phần ba đường — và còn **3,93°**. Lề `GOC_LECH_TACH_CHEN`
 * thì **không nới được**: một phép kiểm cùng file đòi nó `<= TOC_QUAY_NHANH`,
 * với lý lẽ *"lề mà nuốt cả trần thì phép kiểm thôi canh trần"*.
 *
 * 📌 Nên phần còn lại phải lấy từ **vật lý**, không từ một ngưỡng: ít đà thì
 * `buocCoHoc` quay nhẹ hơn, và `tachChen` cũng đẩy người bên cạnh nhẹ hơn.
 */
const TRAN_TOC_DO_DAN = TOC_DO_TOI_DA_THAP

/** Bước tích phân, nửa giây — đúng lưới mốc của D119. */
const DT_MOC = 0.5

/**
 * Tâm dọc của khối được phép dời nhiều nhất bao nhiêu mét mỗi **biên chuỗi**.
 *
 * ❗ **Hằng này tồn tại vì AC-38.10(c) của spec 007 vỡ, không vì một lý lẽ bóng
 * đá** — xem khối chú thích ở `chiaVaiChoHaiDoi`, nơi nó được dùng, cùng phép đo
 * bác cả hai đường mà **R85** đề ra.
 *
 * 🧮 **Dẫn xuất: `TRAN_TOC_DO_TUYET_DOI × BUOC_MOI_HANH_DONG × DT_MOC`** — đúng
 * quãng mà **người nhanh nhất** đi được trong **một** đoạn hành động. Khối vì
 * thế không bao giờ dời nhanh hơn người trong nó, và đó là mệnh đề duy nhất làm
 * một *"khối đội hình"* có nghĩa: một khối mà người của nó không theo nổi thì
 * không phải một khối.
 *
 * 📌 **Nó ở đây chứ ở `khoiDoiHinh.ts` vì nó là tính chất của NHỊP vòng lặp,
 * không của hình học khối** — `DT_MOC` và `BUOC_MOI_HANH_DONG` đều là nhịp, và
 * xuất `DT_MOC` ra ngoài chỉ để dẫn một hằng sẽ dựng một vòng phụ thuộc
 * (`tranLienTuc` → `khoiDoiHinh` → `tranLienTuc`).
 */
/**
 * Cửa sổ phản ứng mất bóng dài bao nhiêu **chỉ số mốc** (**T833**, AC-40.4).
 *
 * 🧮 Dẫn xuất từ `GIAY_CUA_SO_MAT_BONG` — trung điểm của dải `3–5` giây mà AC
 * nêu — chia cho nhịp mốc. Nó ở đây chứ ở `khoiDoiHinh.ts` vì phép quy từ
 * **giây** sang **chỉ số mốc** là một tính chất của nhịp, cùng lý lẽ đã đặt
 * `BUOC_DOC_MOI_PHA` ở đây.
 */
const SO_MOC_CUA_SO_MAT_BONG = GIAY_CUA_SO_MAT_BONG / DT_MOC

const BUOC_DOC_MOI_PHA =
  (TRAN_TOC_DO_TUYET_DOI * BUOC_MOI_HANH_DONG * DT_MOC) / 2

/*
  🧮 **Dẫn xuất từ `DT_MOC`, không gõ tay số 1.** AC-41.19 viết *"nhiều nhất
  một lần mỗi 0,5 giây trận"*, và một mốc dài `DT_MOC` giây — nên con số phải
  đổi theo lưới mốc chứ không đứng một mình. Hôm nay nó bằng **1**.
*/
const MOC_MOI_LAN_CHON = Math.round(0.5 / DT_MOC)

/*
  ====================================================================
  QUẢ BÓNG ĐI THEO VẬT LÝ CỦA NÓ, KHÔNG ĐI NHƯ MỘT NGƯỜI (T726).
  ====================================================================

  Trước lát này ô bóng bước qua chính `buocCoHoc` với một trần tạm 25 m/s, mà
  `buocCoHoc` kẹp lại `TRAN_TOC_DO_TUYET_DOI` = 9 m/s — tức **một đường chuyền
  dài bay chậm hơn người chạy**, cột `z`/`vz` của cả 26 ô là **0 ở mọi mốc**, và
  nợ của T706 ("không đường chuyền nào dưới sàn 12 m/s của AC-38.6") treo nguyên.

  ⚠️ **MỘT ĐOẠN GIAO BÓNG LÀ MỘT LẦN RỜI CHÂN, VÀ NÓ TỚI ĐÍCH ĐÚNG GIÂY `d/v`.**
  Trong một đoạn, quả bóng đi **tốc độ không đổi** — không có ma sát mặt sân —
  vì AC-38.6 nói thời gian bay **phải khớp** khoảng cách chia tốc độ, và đó là
  một mệnh đề **tuyệt đối**. Một quả bóng vừa bị ma sát hãm vừa phải tới đúng
  giây `d/v` là hai điều không cùng đúng được.

  ⚠️ **Hệ quả phải nói thẳng: `MA_SAT_LAN_SET` của AC-38.7 CHƯA có người gọi
  trong vòng phút.** Mô hình pha bóng của `dienPha.ts` không có trạng thái "bóng
  lăn tự do": mỗi hành động **giao** bóng tới một vùng, và `vungKetThuc` là chỗ
  pha bóng kết thúc **theo định nghĩa**. Ma sát chỉ có việc khi có một quả bóng
  **không ai điều khiển** — thứ spec 008 mang vào cùng luật IFAB (ném biên, phát
  bóng, bóng bật ra). Hôm nay nó được canh ở mức **hàm thuần**, 5 phép kiểm
  trong `vatLyBong.test.ts`, và **T742** đo lại trên tệp xuất.

  Gió thì **có** người gọi: quả tạt dài hơn 25 m và bổng hơn 1,5 m đi lệch
  `HE_SO_GIO × tocDoGio × thờiGianBay`.
*/

/** Một đoạn giao bóng: một lần rời chân, và đích của nó. */
interface DoanGiaoBong {
  /**
   * Định danh đoạn — đổi mã nghĩa là một lần **rời chân** mới.
   *
   * Mang theo **chỉ số pha**, không chỉ tên đoạn. 🐞 Bản đầu đặt lại
   * `doanBong = null` ở đầu mỗi pha để hai pha liền nhau không dùng chung mã
   * `'len'`; một phép đột biến xoá dòng ấy mà **29/29 phép kiểm vẫn xanh**, vì
   * mọi pha đều kết ở đoạn `'ket'` nên mã **tình cờ** luôn khác. Một dòng chỉ
   * đúng nhờ may là một dòng không ai canh: mã có chỉ số pha thì nó đúng **theo
   * cấu trúc**, và dòng đặt lại biến mất.
   */
  readonly ma: string
  readonly den: Diem
  readonly phat: TrangThaiBayBong
  /** Bước (nửa giây) trong pha mà đoạn này bắt đầu. */
  readonly buocBatDau: number
  readonly quang: number
  readonly giayBay: number
  /** Quãng gió thổi lệch trong cả đoạn, mét — 0 nếu hai cửa gió không mở. */
  readonly lechGioCuoi: number
}

/**
 * Dãy điểm quả bóng đi qua trong một pha: mỗi hành động một điểm, rồi điểm kết.
 *
 * `cacHanhDong[i]` là một hành động **xảy ra tại** `vung[i]`, nên đoạn thứ `i`
 * mang bóng từ điểm `i` sang điểm `i + 1`, và đoạn cuối mang nó tới
 * `vungKetThuc`. Pha không có hành động nào thì chỉ còn đúng điểm kết.
 */
function cacDiemCuaPha(pha: KetCucPhaV6): readonly Diem[] {
  return [
    ...pha.kq.cacHanhDong.map((h) => tamVungMet(h.vung, pha.doi)),
    tamVungMet(pha.kq.vungKetThuc, pha.doi),
  ]
}

/** Mô tả đoạn đang diễn ở bước `b`, hoặc `null` khi bóng đã nằm yên. */
function moTaDoanTaiBuoc(
  pha: KetCucPhaV6,
  boCuc: BoCucPha,
  b: number,
  chiSoPha: number,
): { ma: string; den: Diem; loai: LoaiHanhDong; buocBatDau: number } | null {
  const cac = pha.kq.cacHanhDong
  const diem = cacDiemCuaPha(pha)

  if (b < boCuc.lenBong) {
    return {
      ma: `${chiSoPha}:len`,
      den: diem[0]!,
      loai: 'chuyen',
      buocBatDau: 0,
    }
  }
  if (b < boCuc.lenBong + boCuc.chuoi && cac.length > 0) {
    const i = Math.min(
      cac.length - 1,
      Math.floor((b - boCuc.lenBong) / BUOC_MOI_HANH_DONG),
    )
    return {
      ma: `${chiSoPha}:c${i}`,
      den: diem[i + 1]!,
      loai: cac[i]!.loai,
      buocBatDau: boCuc.lenBong + i * BUOC_MOI_HANH_DONG,
    }
  }
  if (b < boCuc.lenBong + boCuc.chuoi + boCuc.ketCuc) {
    /*
      Kết cục là **lần giao cuối**: nó mang bóng tới `vungKetThuc`. Nếu đoạn
      chuỗi đã đưa bóng tới đó rồi thì quãng bằng 0 và quả bóng chỉ nằm yên —
      không phải một ca riêng, chỉ là một đoạn dài 0 mét.
    */
    return {
      ma: `${chiSoPha}:ket`,
      den: diem[diem.length - 1]!,
      loai: pha.kq.ketCuc === 'dut-diem' ? 'sut' : 'chuyen',
      buocBatDau: boCuc.lenBong + boCuc.chuoi,
    }
  }
  // Bóng chết: quả bóng nằm đúng chỗ nó dừng, không ai giữ (AC-37.6).
  return null
}

/** Dựng một đoạn giao bóng từ chỗ bóng đang nằm tới đích của đoạn. */
function dungDoan(
  moTa: { ma: string; den: Diem; loai: LoaiHanhDong; buocBatDau: number },
  tu: Diem,
  dieuKien: DieuKienTran,
): DoanGiaoBong {
  const quang = Math.hypot(moTa.den.x - tu.x, moTa.den.y - tu.y)
  const v = tocDoDuongBong(quang, moTa.loai)
  /*
    Chỉ quả tạt được nâng lên. D129 đã **đo** rồi mới chốt: `tat-canh` là hành
    động duy nhất có `z` vượt 1,5 m (3.138/37.202 bước không-sút = 8,4%).
  */
  const goc = moTa.loai === 'tat-canh' ? gocPhatTatCanh(quang, v) : 0
  const phat = phatBong(tu, moTa.den, moTa.loai, goc)
  const giayBay = quang === 0 ? 0 : thoiGianBay(quang, v)
  const coGio = gioCoAnVaoDuongBong(dinhQuyDao(phat), quang)
  return {
    ma: moTa.ma,
    den: moTa.den,
    phat,
    buocBatDau: moTa.buocBatDau,
    quang,
    giayBay,
    lechGioCuoi: coGio ? quangLechGio(dieuKien, giayBay) : 0,
  }
}

/**
 * Quả bóng ở giây thứ `giay` của một đoạn giao bóng.
 *
 * Tới đích rồi thì **nằm ở đích** — quả bóng đã vào chân người nhận, nó không
 * lăn tiếp qua chân anh ta. Gió cộng vào theo **thời gian trên không**, nên chỗ
 * nằm cuối đoạn cũng mang đủ phần lệch ấy: không có bước nhảy ở giây `d/v`.
 */
function bongTrongDoan(
  doan: DoanGiaoBong,
  giay: number,
  dieuKien: DieuKienTran,
): TrangThaiBayBong {
  const t = Math.min(Math.max(0, giay), doan.giayBay)
  const bay = bongTaiThoiDiem(doan.phat, t)
  const phanGio =
    doan.giayBay === 0 ? 0 : (doan.lechGioCuoi * t) / doan.giayBay
  const gocGio = (dieuKien.huongGio * Math.PI) / 180
  const daToi = giay >= doan.giayBay
  return {
    x: bay.x + Math.cos(gocGio) * phanGio,
    y: bay.y + Math.sin(gocGio) * phanGio,
    z: bay.z,
    vx: daToi ? 0 : bay.vx,
    vy: daToi ? 0 : bay.vy,
    vz: daToi ? 0 : bay.vz,
  }
}

/** Một thực thể đứng yên tại chỗ, hướng nhìn về phía trước sân. */
function dung(x: number, y: number, huong = 0): TrangThaiCoHoc {
  return { x, y, vx: 0, vy: 0, huong }
}

/**
 * Chỗ đứng xuất phát của 26 thực thể, theo sơ đồ hai đội.
 *
 * Ô 0–10 đội nhà, 11–21 đội khách, 22–24 trọng tài, 25 quả bóng — đúng bố cục
 * mà `moc.ts` đặt. Ô của người đã rời sân vẫn có chỗ đứng; `coMat` mới là thứ
 * nói họ có trên sân hay không.
 */
function coHocXuatPhat(tran: TrangThaiTran): readonly TrangThaiCoHoc[] {
  const ra: TrangThaiCoHoc[] = []
  for (const ben of ['nha', 'khach'] as const) {
    const doiHinh = doiHinhTrenSan(tran.ben[ben])
    /*
      Quả bóng ở chấm giao bóng, nên hình khối của cả hai đội đọc **cùng** một
      điểm — hai khối đối xứng nhau qua tâm sân, đúng thứ một trận bắt đầu bằng
      (T832).
    */
    const cacCho = choDungKhoiMet(
      Array.from({ length: 11 }, (_, o) => doiHinh[o]?.viTriO ?? 'GK'),
      ben,
      hinhKhoi({
        ben,
        bong: { x: TAM_X, y: TAM_Y },
        /*
          Đầu trận: chưa có pha nào nên **không bên nào** cầm bóng, phút 0, tỉ
          số hoà. Hai đội vì thế nhận hai hộp **phản chiếu** nhau — đúng thứ một
          tiếng còi khai cuộc là.
        */
        coBong: false,
        phut: 0,
        tongPhut: tongPhutTran(tran),
        hieuSoBanThang: 0,
      }),
    )
    for (let o = 0; o < 11; o += 1) {
      const cho = doiHinh[o]
        ? cacCho[o]!
        : { x: ben === 'nha' ? 1 : DAI_SAN_TAM * 2 - 1, y: TAM_Y }
      ra.push(dung(cho.x, cho.y, ben === 'nha' ? 0 : 180))
    }
  }
  /*
    Ba điểm trọng tài bắt đầu ở ĐÚNG CHỖ của họ, không ở giữa sân (T716).

    Hai trợ lý xuất phát ngang hàng thủ của đội mình phụ trách. Cho họ bắt đầu ở
    giữa sân thì mệnh đề (c) của AC-38.10 vỡ suốt mấy chục giây đầu: họ chạy 9
    m/s mà phải vượt gần 30 m, và đo được **lệch tới 14,6 m**.
  */
  const dauTran = viTriTrongTai(
    { x: TAM_X, y: TAM_Y },
    null,
    capHangThuCuoi(ra),
    { x: TAM_X, y: TAM_Y },
  )
  ra.push(dung(dauTran.trongTai.x, dauTran.trongTai.y))
  ra.push(dung(dauTran.troLy1.x, dauTran.troLy1.y))
  ra.push(dung(dauTran.troLy2.x, dauTran.troLy2.y))
  // Quả bóng ở chấm giao bóng.
  ra.push(dung(TAM_X, TAM_Y))
  return ra
}

/** Tâm sân theo trục dọc, để khỏi import thêm một hằng số chỉ dùng một lần. */
const DAI_SAN_TAM = TAM_X

/**
 * Hai toạ độ dọc hàng thủ cuối, một cho mỗi đội — **hàm này CHỈ CHUYỂN TIẾP**.
 *
 * Định nghĩa *"người cuối ngoài thủ môn"* sống ở `hangThuCuoiNgoaiThuMon`
 * (`coHoc.ts`) và **không** được viết lại ở đây. Trước T825 nó có một bản chép
 * tay đúng chỗ này và một bản nữa trong thân vòng lặp của bộ đo — hai chỗ để
 * trôi khỏi nhau. Hàm này còn tồn tại chỉ vì hai nơi gọi trong file cần một
 * **cặp** `{nha, khach}` với cùng một đường lui, chứ không vì nó biết thêm gì.
 *
 * 📌 `?? TAM_X` là đường lui **của riêng nơi gọi này**, giữ y nguyên bản cũ:
 * hai trợ lý phải có một toạ độ để đi tới ngay cả khi danh sách ô rỗng, và tâm
 * sân là chỗ vô hại duy nhất. Bộ đo chọn đường lui **khác** — nó bỏ qua lượt
 * đo — nên đường lui không thể nằm trong hàm dùng chung; xem chú thích của
 * `hangThuCuoiNgoaiThuMon` về việc vì sao nó trả `number | undefined`.
 *
 * ⚠️ `slice(0, 11)` và `slice(11, 22)` chứ không lọc theo `coMat`: ô của người
 * đã rời sân **vẫn có chỗ đứng** trong `coHoc`, và bản cũ cũng đếm nó. Đổi chỗ
 * này là đổi đường việt vị sau một thẻ đỏ, và đó không phải việc của T825.
 */
function capHangThuCuoi(
  coHoc: readonly TrangThaiCoHoc[],
): { nha: number; khach: number } {
  return {
    nha: hangThuCuoiNgoaiThuMon(coHoc.slice(0, 11), 'nha') ?? TAM_X,
    khach: hangThuCuoiNgoaiThuMon(coHoc.slice(11, 22), 'khach') ?? TAM_X,
  }
}
/**
 * Ô của người đang giữ bóng trong một pha, theo bố cục 26 ô của `loMoc`.
 *
 * Ô 0–10 là người trên sân của đội NHÀ, 11–21 của đội KHÁCH. Tra trong
 * `pha.benCong.trenSan` — tức đội hình **lúc pha ấy diễn ra** — chứ không
 * trong trạng thái cuối phút: một thẻ đỏ ở chuỗi thứ nhất sẽ làm danh sách
 * cuối phút ngắn hơn, và tra ở đó là tra lệch ô.
 *
 * Không tìm thấy thì trả `KHONG_AI_GIU`: người kết thúc có thể là `null` khi
 * danh sách ứng viên rỗng — `nguoiTaiVung` trả `null` trước khi rút, đúng lý
 * do loại (c) của D118.
 */
function oCuaNguoiGiu(pha: KetCucPhaV6): number {
  const id = pha.gan.nguoiKetThuc
  if (id === null) return KHONG_AI_GIU

  const viTri = pha.benCong.trenSan.indexOf(id)
  if (viTri < 0 || viTri >= 11) return KHONG_AI_GIU
  return pha.doi === 'nha' ? viTri : 11 + viTri
}

/** Thực thể chưa có chuyển động: đứng ở gốc, chỉ `coMat` là thật. */
function thucTheRong(coMat: number): ThucTheTaiMoc {
  return { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, huong: 0, coMat }
}

/**
 * Ô của từng người trên sân: 0–10 đội nhà, 11–21 đội khách.
 *
 * ⚠️ **Lấy thứ tự của `doiHinhTrenSan`, CÙNG hàm mà `coHocXuatPhat` và `choDung`
 * dùng để đặt vị trí.** Nhờ thế "ô số 7 đứng ở đâu" và "ô số 7 là ai" là **một**
 * quyết định, không phải hai thứ tình cờ khớp nhau.
 *
 * Engine còn một thứ tự thứ hai: `oCuaNguoiGiu` đánh số theo `ben.trenSan`. Đã
 * đo 948 lượt trên 5 trận — hai thứ tự **trùng 100%** — nhưng **không gì ép
 * chúng trùng**, nên `tranLienTuc.test.ts` giữ đẳng thức ấy bằng một phép kiểm.
 * Lệch một chỗ là người giữ bóng được vẽ ở ô của người khác, và **không gì đỏ**.
 */
export function oCuaNguoiTrenSan(
  tran: TrangThaiTran,
): ReadonlyMap<string, number> {
  const ra = new Map<string, number>()
  const cacBen = ['nha', 'khach'] as const
  for (let b = 0; b < cacBen.length; b += 1) {
    const doiHinh = doiHinhTrenSan(tran.ben[cacBen[b]!])
    for (let o = 0; o < Math.min(11, doiHinh.length); o += 1) {
      ra.set(doiHinh[o]!.playerId, b * 11 + o)
    }
  }
  return ra
}

/**
 * 26 thực thể của một mốc.
 *
 * Ô 0–10 là người trên sân của đội nhà, 11–21 của đội khách, 22–24 ba trọng
 * tài, 25 quả bóng. `coMat = 0` ở ô không có ai — sau một thẻ đỏ thì một ô của
 * bên ấy tắt, và đó là thứ duy nhất ở mốc hôm nay mang tin thật.
 */
function cacThucTheCuaMoc(tran: TrangThaiTran): readonly ThucTheTaiMoc[] {
  const ra: ThucTheTaiMoc[] = []
  for (const ben of [tran.ben.nha, tran.ben.khach]) {
    for (let i = 0; i < 11; i += 1) {
      ra.push(thucTheRong(i < ben.trenSan.length ? 1 : 0))
    }
  }
  /*
    Ba trọng tài và quả bóng. Khẳng định chỉ số từng ô thay vì chỉ `push`: nó
    biến bố cục lô thành một bất biến ĐƯỢC KIỂM, nên nếu ai đổi một hằng số ở
    `moc.ts` mà quên chỗ này thì nó ném lỗi ngay thay vì ghi lệch ô.
  */
  for (const chiSo of [
    CHI_SO_TRONG_TAI,
    CHI_SO_TRO_LY_1,
    CHI_SO_TRO_LY_2,
    CHI_SO_BONG,
  ]) {
    if (ra.length !== chiSo) {
      throw new Error(
        `ô thứ ${ra.length} không khớp hằng số ${chiSo} của moc.ts`,
      )
    }
    ra.push(thucTheRong(1))
  }

  if (ra.length !== SO_THUC_THE) {
    throw new Error(`dựng ${ra.length} thực thể, phải đúng ${SO_THUC_THE}`)
  }
  return ra
}

/*
  ❗ BỘ ĐẾM LẦN RÚT CỦA DÒNG CƠ HỌC (T821, quyết định D164).

  Trước task này, `buocPhutLienTuc` ghi vào `rutMoiMoc` một **hằng số viết tay
  bằng không**, nên cổng `if (… > RUT_MOI_MOC)` ngay dưới nó là **mã chết**:
  `0 > 64` không bao giờ đúng. Và phép kiểm ở `tranLienTuc.test.ts`, vốn được
  viết để *"cố ý đỏ khi chuyển động đến"*, thực ra khẳng định **chính hằng số
  ấy** — nên nó **không bao giờ đỏ được**. Dải 64 lần rút mỗi mốc vì thế
  **không có ai canh**.

  Vì sao **bọc `Rng`** chứ không đếm ở chỗ gọi: chỗ gọi sẽ là **nhiều** chỗ
  (mục đích, khối đội hình, chấn thương của spec 009), và một bộ đếm cộng tay ở
  mỗi chỗ gọi là một bộ đếm sẽ **quên một chỗ** — mà cái nó quên thì im lặng.
  Bọc nguồn rút thì mọi lần rút đi qua **đúng một cửa**, nên không lần nào lọt.

  Vì sao **mỗi mốc một nguồn riêng**, không một nguồn cho cả phút: `RUT_MOI_MOC`
  là dải của **một mốc** (`hatGiong.ts:46`), nên con số phải đo **từng mốc**.
  Một bộ đếm cả phút cho ~60 mốc sẽ xanh ở 60 lần rút trong khi một mốc đã lấn
  dải của mốc sau.

  Bộ đếm **không đổi một giá trị rút nào**: `next` trả thẳng `nguon.next()`, và
  `dem += 1` chỉ chạm một biến closure. Hạt giống vẫn là `hatGiongMoc` thuần
  (`hatGiong.ts:67`). `tranLienTuc.test.ts` so **từng số** của 200 lần rút để
  điều ấy không còn là một lời hứa.

  📌 **Hôm nay bộ đếm báo 0, và đó là NỀN chứ không phải thất bại.**
  `hatGiongMoc` và `hatGiongDong(ma, 2)` là **hai cửa duy nhất** vào dòng rút 2,
  và trước spec 009 không một dòng mã sản phẩm nào gọi chúng — `tranLienTuc.ts`
  chỉ gọi `hatGiongDong(ma, 1)`. Cái khác so với trước T821 là: con số 0 ấy nay
  **được đo**, nên cổng dải **cắn được** ngay khi lát 1 rút lần đầu.
*/

/** Nguồn rút của dòng cơ học ở MỘT mốc, biết mình đã bị rút bao nhiêu lần. */
export interface RngMoc extends RngCoTrangThai {
  /** Số lần `next()` đã gọi trên CHÍNH nguồn này, kể từ lúc tạo. */
  soLanRut(): number
}

/**
 * Nguồn rút của mốc `chiSoMoc` trên **dòng rút 2** (cơ học), có đếm.
 *
 * Đây là cửa duy nhất mà mã sản phẩm được phép dùng để rút cho chuyển động
 * (**D147**): dòng 2 cách dòng 1 đúng `LECH_DONG = 2^30` lần rút, nên dòng kết
 * cục **không dịch một lần rút nào**.
 */
export function taoRngMoc(maTran: string, chiSoMoc: number): RngMoc {
  const nguon = taoRngTuHatGiong(hatGiongMoc(maTran, chiSoMoc))
  let dem = 0
  return {
    next(): number {
      dem += 1
      return nguon.next()
    },
    hatGiong(): number {
      return nguon.hatGiong()
    },
    soLanRut(): number {
      return dem
    },
  }
}

/**
 * Mô phỏng MỘT phút trận và trả lô mốc của phút ấy.
 *
 * Trận đã kết thúc thì trả lô rỗng, đúng khuôn `buocTiep` trả `ttVao` khi
 * `ketThuc` — không ném lỗi, để vòng ngoài khỏi phải kiểm hai lần.
 */
export function buocPhutLienTuc(ttVao: TrangThaiLienTuc): MotPhutLienTuc {
  const lo = taoLoMoc(BUOC_MOI_PHUT)

  if (ttVao.tran.ketThuc) {
    return { tt: ttVao, lo, rutMoiMoc: [], cacPha: [] }
  }

  const cacPha: KetCucPhaV6[] = []
  const tranSau = buocTiep(ttVao.tran, (pha) => {
    cacPha.push(pha)
  })

  /*
    Phát mốc, một cửa sổ chuỗi mỗi lần, qua `dienChuoiRaMoc` của T706.

    Hôm nay chỉ phát mốc THƯỜNG (bước chẵn, 1 giây một mốc); mốc lẻ của tình
    huống quan trọng là T731, và nó là quyết định CHỈ Ở ĐẦU RA nên nó không dịch
    một lần rút nào.
  */
  const rutMoiMoc: number[] = []
  /*
    Số lần rút ĐO ĐƯỢC của từng mốc, xếp theo đúng thứ tự mốc được ghi.

    Tách khỏi `rutMoiMoc` vì hai mảng trả lời hai câu khác nhau: mảng này do
    `thucTheTaiMoc` đẩy vào **lúc mốc được dựng**, còn `rutMoiMoc` là đầu ra
    **sau khi cổng dải đã kiểm**. Gộp làm một là mất chỗ để kiểm.
  */
  const demRutTheoMoc: number[] = []

  /** Cửa sổ phản ứng đang mở, mang vào từ phút trước (**T833**). */
  let matBong: CuaSoMatBong | null = ttVao.matBong

  /*
    ❗❗ **MỘT NGUỒN RÚT DÙNG CHUNG CHO MỖI MỐC, không một nguồn mỗi nơi gọi.**

    `T833` là thứ **đầu tiên** rút trên dòng 2, và nó rút ở **biên chuỗi** —
    trong `chiaVaiChoHaiDoi`, không trong `thucTheTaiMoc`. Hai nguồn riêng cho
    cùng một chỉ số mốc sẽ sinh **cùng một dãy số** (cùng hạt giống), nên chúng
    **trùng nhau**: cả hai đọc giá trị thứ nhất. Và tệ hơn, `soLanRut()` của
    nguồn này không biết nguồn kia đã rút, nên trần `RUT_MOI_MOC = 64` mà `T821`
    dựng sẽ **đếm thiếu** — đúng cái cổng mà điều kiện ra của T833 đòi.

    Một nguồn dùng chung chữa cả hai: dãy số không trùng, và `soLanRut()` cộng
    đủ mọi lần rút của mốc ấy.
  */
  const nguonCuaMoc = new Map<number, RngMoc>()
  const rngCuaMoc = (chiSoMoc: number): RngMoc => {
    const co = nguonCuaMoc.get(chiSoMoc)
    if (co !== undefined) return co
    const moi = taoRngMoc(ttVao.maTran, chiSoMoc)
    nguonCuaMoc.set(chiSoMoc, moi)
    return moi
  }

  /** Việc mà `ben` phải làm ở mốc này, hoặc `null` khi cửa sổ đã đóng. */
  const phanUngCua = (
    ben: BenSan,
    chiSoMoc: number,
  ): PhanUngMatBong | null => {
    if (matBong === null || matBong.ben !== ben) return null
    const troi = chiSoMoc - matBong.mocMatBong
    if (troi < 0 || troi > SO_MOC_CUA_SO_MAT_BONG) return null
    return matBong.phanUng
  }
  const mocDau = ttVao.chiSoMoc
  const coMat = cacThucTheCuaMoc(tranSau).map((t) => t.coMat)

  /*
    Chỗ đứng theo sơ đồ của 22 ô người, tính MỘT lần cho cả phút.

    Lấy từ đội hình **sau** khi phút ấy chạy xong: một người bị thẻ đỏ giữa
    phút không còn trong danh sách, và ô của anh ta rơi về chỗ đứng cũ — đúng,
    vì `coMat` mới là thứ nói anh ta còn trên sân hay không.
  */
  /*
    Ô nào là THỦ MÔN, và của bên nào — `null` với mọi ô còn lại (T813).

    Dựng trong **chính vòng lặp** dựng danh sách ô vị trí, từ **cùng**
    `doiHinhTrenSan`, nên hai mảng không thể lệch chỉ số. Đó là điều kiện để
    `kepDichThuMon` kẹp đúng người: kẹp nhầm ô là nhốt một tiền đạo vào vòng
    cấm nhà mình.
  */
  const thuMonCuaO: (BenSan | null)[] = []
  /** Ô vị trí theo sơ đồ, 11 ô mỗi bên — **không đổi** trong một phút. */
  const viTriOCuaBen: Record<BenSan, PositionId[]> = { nha: [], khach: [] }
  /** Ô này có người trên sân không — cùng bố cục 22 ô. */
  const coNguoiCuaO: boolean[] = []
  for (const ben of ['nha', 'khach'] as const) {
    const doiHinh = doiHinhTrenSan(tranSau.ben[ben])
    for (let o = 0; o < 11; o += 1) {
      const v = doiHinh[o]
      /*
        Ô trống nhận `'GK'` để danh sách luôn dài 11 — chỗ đứng của nó bị bỏ
        trong `choDungCuaBong`, chỉ `coNguoiCuaO` mới nói ai còn trên sân.
      */
      viTriOCuaBen[ben].push(v?.viTriO ?? 'GK')
      coNguoiCuaO.push(v !== undefined)
      thuMonCuaO.push(v && v.viTriO === 'GK' ? ben : null)
    }
  }

  /*
    ❗❗ **CHỖ ĐỨNG NAY ĐỌC LẠI MỖI MỐC, KHÔNG MỘT LẦN MỖI PHÚT (T832).**

    Trước task này `choDung` là một mảng **hằng trong một phút**: nó chỉ đọc sơ
    đồ, và sơ đồ không đổi giữa hai lần thay người. `hinhKhoi` đọc **quả bóng**,
    nên cái hộp đổi mỗi mốc — và nếu chỗ đứng còn tính một lần mỗi phút thì
    khối đi theo bóng **trễ tới 60 giây**, tức **AC-40.3** (tương quan giữa
    `bong.y` và tâm ngang khối) đo một tâm đã cũ. Lề của vế ấy chỉ còn **0,074**
    sau lát 1, nên một độ trễ như thế không có chỗ.

    📌 **Giá: 22 ô × 2 phép chuẩn hoá mỗi mốc.** `choDungKhoiMet` là O(11) mỗi
    đội, nên cả trận thêm `6.440 × 22` phép gán — nhỏ hơn hẳn một bậc so với
    `tachChen`, thứ chạy trên **231 cặp** mỗi mốc.

    ⚠️ **Và việc ấy KHÔNG phá lời hứa của `phanMucDich`** rằng *"vai phải bám
    sơ đồ, không bám chỗ một người tình cờ đang đứng"* (AC-41.19). Chỗ đứng vẫn
    là **sơ đồ**, chỉ là một sơ đồ **đặt trong khối** — nó không đọc vị trí thật
    của một ai. Và việc chia vai vẫn chỉ chạy ở **biên chuỗi** (297 lần một
    trận), nên không mục đích nào nhảy từng mốc.

    Khởi **rỗng** chứ không gọi ngay: `bong` được khai dưới kia, nên một lần gọi
    ở đây sẽ đọc một biến chưa khởi tạo. Hai nơi đọc `choDung` —
    `bcNguoi` và `chiaVaiChoHaiDoi` — đều nêu lại nó trước khi đọc.
  */
  let choDung: readonly Diem[] = []

  /** Toạ độ DỌC của bóng ở biên chuỗi gần nhất — nhịp của trục dọc khối. */
  let bongDocCuaPha: number = ttVao.coHoc[CHI_SO_BONG]?.x ?? TAM_X

  /*
    Hộp khối của hai đội ở mốc này — **cùng** hộp mà `choDungCuaBong` vừa dùng.

    ⚠️ Lưu lại chứ tính lại ở `bcNguoi`: hai bản chép tay của một phép tính là
    hai chỗ để trôi khỏi nhau (bài học **T825**), và ở đây nó còn nặng hơn thế —
    `dichTheoMucDich` **kẹp** đích vào hộp, nên một hộp khác hộp đã phát chỗ
    đứng sẽ kẹp người ra ngoài chính chỗ đứng của anh ta.
  */
  /*
    Bên **tổ chức pha** đang chạy, hoặc `null` trước pha đầu của phút (**T834**).

    📌 Đọc theo **pha**, không theo *"ai đang chạm bóng"*: quả bóng bay thì không
    ai giữ, nhưng pha vẫn có một bên tấn công — cùng lý lẽ mà
    `BoiCanhDoi.doiPhuongCamBong` đã ghi.
  */
  let benCoBong: BenSan | null = null

  /*
    Tỉ số **lúc phút này bắt đầu**, không lúc nó kết thúc (**T834**, AC-40.16).

    ⚠️ Lấy `tranSau.tiSo` sẽ cho đội **sắp** ghi bàn lùi khối từ **đầu** phút ấy,
    tức một phản ứng đi trước nguyên nhân của nó.
  */
  const hieuSoVao = ttVao.tran.tiSo.nha - ttVao.tran.tiSo.khach
  const tongPhut = tongPhutTran(ttVao.tran)

  const bcKhoiCua = (ben: BenSan, bongDoc: number): BoiCanhKhoi => ({
    ben,
    bong: { x: bongDoc, y: bong.y },
    coBong: benCoBong === ben,
    phut: ttVao.tran.phut + 1,
    tongPhut,
    hieuSoBanThang: ben === 'nha' ? hieuSoVao : -hieuSoVao,
  })

  /*
    ⚠️ Khởi **không** qua `bcKhoiCua`: hàm ấy đọc `bong.y`, và `bong` được khai
    dưới kia — một lời gọi ở đây rơi vào vùng chưa khởi tạo của `let`. Giá trị
    khởi này bị ghi đè ở mốc đầu tiên, nên nó chỉ cần **hợp lệ**, không cần đúng.
  */
  let khoiCuaBen: Record<BenSan, HinhKhoi> = {
    nha: hinhKhoi({
      ben: 'nha',
      bong: { x: TAM_X, y: TAM_Y },
      coBong: false,
      phut: ttVao.tran.phut + 1,
      tongPhut,
      hieuSoBanThang: hieuSoVao,
    }),
    khach: hinhKhoi({
      ben: 'khach',
      bong: { x: TAM_X, y: TAM_Y },
      coBong: false,
      phut: ttVao.tran.phut + 1,
      tongPhut,
      hieuSoBanThang: -hieuSoVao,
    }),
  }

  function choDungCuaBong(chiSoMoc: number): readonly Diem[] {
    const ra: Diem[] = []
    /*
      Quả bóng mà hộp đọc: trục **dọc** lấy nhịp biên chuỗi rồi **trôi** từ chỗ
      đội đang đứng (`bongTroiVeKhoi`), trục **ngang** đọc quả bóng ở **mốc
      này**. Hai nhịp khác nhau, và sự khác ấy là một phép đo:

      | nhịp của trục dọc | AC-40.1 tỉ lệ | AC-40.3 `r` nhỏ nhất |
      |---|---|---|
      | mỗi mốc | 0,3138 | 0,8104 |
      | biên chuỗi | 0,4125 | **0,3266 — VỠ** |

      Trục ngang **phải** theo từng mốc, vì AC-40.3 đo đúng tương quan giữa
      `bong.y` và tâm ngang khối; trục dọc **không được** theo từng mốc, vì tâm
      dọc nhảy theo một đường chuyền dài còn người thì chạy.
    */
    /*
      ❗ **Trong một cửa sổ `'lui-ve'`, hộp khối của đội ấy LÙI** đúng
      `LUI_KHI_PHAN_UNG` mét (**T833**, AC-40.4). Đó là nửa thứ hai của dấu hiệu
      mà AC đòi đọc được: cột mục đích nói *"không ai kèm"*, còn **tâm dọc** nói
      *"khối đã lùi"*. Cửa sổ đóng thì hộp trả về đúng chỗ cũ, vì `luiKhoi(…, 0)`
      trả **chính** cái hộp vào.
    */
    const luiCua = (ben: BenSan): number =>
      phanUngCua(ben, chiSoMoc) === 'lui-ve' ? LUI_KHI_PHAN_UNG : 0
    /*
      🐞 **PHÉP ĐÓNG BĂNG TRỤC DỌC ĐÃ DỰNG RỒI GỠ — người dùng chốt làm nó ngày
      2026-12-03, và phép đo bác nó.**

      Ý: trong một cửa sổ `'lui-ve'`, hộp khối đọc chỗ quả bóng **lúc mất bóng**
      thay vì chỗ nó đang nằm, để mệnh đề **vị trí** của AC-40.4 (*"tâm dọc của
      khối lùi về phía khung thành nhà"*) đúng theo cấu trúc. Chẩn đoán của tôi
      là 93 lần thiếu đến từ việc khối **dâng theo bóng** khi quả bóng dời ra xa
      khung thành của đội vừa mất bóng.

      📊 **Đo được: `88,55% → 88,45%` — KHÔNG một điểm nào**, và tổng vi phạm nợ
      cơ học mã[0] **2.400 → 2.405**, tức **vượt trần** mà `T832` chốt. Một thay
      đổi hành vi mua `0` và tiêu `5` thì bị gỡ, đúng tiền lệ `TRAN_TOC_DO_TRO_LY`
      của **D191**.

      🧮 **Nguyên nhân thật là một LỆCH CỬA SỔ, không phải việc theo bóng.** Bộ
      đo khởi cửa sổ ở **lần chạm** — nơi `doiCoBong` đổi — còn engine khởi nó ở
      **biên chuỗi**. Hai mốc ấy cách nhau tới cả phần đuôi của một pha, nên khi
      engine bắt đầu lùi thì cửa sổ `5` giây của bộ đo đã gần hết. Bảng chéo chỉ
      đúng chỗ ấy: nhánh **ép-lại** đạt `83,3%` (479/575) còn nhánh **lùi-về**
      chỉ `62,9%` (149/237).
    */
    khoiCuaBen = {
      nha: luiKhoi(
        hinhKhoi(bcKhoiCua('nha', bongDocCuaPha)),
        'nha',
        luiCua('nha'),
      ),
      khach: luiKhoi(
        hinhKhoi(bcKhoiCua('khach', bongDocCuaPha)),
        'khach',
        luiCua('khach'),
      ),
    }
    for (const ben of ['nha', 'khach'] as const) {
      const cacCho = choDungKhoiMet(viTriOCuaBen[ben], ben, khoiCuaBen[ben])
      const goc = ben === 'nha' ? 0 : 11
      for (let o = 0; o < 11; o += 1) {
        ra.push(coNguoiCuaO[goc + o] ? cacCho[o]! : { x: TAM_X, y: TAM_Y })
      }
    }
    return ra
  }

  /** Trạng thái cơ học đang chạy — bước qua từng mốc, mang sang phút sau. */
  let coHoc = [...ttVao.coHoc]

  /*
    Trạng thái 22 ô người, mang sang phút sau **đúng khuôn `coHoc`** (T828).

    `const` chứ không `let`: phép chia vai **thay từng phần tử**, không thay cả
    mảng, nên không nhánh nào cần gán lại tham chiếu. Một `let` ở đây là một chỗ
    để ai đó gán `nguoi = …` rồi đánh mất những ô mà phút này vừa sửa.

    ⚠️ **Vì sao phải mang qua biên phút chứ không dựng lại mỗi phút:** `oDangKem`
    và `mocChonMucDich` chỉ có nghĩa khi chúng **sống dài hơn một mốc**. Dựng
    lại mỗi phút là chia lại vai 99 lần một trận thay vì 297 — nghe như ít hơn,
    nhưng nó **phá** đúng tính chất mà AC-41.15 đòi: khoảng cách tới người cầm
    bóng giảm **đơn điệu**, tức người kèm phải là **cùng một người** đuổi **cùng
    một mục tiêu** qua các mốc. Một phép kiểm ở `tranLienTuc.test.ts` ghim điều
    ấy bằng cách đọc hai phút liền nhau.
  */
  const nguoi = [...ttVao.nguoi]

  /*
    Quả bóng có trạng thái **riêng**, không nằm trong `coHoc`, vì nó có thêm `z`
    và `vz` mà một ô người không có. Nó khởi từ đúng chỗ ô bóng của phút trước
    đang đứng, nên không có bước nhảy ở ranh giới phút.
  */
  const oBongVao = ttVao.coHoc[CHI_SO_BONG]
  let bong: TrangThaiBayBong = {
    x: oBongVao?.x ?? TAM_X,
    y: oBongVao?.y ?? TAM_Y,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
  }
  /** Đoạn giao bóng đang diễn; `null` ở đầu mỗi pha và khi bóng chết. */
  let doanBong: DoanGiaoBong | null = null

  /*
    ⚠️ **Chỉ số mốc ĐÃ GHI gần nhất, để biết một bước cơ học dài bao nhiêu giây.**

    🐞 Đây là chỗ một lỗi thật sống từ T725 tới giờ. `thucTheTaiMoc` chỉ được gọi
    ở những mốc **được ghi**, mà ở phần thường chúng cách nhau **1 giây** (120
    bước tích phân mỗi phút nhưng chỉ 60 mốc được ghi) — trong khi phép bước lại
    dùng cứng `DT_MOC = 0,5`. Hệ quả đo được trên 3 trận: quãng một người đi giữa
    hai mốc chỉ bằng **0,478** lần `v × Δt`, tức **đúng một nửa**. Vận tốc ghi
    trong lô nói 9 m/s còn vị trí thì đi 4,5.

    Nó không vỡ một AC nào — trần tốc độ vẫn 9, trần gia tốc vẫn đạt — nên không
    phép kiểm nào thấy. Nhưng **T731 làm nó lộ ra ngay**: cửa sổ dày gọi hàm này
    ở **mọi** bước, nên người sẽ **chạy nhanh gấp đôi** ở đúng những pha quan
    trọng. Và **T742** sẽ đo `Δquãng/Δt` **trên tệp xuất** rồi thấy nó bằng nửa
    cột vận tốc.

    Chữa bằng cách lấy `dt` từ **khoảng cách thật giữa hai mốc đã ghi**, nên nó
    đúng cho cả phần thường lẫn cửa sổ dày mà không cần biết mình đang ở đâu.
  */
  let mocDaGhiTruoc: number | null = ttVao.mocDaGhiTruoc

  /**
   * Một mốc: tính đích cho 26 ô, bước cơ học, tách chen, trả thực thể.
   *
   * Thứ tự ba việc là có nghĩa. `tachChen` chạy **sau** phép bước, vì nó sửa
   * chỗ đứng chứ không sửa ý định — đặt nó trước thì phép bước lại dồn người
   * vào nhau ngay trong cùng một mốc. Và nó chỉ chạy trên **ô người**: đẩy quả
   * bóng ra xa chân người là xoá đúng thứ AC-37.6 nói.
   */
  function thucTheTaiMoc(
    pha: KetCucPhaV6,
    boCuc: BoCucPha,
    b: number,
    nguoiGiu: number,
    chiSoPha: number,
    chiSoMoc: number,
  ): MocDaDien {
    /*
      Nguồn rút của ĐÚNG mốc này. Hôm nay chưa ai gọi `rngMoc.next()` — chuyển
      động còn tất định — nên `soLanRut()` trả 0, và đó là **số đo**, không phải
      một hằng số. Khi spec 009 cắm `phanMucDich` / `hinhKhoi` / chấn thương vào
      vòng mốc thì chúng nhận **chính biến này**, và cổng dải dưới kia cắn ngay.
    */
    benCoBong = pha.doi
    const rngMoc = rngCuaMoc(chiSoMoc)

    /*
      Một bước cơ học dài đúng bằng khoảng cách tới mốc đã ghi **gần nhất**:
      1 giây ở phần thường, 0,5 giây trong cửa sổ dày của T731. Mốc đầu tiên của
      một phút không có mốc trước trong phút ấy, và nó cách mốc cuối của phút
      trước đúng một nhịp thường.
    */
    const dt =
      mocDaGhiTruoc === null
        ? DT_MOC * 2
        : (chiSoMoc - mocDaGhiTruoc) * DT_MOC
    mocDaGhiTruoc = chiSoMoc
    /*
      1. QUẢ BÓNG trước, vì mọi đích khác đều đọc chỗ nó đang nằm.

      Đổi mã đoạn nghĩa là một lần **rời chân** mới, và lần ấy xuất phát từ chỗ
      quả bóng **đang nằm** chứ không từ tâm vùng — nhờ thế không có bước nhảy
      nào ở ranh giới hai hành động, kể cả khi đoạn trước chưa kịp tới đích.
    */
    const moTa = moTaDoanTaiBuoc(pha, boCuc, b, chiSoPha)
    /*
      ❗❗ **MỘT ĐOẠN DẪN KHÔNG PHÁT QUẢ BÓNG ĐI (T858, D170).**

      🐞 **Bản đầu của T858 vẫn phát nó, và hai phép kiểm bắt được — hai lần.**
      Phát rồi dán bóng vào chân người dẫn cho một cú **nhảy 70,29 m**, vì
      `nguoiGiu` là người sở hữu **pha**, không phải người đang chạm bóng: suốt
      đoạn **trước** quả bóng bay, nên `giuThucSu = KHONG_AI_GIU` và anh ta
      **không** đuổi theo nó (đúng chủ ý T816) — tới đầu đoạn dẫn anh ta có thể
      ở cách nó hàng chục mét. Thêm một cổng *"đã tới chỗ bóng"* thì cú nhảy hết,
      nhưng nó **giết luôn phép dẫn**: bóng chạy trước ở `9` m/s và anh ta không
      bao giờ bắt kịp — số mốc dẫn `1.090 → 105`, và `937` tốc độ `9` m/s nằm
      dưới sàn `12` m/s của AC-38.6 vẫn còn nguyên.

      ✅ **Mô hình đúng, và nó đơn giản hơn cả hai:** trong một đoạn dẫn quả
      bóng **không được phát**. Nó **nằm yên** ở chỗ nó đang nằm cho tới khi
      người dẫn tới, rồi từ đó **đi theo chân anh ta**. Hai hệ quả, cả hai đúng
      hơn:

      - Quả bóng đứng yên thì `quang ≈ 0`, nên cặp mốc ấy **rời mẫu** của
        `AC-38.6(dải)` thay vì nằm trong mẫu ở `9` m/s và vi phạm sàn.
      - `giuThucSu = nguoiGiu` suốt đoạn (xem `dangBay` dưới), nên anh ta **đuổi
        theo quả bóng** trong quãng tiếp cận — khác hẳn một đường chuyền, nơi
        T816 cố ý **không** cho anh ta đuổi. Và `nguoiChamBong` vẫn trả `-1` cho
        tới khi anh ta thật sự tới, nên dữ liệu trận **không** nói sai một mốc nào.

      📌 `dungDoan` vẫn được gọi, vì `doanBong.den` là **đích** của người dẫn.
      Phần `phat`/`giayBay` của nó đơn giản là không ai đọc trong nhánh này.
    */
    /*
      🐞 **ĐIỀU KIỆN NÀY TỪNG ĐÒI CÓ Ô CHỦ SỞ HỮU, VÀ MỘT PHÉP KIỂM BẮT ĐƯỢC
      ĐÚNG MỘT MỐC.** Khi `oCuaNguoiGiu(pha)` trả `-1` — người tổ chức pha không
      có ô trên sân — thì `laDoanDan` thành `false` và đoạn **dẫn** vẫn được
      **phát đi** ở `9` m/s với `nguoi_giu = -1`, tức một cặp mốc nằm dưới sàn
      `12` m/s của AC-38.6. Một ca trên 60.340 mốc, và `duoiSan` của khối T726
      đỏ với đúng `[9]`.

      ✅ **Một đoạn dẫn KHÔNG BAO GIỜ được phát, dù ai dẫn.** Điều kiện vì thế
      chỉ hỏi `loai`; việc **có ai nhận nó hay không** là câu của `daToiBong`.
      Không ai dẫn thì quả bóng **nằm yên** — đúng sự thật, và đúng hơn hẳn một
      quả bóng tự bay 9 m/s vì một hành động mà không ai thực hiện.
    */
    const laDoanDan = moTa !== null && moTa.loai === 're-bong'
    if (moTa === null) {
      bong = { ...bong, vx: 0, vy: 0, vz: 0 }
    } else {
      if (doanBong === null || doanBong.ma !== moTa.ma) {
        doanBong = dungDoan(moTa, { x: bong.x, y: bong.y }, ttVao.dieuKien)
      }
      bong = laDoanDan
        ? // Nằm yên, và `z = 0` vì một quả bóng chờ chân người thì ở mặt sân.
          { ...bong, z: 0, vx: 0, vy: 0, vz: 0 }
        : bongTrongDoan(
            doanBong,
            (b - doanBong.buocBatDau) * DT_MOC,
            ttVao.dieuKien,
          )
    }
    const dBong: Diem = { x: bong.x, y: bong.y }

    choDung = choDungCuaBong(chiSoMoc)

    /*
      2. BA ĐIỂM TRỌNG TÀI. Đường chuyền để mệnh đề (b) của AC-38.10 trỏ vào nay
      là **chính đoạn giao bóng đang bay**, không còn là một phép xấp xỉ theo
      phần trăm pha — đoạn ấy biết cả chỗ rời chân lẫn đích của nó.
    */
    /*
      ❗❗ **MỘT ĐOẠN DẪN KHÔNG PHẢI MỘT ĐƯỜNG BÓNG ĐANG BAY (T858, D170).**

      Trước task này `moTaDoanTaiBuoc` trả một đoạn `c${i}` cho **mọi** hành
      động bất kể `loai`, nên một đoạn `'re-bong'` có `quang > 0` cũng cho
      `dangBay = true`. Hệ quả, truy được từng bước: `giuThucSu` thành
      `KHONG_AI_GIU` ⇒ người dẫn **rơi về `dichTheoMucDich`**, tức **đi về chỗ
      của vai mình trong khi quả bóng đi**, và khoảng cách người–bóng không có
      trần nào. Đó là AC-41.9 vỡ **theo cấu trúc**, không phải một ca biên.

      🐞 **Và bảng phủ AC từng ghi vế này là *"đã đúng từ T816"*** — sai, vì
      T816 chỉ tách *"ai sở hữu pha"* khỏi *"ai đang chạm bóng"*; nó không hề
      phân biệt **bay** với **dẫn**.

      📊 **Đo được trước khi sửa, 10 mã:** `tocDoDuongBong('re-bong')` trả thẳng
      `TRAN_TOC_DO_TUYET_DOI = 9` m/s, dưới sàn **12** m/s của AC-38.6 — nên
      **mọi** cặp mốc dẫn hôm nay là một vi phạm *"bóng dưới dải"*, và vế ấy
      đứng ở **2.665 / 9.291 = 28,68%**. T858 vì thế **làm GIẢM** tỉ lệ nợ ấy,
      không làm tăng: những mốc dẫn **rời mẫu** ngay khi `nguoi_giu` nêu tên
      người dẫn, vì `doCoHoc` lọc bằng **cột `nguoi_giu`**, không bằng tốc độ.

      ⚠️ **Cái giá mà `tasks.md` nêu thì SAI như đã phát biểu**, và nói ra chứ
      không im: nó viết *"tốc độ bóng nay bị kẹp bởi trần tốc độ của người
      (6,4–8,6 m/s)"*. Không đúng — `tocDoToiDa` là **mã chết**, chưa một nơi
      gọi sản phẩm nào dùng, nên trần người **đang thi hành** là đúng `9` m/s,
      **bằng** tốc độ của đoạn dẫn. Thứ thật sự hạ tốc độ bóng dẫn là **kẹp gia
      tốc** `5,2` m/s² của `buocCoHoc`, không phải một trần tốc độ.
    */
    /*
      **HAI CHẶNG CỦA MỘT ĐOẠN DẪN, và phép so phân biệt chúng.**

      `laDoanDan` nói *"đoạn này là một đoạn dẫn"*; `daToiBong` nói *"người dẫn
      đã tới chỗ quả bóng"*. Chặng **tiếp cận** (`laDoanDan && !daToiBong`): bóng
      nằm yên, anh ta chạy tới nó, `nguoiChamBong` trả `-1` vì anh ta còn xa.
      Chặng **dẫn** (`laDoanDan && daToiBong`): bóng đi theo chân anh ta, và
      `nguoi_giu` nêu tên anh ta.

      📌 Ngưỡng là `TAM_CHAM_BONG` — **đúng** ngưỡng `nguoiChamBong` dùng, nên
      *"anh ta đang dẫn"* và *"anh ta đang chạm"* thôi là hai định nghĩa.

      📌 Phép so đọc `coHoc[nguoiGiu]` (vị trí **trước** phép bước) với `dBong`,
      vì cả hai là thứ có trong tay ở điểm này của vòng. Lệch một mốc ấy vô hại:
      nó chỉ làm chặng dẫn bắt đầu **chậm một mốc**, không bao giờ sớm hơn.
    */
    const oNguoiDan =
      laDoanDan && nguoiGiu !== KHONG_AI_GIU && nguoiGiu < SO_NGUOI_TREN_SAN
        ? coHoc[nguoiGiu]
        : undefined
    const daToiBong =
      oNguoiDan !== undefined &&
      Math.hypot(oNguoiDan.x - dBong.x, oNguoiDan.y - dBong.y) <=
        LECH_BONG_DAN
    const dangBay =
      !laDoanDan &&
      doanBong !== null &&
      moTa !== null &&
      doanBong.quang > 0 &&
      (b - doanBong.buocBatDau) * DT_MOC < doanBong.giayBay
    /*
      Người sở hữu chuỗi **đang thật sự giữ bóng** chỉ khi bóng không bay (T816).
      `KHONG_AI_GIU` ở đây là **đích**, và nó cũng là thứ `dienPha` ghi vào
      `nguoi_giu` của mốc — một sự thật, hai nơi đọc, không hai định nghĩa.
    */
    const giuThucSu = dangBay ? KHONG_AI_GIU : nguoiGiu

    const duongChuyen =
      dangBay && doanBong !== null
        ? { tu: { x: doanBong.phat.x, y: doanBong.phat.y }, den: doanBong.den }
        : null

    /*
      ⚠️ **Trọng tài bám CHỖ PHA BÓNG SẮP TỚI, không bám quả bóng đang bay** —
      người dùng chốt 2026-11-24 (câu 26). Một trọng tài thật **đọc trận**: khi
      quả bóng rời chân bay 60 m, ông ta chạy về chỗ nó sắp tới chứ không đuổi
      theo nó giữa đường. Đo trên 10 mã: lệch lớn nhất **46,5 → 37,9 m**, và
      lúc bóng nằm yên **42,7 → 34,7 m** — mọi phân vị đều tốt lên.
    */
    const neoTrongTai: Diem =
      dangBay && doanBong !== null ? doanBong.den : dBong
    const dichTo = viTriTrongTai(
      neoTrongTai,
      duongChuyen,
      capHangThuCuoi(coHoc),
      coHoc[CHI_SO_TRONG_TAI] ?? dBong,
    )
    const dichCuaO: Readonly<Record<number, Diem>> = {
      [CHI_SO_TRONG_TAI]: dichTo.trongTai,
      [CHI_SO_TRO_LY_1]: dichTo.troLy1,
      [CHI_SO_TRO_LY_2]: dichTo.troLy2,
    }

    /*
      Bối cảnh của **một** người ở **mốc này** — đọc lại mỗi mốc, và đó là nửa
      thứ hai của **D161**.

      *Ai kèm ai* (`oDangKem`) đứng yên suốt một pha; *chỗ phải tới* thì đổi
      theo chỗ người bị kèm **đang đứng**. Nhờ tách hai thứ ấy, AC-41.15 có
      tính đơn điệu mà chỉ tốn **O(1) mỗi người kèm, mỗi mốc** — không phải một
      phép phân công lại.
    */
    const capHangThuMoc = capHangThuCuoi(coHoc)

    function bcNguoi(o: number): BoiCanhNguoi {
      const ben: BenSan = o < SO_O_DOI_HINH ? 'nha' : 'khach'
      const goc = ben === 'nha' ? 0 : SO_O_DOI_HINH
      const oKem = nguoi[o]!.oDangKem
      const biKem =
        oKem !== KHONG_AI_GIU && coHoc[oKem]
          ? { x: coHoc[oKem]!.x, y: coHoc[oKem]!.y }
          : null
      return {
        ben,
        choDung: choDung[o] ?? { x: TAM_X, y: TAM_Y },
        bong: { x: bong.x, y: bong.y },
        tamKhoi: tamDoiHinh(
          Array.from({ length: SO_O_DOI_HINH }, (_, k) => ({
            x: coHoc[goc + k]!.x,
            y: coHoc[goc + k]!.y,
          })),
          Array.from(
            { length: SO_O_DOI_HINH },
            (_, k) => (coMat[goc + k] ?? 0) > 0,
          ),
        ),
        khoi: khoiCuaBen[ben],
        hangThuDoiPhuong: ben === 'nha' ? capHangThuMoc.khach : capHangThuMoc.nha,
        nguoiBiKem: biKem,
      }
    }

    /*
      Hai mươi mốt ô người **khác** `tru`, để `tranhNguoi` biết ai đang cản.

      📌 Dựng **theo yêu cầu** chứ không dựng sẵn: nó chỉ được gọi ở những mốc
      có người đang **dẫn** bóng — đo được **243 mốc trên 60.340** (0,40%) —
      nên 21 đối tượng một lần là một cái giá không đáng tính trước.
    */
    const canTranhQuanh = (tru: number): readonly Diem[] => {
      const ra: Diem[] = []
      for (let i = 0; i < SO_NGUOI_TREN_SAN; i += 1) {
        if (i === tru || (coMat[i] ?? 0) <= 0) continue
        ra.push({ x: coHoc[i]!.x, y: coHoc[i]!.y })
      }
      return ra
    }

    // 3. Hai mươi hai ô NGƯỜI, cộng ba điểm trọng tài, đi qua cùng một phép bước.
    const sau: TrangThaiCoHoc[] = coHoc.map((tt, o) => {
      if (o === CHI_SO_BONG) {
        /*
          Ô bóng KHÔNG bước qua `buocCoHoc` nữa: một quả bóng không có trần
          9 m/s, không có trần quay người, và không chạy lùi chậm hơn chạy tới.
          Nó vẫn được ghi vào `coHoc` để `capHangThuCuoi` và vòng trọng tài đọc
          được chỗ nó đang nằm.
        */
        return { x: bong.x, y: bong.y, vx: bong.vx, vy: bong.vy, huong: tt.huong }
      }
      const dichTrongTai = dichCuaO[o]
      if (dichTrongTai) {
        return buocCoHoc(tt, dichTrongTai, TRAN_TOC_DO_TUYET_DOI, dt)
      }
      if (o >= SO_NGUOI_TREN_SAN) return tt
      /*
        ⚠️ **`giuThucSu`, KHÔNG phải `nguoiGiu` (T816).** Người sở hữu chuỗi chỉ
        được lấy quả bóng làm đích khi bóng **đang ở chân anh ta**. Lúc bóng
        bay, anh ta vừa rời chân nó — cho anh ta đuổi theo là dựng ra cảnh một
        cầu thủ chạy theo đường chuyền của chính mình, và đó đúng là thứ người
        dùng nhìn thấy rồi gọi là *"dính liền, không tự nhiên"*.

        Lúc ấy anh ta rơi về `dichNguoiKhongBong` như mọi người khác — tức
        **ở lại và trở về chỗ đứng của mình**. Thứ T816 **không** làm: cho một
        người **đón** đường chuyền ở điểm rơi. Người đón là một vai có tên
        trong **US-40 của spec 009**, không phải một dòng ở đây.
      */
      /*
        ⚠️ **Người đang cầm bóng được GHI ĐÈ đích, và phép ghi đè ấy ở ĐÂY chứ
        không ở `phanMucDich`.** `phanMucDich` cấp vai cho **cả 11 ô**, kể cả ô
        đang cầm bóng — chữ ký của nó không nhận *"ô nào của ta đang cầm"*. Ba
        đường, và đây là đường đã chọn: nơi gọi ghi đè. Đường cho
        `phanMucDich` biết thêm một tham số bị loại vì khi ấy ô ấy phải nhận
        **một mã nào đó**, và mã 0 nghĩa *"chưa ai quyết định gì"* (**D175**) —
        không phải *"anh ta đang cầm bóng"*. Nói sai trong dữ liệu trận đắt hơn
        một dòng ghi đè ở đây.
        📌 Và nó khớp **T858**: trong một đoạn dẫn, đích của người dẫn là điểm
        đến của đoạn, không phải một chỗ đứng theo vai.
      */
      /*
        ❗ **Trong một đoạn DẪN, đích của người dẫn là ĐIỂM ĐẾN của đoạn, không
        phải chỗ quả bóng đang nằm** (T858). Lấy `dBong` ở đây sẽ cho một vòng
        tròn: bóng đi theo người, người đi theo bóng — và cả hai đứng im.

        📊 **Và người dẫn KHÔNG tới kịp, ở 100% số đoạn — đo chứ không đoán:**
        `doanBong.den` là tâm vùng kế tiếp, cách **26,25** hoặc **31,50** m,
        còn một đoạn hành động chỉ dài `BUOC_MOI_HANH_DONG × DT_MOC = 2,0` s.
        Trong 2 giây, người nhanh nhất đi **17,2** m. Đó **không** phải một lỗi:
        đích ấy là **hướng**, và đoạn sau xuất phát từ **chỗ quả bóng đang nằm**
        (`dungDoan(moTa, { x: bong.x, y: bong.y })`), nên không có bước nhảy nào
        ở biên hai hành động. Nói ra để không ai "sửa" nó bằng cách kéo đích lại.
      */
      /*
        ❗❗ **ĐÍCH CỦA NGƯỜI DẪN ĐI QUA `tranhNguoi` — người dùng chốt
        2026-12-01, và một phép kiểm ở LỚP VẼ là thứ đòi nó.**

        🐞 **Bản trước nhắm thẳng `doanBong.den`, và `viTriVe.test.ts` đỏ với
        `61,08°` so với trần `45°`** (`TOC_QUAY_NHANH · dt + GOC_LECH_TACH_CHEN`
        = `30 · 0,5 + 30`). Phần `tachChen` cộng vào là `61,08 − 15 = 46,08°`,
        gần **gấp đôi** mức tệ nhất từng đo (`24,1°`) mà `GOC_LECH_TACH_CHEN`
        được đặt để chịu.

        ⚠️ **Và lề ấy KHÔNG nới được**: một phép kiểm khác ở cùng file đòi
        `GOC_LECH_TACH_CHEN <= TOC_QUAY_NHANH`, với lý lẽ viết thẳng — *"lề mà
        nuốt cả trần thì phép kiểm thôi canh trần"*. Nên đây là một cổng
        **không ghim lại được**, cùng loại với cổng AC-49.1 của T865.

        🧮 **Nguyên nhân đọc được từ thiết kế:** trước T858 người dẫn về **chỗ
        đứng của vai mình**; nhắm thẳng `den` làm anh ta nhắm **tâm vùng** —
        đúng chỗ cả đội hình đang dồn về — nên anh ta lao vào đám đông ở tốc độ
        tối đa và phép tách phải đẩy mạnh hơn, trên **nhiều người cùng lúc**.

        ✅ `tranhNguoi` dời đích sang phía **đối diện** người cản gần nhất trên
        đường đi, nên anh ta **vòng qua** thay vì **đâm vào**. Đó đúng là tiền
        lệ mà `plan.md` **D185** đã chỉ khi nói về đường thoát khỏi nợ cơ học:
        *"đúng cách `tranhNguoi` đã làm cho việc vòng qua người cản"*.

        🐞 **Và `tranhNguoi` là MÃ CHẾT cho tới dòng này** — `grep` ngày
        2026-12-01: chỉ `coHoc.test.ts` gọi nó. Nó là helper **thứ ba** của spec
        009 tìm được nơi gọi, sau `kepDichThuMon` (T813) và `kepTrongSan`
        (T863). Ba lần cùng một hình: một hàm có chú thích kỹ, có phép kiểm
        riêng, và **không ai dùng**.
      */
      const dichThoi =
        o === giuThucSu
          ? daToiBong && doanBong !== null
            ? tranhNguoi({ x: tt.x, y: tt.y }, doanBong.den, canTranhQuanh(o))
            : dBong
          : dichTheoMucDich(nguoi[o]!.mucDich, bcNguoi(o))
      /*
        KẸP ĐÍCH CỦA THỦ MÔN (T813) — chỗ phép kẹp đáng lẽ phải được gọi từ đầu.

        `kepDichThuMon` có từ **T714**, có phép kiểm riêng ở `coHoc.test.ts:669`,
        và chú thích của nó lập luận kỹ vì sao phải kẹp **ĐÍCH** chứ không kẹp
        **VỊ TRÍ**. Nhưng `grep` ngày 2026-11-26 cho thấy nó **chưa từng được
        gọi từ một dòng mã sản phẩm nào** — nó là mã chết, chỉ file test của
        chính nó nhắc tới. Hệ quả đo được trên 56.640 lượt: thủ môn ra khỏi một
        phần ba sân nhà ở **2,06%** số mốc, lệch xa nhất **31,72 m**, tức đứng
        qua vạch giữa sân.

        Vì sao đây **không** phải cách sửa mà `T813` của `tasks.md` đề xuất:
        task ấy viết *"kẹp VỊ TRÍ thủ môn trong engine"*. Làm thế sẽ **vỡ
        AC-38.2** — chú thích của `kepDichThuMon` đã nói trước điều đó: kẹp vị
        trí là để anh ta chạy ra rồi **giật** về, một bước dịch không qua phép
        kẹp gia tốc, và trên hình trông như teleport. Lỗi không nằm ở việc chọn
        sai kiểu kẹp; nó nằm ở việc **không kẹp gì cả**.

        Kẹp áp cả khi thủ môn **đang giữ bóng**: AC-30.7 nói "kể cả khi dòng
        tường thuật liệt kê anh ta là người tham gia một tình huống ở vùng
        khác", và `san2D.test.ts` đã có một phép kiểm mang đúng tên điều đó.
      */
      const benThuMon = thuMonCuaO[o]
      const dich = benThuMon ? kepDichThuMon(dichThoi, benThuMon) : dichThoi
      /*
        Người **đang dẫn bóng** đi dưới một trần riêng — xem `TRAN_TOC_DO_DAN`.
        Mọi ô khác giữ `TRAN_TOC_DO_TUYET_DOI` y nguyên, nên đây là một thay đổi
        chạm **đúng một** ô mỗi mốc dẫn, không một thay đổi toàn cục.
      */
      const tranCuaO =
        laDoanDan && o === giuThucSu ? TRAN_TOC_DO_DAN : TRAN_TOC_DO_TUYET_DOI
      return buocCoHoc(tt, dich, tranCuaO, dt)
    })

    /*
      ❗ **Phép tách đi qua một NGÂN SÁCH, không dời tự do (T861, D181).**

      Trước T861 dòng dưới gọi phép tách **không** ngân sách, nên cú dời của nó
      không đi qua trần nào — và đó là nguyên nhân **gốc** của cả hai lần nợ cơ
      học bùng lên: **×8,0** khi `T860` nới sàn giãn, và **×135** khi lát 1 cho
      22 người đích mới. Chẩn đoán đo được: `buocCoHoc` kẹp gia tốc ở **5,2**
      còn `doCoHoc` cho tới **6**, nên một gia tốc đo được **vượt 6** chỉ có thể
      đến từ thứ **không đi qua** phép bước.

      Ngân sách tính từ **quãng mà chính phép bước vừa đi**, nên nó khác nhau
      từng người và từng mốc: một người vừa nước rút hết trần tốc độ thì gần
      như không còn phần dư, một người đang đứng thì còn cả `0,8 · dt²`.
    */
    /*
      ❗❗ **CHỖ GỌI NÀY KHÔNG TRUYỀN NGÂN SÁCH NỮA — T865, `plan.md` D185.**

      `nganSachTach` vẫn đúng và vẫn được `coHoc.test.ts` ràng; thứ bị bỏ là
      việc **áp nó ở đây**. Lý do đến từ một phép quét **21 điểm** trên lưới
      `SAN_GIAN_NGUOI × hệ số ngân sách`, không từ một lập luận.

      📊 **Quỹ tích `mốc@2,6` của AC-49.6 ở sàn 3,8** (lấy max hai khung; cổng
      là **20%**):

        ×4  66,31%  →  ×8  47,22%  →  ×16  30,50%  →  ×32  29,93%  →  ∞  1,83%
              −19,09        −16,71          −0,57 ‼          −28,10

      Hai bậc đầu, mỗi lần gấp đôi ngân sách trả về 17–19 điểm phần trăm. Bậc
      `×16 → ×32` trả về **0,57**. Dãy **chụm ở ~30%** và **không** tiến về 20%;
      `∞` không phải giới hạn của dãy ấy mà là một **bước nhảy riêng**.

      🧮 **Cơ chế, đọc được từ chính `nganSachTach`:** nó lấy
      `min(duTocDo, duGiaToc, duGoc)` với
      `duTocDo = TRAN_TOC_DO_TUYET_DOI · dt − quãng đã bước`. Người **đang chạy
      hết trần tốc độ** có `duTocDo ≈ 0`, và `32 × 0` vẫn là **0**. Mà người
      chạy hết trần đúng là người dồn vào nhau. Một ngân sách **nhân** không
      bao giờ chạm tới họ, nên cái sàn không bao giờ được thi hành cho họ.

      📌 Xác nhận bằng cột quãng của phép đo ở `×32`: cặp không phân biệt được
      có `d` trung vị **2,892 m**, lớn nhất **3,006 m**, và **0 cặp** vượt
      `3,1` m — tức ngân sách hữu hạn **đậu** cặp lại ở `2,4–3,0` m.

      ⚠️ **Cái giá, nói ra chứ không che:** nợ cơ học trên 10 mã đi
      **4.480 → 16.421** tổng tử số (**×3,66**), và đó là thứ `T861`/`T862` đã
      dựng ngân sách để tránh. Hai task ấy **không sai** — chúng xử đúng một
      cú bùng ×135 ở thời điểm của chúng; D185 đổi **đánh đổi**, không đổi
      chẩn đoán. Và nó đổi vì một AC của spec 011 là **hợp đồng người dùng
      chốt**, còn nền nợ cơ học là một **cổng không-tệ-đi** mà chính người dùng
      có quyền ghim lại sau khi xem số.

      📌 **Đường thoát khỏi đánh đổi này nằm ngoài mọi núm:** nợ tồn tại vì phép
      tách **dịch chuyển tức thời**, và `doCoHoc` đo gia tốc với cú quay **trên
      dịch chuyển giữa hai mốc**. Đưa phép giãn vào **đích** (đúng cách
      `tranhNguoi` đã làm cho việc vòng qua người cản) rồi để `buocCoHoc` tự đi
      sẽ cho nợ **bằng 0 theo cấu trúc**. Chưa ai đo nó kịp giãn hay không.
    */
    const daTach = tachChen(sau.slice(0, SO_NGUOI_TREN_SAN))
    for (let o = 0; o < SO_NGUOI_TREN_SAN; o += 1) {
      const d = daTach[o]!
      /*
        ❗ **Cú dời của phép tách không được đẩy THỦ MÔN xa thêm khỏi một phần
        ba sân của anh ta (T865).** Tắt ngân sách làm vòng cấm đông người đẩy
        thủ môn qua vạch: đo được **0,3247%** số mốc, so với cổng **0,1%** của
        AC-49.1 — một AC người dùng đã chốt, nên nó không được ghim lại.

        📌 Đây **không** phải phép "kẹp vị trí" mà `kepDichThuMon` đã bác: nó
        chỉ lấy lại một phần của cú dời mà **chính phép tách** vừa thêm, nên nó
        **giảm** dịch chuyển của mốc ấy chứ không tăng. Lý lẽ đầy đủ và bất biến
        được chứng ở `khongDayThuMonXaThem`.
      */
      const benThuMonCuaO = thuMonCuaO[o]
      const x =
        benThuMonCuaO == null
          ? d.x
          : khongDayThuMonXaThem(d.x, sau[o]!.x, benThuMonCuaO)
      sau[o] = { ...sau[o]!, x, y: d.y }
    }

    /*
      ====================================================================
      4. QUẢ BÓNG LẦN THỨ HAI — CHỈ TRONG MỘT ĐOẠN DẪN (T858, AC-41.9).
      ====================================================================

      ❗❗ **Đây là chỗ DUY NHẤT đúng, và cả ba ràng buộc đều hẹp:**

      - **Sau `tachChen`**, không chỉ sau phép bước: phép tách cộng
        `khongDayThuMonXaThem` còn dời người tới **0,78 m** (đo ở T863), mà lề
        của `nguoiChamBong` chỉ là `TAM_CHAM_BONG = 1,0`. Đặt bóng trước phép
        tách là treo `nguoi_giu` lên một hiệu số 0,22 m.
      - **Trước `coHoc = sau`**, để ô bóng của `coHoc` phút sau đọc đúng chỗ.
      - **Trước `nguoiChamBong`**, vì hàm ấy đọc `bong` qua **closure** — nó
        nhận `sau` làm tham số nhưng lấy `bong` từ biến phút. Nhờ thế
        `nguoi_giu` của mốc **nêu tên người dẫn**, đúng điều kiện ra của T858.

      ⚠️⚠️ **PHẢI GÁN CẢ HAI: `bong` VÀ `sau[CHI_SO_BONG]`.** Ô bóng của lô lấy
      `x`,`y`,`vx`,`vy` từ **`sau[25]`** còn `z`,`vz` từ **`bong`** (xem khối
      dựng `daDien` dưới đây). Gán một cái và quên cái kia sẽ xuất một quả bóng
      **chẻ đôi**: toạ độ của trước phép bước, độ cao của sau — và `tsc` không
      bắt được một chữ nào.

      📌 **Vận tốc bóng lấy của NGƯỜI DẪN**, không của đoạn: một quả bóng nằm
      sát chân người mà khai 9 m/s theo hướng đoạn là một lời khai sai trong
      chính tệp mà AC-45.6 dùng làm nguồn đo. `z` và `vz` bằng **0** vì bóng
      đang lăn dưới chân — hôm nay chúng cũng đã là 0 theo cấu trúc
      (`'re-bong'` không có góc phát), nên dòng này **khẳng định** điều ấy chứ
      không đổi nó.

      🧮 **`kepTrongSan` không bao giờ đẩy bóng ra xa người dẫn hơn
      `LECH_BONG_DAN`:** người dẫn đã nằm **trong sân** (chính `tachChen` kẹp
      anh ta ở T863), nên phép kẹp chỉ kéo bóng **về phía** sân, tức về phía
      anh ta. Khoảng cách vì thế `<= LECH_BONG_DAN = 0,5` m ở **mọi** mốc —
      AC-41.9 (*"dưới 2 m"*) đúng **theo cấu trúc**, với lề gấp bốn.
    */
    if (daToiBong && doanBong !== null) {
      const nd = sau[nguoiGiu]!
      const dx = doanBong.den.x - nd.x
      const dy = doanBong.den.y - nd.y
      const q = Math.hypot(dx, dy)
      const nham = kepTrongSan(
        q > 0
          ? {
              x: nd.x + (dx / q) * LECH_BONG_DAN,
              y: nd.y + (dy / q) * LECH_BONG_DAN,
            }
          : { x: nd.x, y: nd.y },
      )
      /*
        ⚠️⚠️ **CÚ DỜI CỦA QUẢ BÓNG BỊ KẸP VÀO TRẦN TỐC ĐỘ CỦA NGƯỜI, và đó là
        một BẤT BIẾN chứ không một phép làm đẹp số.**

        🐞 **Bản trước không kẹp, và phép kiểm bắt được 4 cặp mốc.** Mệnh đề mà
        `tepXuat.test.ts` canh là: *một quả bóng đi nhanh hơn trần tốc độ của
        bất kỳ người nào thì không thể đang ở trong chân ai*. Không kẹp thì
        mệnh đề ấy **gần** đúng mà không đúng: ở mốc **chuyển chặng**, quả bóng
        đi từ chỗ nó nằm chờ sang chân người dẫn, cộng cú `buocCoHoc` của chính
        anh ta — và `buocCoHoc` có thể **vượt quá** quả bóng vì anh ta đang có
        đà. Tổng lại vượt `9` m/s ở 4 cặp mốc trên 60.340.

        ✅ **Kẹp vào `TRAN_TOC_DO_TUYET_DOI · dt` làm mệnh đề ấy đúng THEO CẤU
        TRÚC**, và nó đúng cả về vật lý: một quả bóng trong chân người không đi
        nhanh hơn người ấy chạy được. Hệ quả duy nhất là ở mốc chuyển chặng quả
        bóng *"vào chân"* chậm hơn một chút — điều mà AC-41.9 (`< 2` m) có lề
        gấp bốn để chịu.

        📌 Và nó KHÔNG phải phép "kẹp vị trí" mà `kepDichThuMon` đã bác: ở đây
        không có phép kẹp gia tốc nào bị đi vòng — quả bóng **không** đi qua
        `buocCoHoc`, nên đây là nơi **duy nhất** trần của nó được nói ra.
      */
      /*
        Quả bóng ở chân người dẫn thì trần của nó là trần **của anh ta**, không
        trần tuyệt đối — nên phép kẹp dùng `TRAN_TOC_DO_DAN`. Nó **chặt hơn**
        bản trước, nên bất biến *"bóng nhanh hơn mọi người thì không ai giữ"*
        càng đúng.
      */
      const tran = TRAN_TOC_DO_DAN * dt
      /*
        🐞 **KHI PHÉP KẸP BÓ, ĐÍCH ĐỔI SANG CHÂN chứ không chân+lệch — và một
        phép kiểm bắt được đúng MỘT mốc nếu không làm thế.**

        Kẹp cú dời nghĩa là quả bóng **lag lại** phía sau cái đích của nó. Nhắm
        `chân + 0,5` m rồi bị bó sẽ cho một lag đủ lớn để vượt `TAM_CHAM_BONG`,
        và khi ấy `nguoiChamBong` **thôi** nêu tên người dẫn — nên mốc ấy thành
        một quả bóng **tự do** đi ở tốc độ người, dưới sàn `12` m/s của AC-38.6.
        Đo được: đúng `1` mốc trên 60.340, và `duoiSan` của khối T726 đỏ với `[9]`.

        🧮 **Nhắm vào CHÂN thì lag bị chặn ở 0,5 m, chứng minh được:** quả bóng
        đang ở `chân_trước + 0,5`, và chân dời không quá `tran`, nên
        `|chân_sau − bóng_trước| <= 0,5 + tran`. Kẹp ở `tran` để lại thiếu nhiều
        nhất `0,5` m — tức khoảng cách cuối `<= 0,5 < TAM_CHAM_BONG`. Vậy
        `nguoi_giu` **luôn** nêu tên người dẫn, theo cấu trúc.
      */
      const qTheoLech = Math.hypot(nham.x - bong.x, nham.y - bong.y)
      const nhamThat =
        qTheoLech <= tran ? nham : { x: nd.x, y: nd.y }
      const qDoi = Math.hypot(nhamThat.x - bong.x, nhamThat.y - bong.y)
      /*
        ❗❗ **TRẦN NỚI LÊN TRẦN TUYỆT ĐỐI KHI — VÀ CHỈ KHI — PHẢI THẾ MỚI GIỮ
        ĐƯỢC TIẾP XÚC (T832).**

        🐞 **Chứng minh của T858 ngay trên có một tiền đề mà T832 phá.** Nó
        viết: *"chân dời không quá `tran`, nên thiếu nhiều nhất 0,5 m"* — đúng
        **nếu** bước của người dẫn cũng bị `TRAN_TOC_DO_DAN` bó. Nhưng `nd` là
        chỗ anh ta đứng **SAU `tachChen`**, và phép tách dời người **tức thời**,
        không qua một trần nào. Khối mới làm người đứng gần nhau hơn, nên phép
        tách ra tay mạnh hơn, và chân anh ta có thể rời quả bóng quá
        `TAM_CHAM_BONG`. Lúc ấy `nguoiChamBong` trả `-1`, quả bóng thành một
        **đường chuyền** trong mắt bộ đo — và nó đi `6,4` m/s, dưới sàn `12`
        m/s của **AC-38.6**. Đo được **2** mốc trên 20 mã.

        ✅ Nới trần lên `TRAN_TOC_DO_TUYET_DOI` ở đúng những mốc ấy giữ được
        **cả hai** bất biến: quả bóng vẫn **không bao giờ** nhanh hơn trần của
        một người (thứ `tepXuat.test.ts` canh), và nó vẫn **ở trong chân** ai đó
        (thứ `AC-38.6` và `AC-41.9` canh). Về vật lý đây là một cầu thủ **với
        chân ra giữ bóng** khi bị xô — không phải một quả bóng tự đi nhanh hơn.

        📌 Nếu ngay cả trần tuyệt đối cũng không đủ thì quả bóng **thật sự** rời
        chân, và `nguoi_giu = -1` lúc ấy là **đúng**, không phải một lỗ.
      */
      const canToi = Math.hypot(nhamThat.x - nd.x, nhamThat.y - nd.y)
      const tranThat =
        qDoi > tran && qDoi - tran > TAM_CHAM_BONG - canToi
          ? TRAN_TOC_DO_TUYET_DOI * dt
          : tran
      const d =
        qDoi <= tranThat
          ? nhamThat
          : {
              x: bong.x + ((nhamThat.x - bong.x) / qDoi) * tranThat,
              y: bong.y + ((nhamThat.y - bong.y) / qDoi) * tranThat,
            }
      bong = { x: d.x, y: d.y, z: 0, vx: nd.vx, vy: nd.vy, vz: 0 }
      sau[CHI_SO_BONG] = {
        x: d.x,
        y: d.y,
        vx: nd.vx,
        vy: nd.vy,
        huong: sau[CHI_SO_BONG]!.huong,
      }
    }

    /*
      AI THẬT SỰ ĐANG CHẠM BÓNG — đo SAU khi bước, không đoán trước (T816).

      Hai câu hỏi khác nhau, và chúng tách đôi ở đây:
      - **đích** của người sở hữu chuỗi là `giuThucSu` — anh ta chạy tới quả
        bóng khi bóng không bay, vì phải có ai đó đi lấy nó;
      - **`nguoi_giu`** ghi vào lô là hàm dưới đây — chỉ khi anh ta **đã tới
        nơi**. Giữa hai thứ ấy là quãng anh ta đang chạy, và trong quãng ấy
        câu trả lời đúng là **không ai**.

      🐞 Gộp hai câu ấy là lỗi mà `T816` sửa. Trước đó: **37,0%** số hàng nêu
      một người "đang giữ" cách bóng từ 5 m trở lên, xa nhất **68,9 m**.
    */
    function nguoiChamBong(cacO: readonly TrangThaiCoHoc[]): number {
      if (giuThucSu === KHONG_AI_GIU) return KHONG_AI_GIU
      const nguoi = cacO[giuThucSu]
      if (!nguoi) return KHONG_AI_GIU
      const cach = Math.hypot(nguoi.x - bong.x, nguoi.y - bong.y)
      return cach <= TAM_CHAM_BONG ? giuThucSu : KHONG_AI_GIU
    }

    coHoc = sau
    const daDien: MocDaDien = {
      cacThucThe: sau.map((t, o) => ({
        x: t.x,
        y: t.y,
        z: o === CHI_SO_BONG ? bong.z : 0,
        vx: t.vx,
        vy: t.vy,
        vz: o === CHI_SO_BONG ? bong.vz : 0,
        huong: t.huong,
        coMat: coMat[o] ?? 1,
      })),
      nguoiGiuTaiMoc: nguoiChamBong(sau),
      /*
        22 mã mục đích của mốc này (T847, AC-41.2).

        ❗❗ **ĐỌC một giá trị đã có, KHÔNG rút và KHÔNG tính lại.**
        `chiaVaiChoHaiDoi` chạy ở **biên pha** (D161), ngay trước
        `dienChuoiRaMoc`, nên `nguoi[o].mucDich` đã là mục đích của **chính pha
        này** khi dòng này chạy. Một lần `rngMoc.next()` ở đây sẽ (1) làm cổng
        `daRut > RUT_MOI_MOC` đỏ, và (2) **dời bảng vân tay 772 dòng** — tức vỡ
        đúng khoá *"vị trí không quyết định kết cục"* của `spec.md` mục 1.

        📌 **Và nó KHÔNG phủ ô đang cầm bóng.** `thucTheTaiMoc` chỉ ghi đè
        **đích** của người giữ bóng, không ghi đè `nguoi[o].mucDich`, nên ô ấy
        báo **vai đã được phân** chứ không báo *"đang cầm bóng"*. AC-41.1 nói
        *"mỗi cầu thủ KHÔNG cầm bóng"*, nên bộ đo phải **loại** `nguoi_giu` của
        mốc ấy ra khỏi mẫu — nếu không nó đo một người mà AC không nói tới.
      */
      cacMucDich: Array.from({ length: SO_NGUOI_TREN_SAN }, (_, o) =>
        maMucDich[nguoi[o]!.mucDich],
      ),
    }
    /*
      Chốt bộ đếm ở **lối ra duy nhất** của hàm, không ở từng nhánh: một hàm
      một lối ra thì không có nhánh nào quên chốt. `dienChuoiRaMoc`
      (`dienPha.ts:174`) gọi hàm này đúng **một lần mỗi mốc được ghi**, ngay
      trước `ghiMoc` (`dienPha.ts:221`), nên `demRutTheoMoc` và lô đi **song
      song từng phần tử** — mệnh đề mà vòng dưới kiểm bằng máy.
    */
    demRutTheoMoc.push(rngMoc.soLanRut())
    return daDien
  }

  /*
    Phút này có thẻ đỏ không — đọc bằng **hiệu số** thống kê của cả hai bên.

    `quanSatPha` được gọi TRƯỚC `congPhaVaoTran`, tức trước khi thẻ được rút,
    nên không pha nào tự biết nó có kéo theo thẻ đỏ hay không. Hiệu số của cả
    phút là thứ duy nhất đọc được ở tầng này; `cacPhaDay` quy nó cho các pha
    `pham-loi`, và nói rõ đó là một phép xấp xỉ thừa chứ không thiếu.
  */
  const theDoTruoc =
    ttVao.tran.ben.nha.thongKe.theDo + ttVao.tran.ben.khach.thongKe.theDo
  const theDoSau =
    tranSau.ben.nha.thongKe.theDo + tranSau.ben.khach.thongKe.theDo
  const phaDay = cacPhaDay(cacPha, theDoSau > theDoTruoc)

  /*
    ❗ **CHIA VAI Ở BIÊN PHA, KHÔNG Ở TỪNG MỐC — và đó là cả nội dung của D161.**

    Một pha bóng của v6 có **một** bên tổ chức (`pha.doi`), nên quyền sở hữu chỉ
    đổi ở **biên pha**. Chia vai ở đây là **297 lần** một trận; chia ở mỗi mốc
    được ghi là **6.440 lần**. Hai con số ấy không chỉ khác về giá:

      - Đổi vai **dời đích hàng chục mét**, và `doCoHoc` đo gia tốc với đổi
        hướng **trên dịch chuyển** — nên chia lại mỗi mốc làm nợ cơ học của
        spec 007 bùng lên tới **×182**, đo được.
      - **AC-41.15** đòi khoảng cách tới người cầm bóng **giảm đơn điệu**, tức
        một tính chất của **chuỗi** mốc. Chia lại mỗi mốc thì `oDangKem` bị ghi
        lại mỗi mốc và không có một chút bền bỉ nào: đo được **10,30%** số lần
        kèm đổi hẳn mục tiêu giữa hai mốc liền nhau.

    Nên D161 **không phải** một phép tối ưu để tiết kiệm 29,6 ms. Nó là **điều
    kiện để AC-41.15 tồn tại**, và là lưới giữ món nợ của spec 007.

    📌 **Đích thì vẫn đọc lại MỖI MỐC** — xem `bcNguoi` trong `thucTheTaiMoc`.
    Đó là phép O(1) mỗi người mà D161 mua tính đơn điệu bằng: *ai kèm ai* đứng
    yên, *chỗ phải tới* đổi theo người bị kèm.
  */
  function chiaVaiChoHaiDoi(pha: KetCucPhaV6, mocCuaPha: number): void {
    benCoBong = pha.doi
    const capHangThu = capHangThuCuoi(coHoc)
    const oGiuChuoi = oCuaNguoiGiu(pha)
    const bongHienTai: Diem = { x: bong.x, y: bong.y }
    /*
      Chia vai đọc `choDung`, nên hộp khối phải là hộp của **chỗ quả bóng đang
      nằm ở biên chuỗi này** — không phải hộp của mốc cuối phút trước (T832).
      Và đây là nơi trục **dọc** của khối được nêu lại.
    */
    /*
      ❗❗ **CÚ NHẢY DỌC CỦA KHỐI BỊ GIỚI HẠN MỖI BIÊN PHA, và con số 24,5 m là
      lý do.**

      🐞 T832 nối hàng thủ cuối vào **chỗ quả bóng ở biên pha**, và quả bóng
      **dời chỗ tức thời** ở mỗi biên — một đường chuyền xong là bóng đã ở chỗ
      mới. Nên cả hàng thủ tụt theo trong **một** mốc, và **AC-38.10(c) của spec
      007 vỡ**: trợ lý lệch `25,07 m` so với trần `25` của chính AC.

      📊 **Và phép đo bác cả hai đường mà R85 đề ra.** Trần tốc độ riêng cho trợ
      lý (`× √2`) để con số **y hệt đến từng chữ số** — ở mẫu tệ nhất vận tốc
      trợ lý là **0,899 m/s**, tức tốc độ chưa bao giờ là thứ bó. Lý do đọc được
      từ 11 toạ độ của mẫu ấy: hàng thủ đi từ `~55` xuống `30,94` trong một mốc,
      còn trợ lý vẫn ở `55,46`. **Lệch lớn nhất BẰNG ĐÚNG cỡ cú nhảy**, nên nó
      xảy ra ở *thời điểm* nhảy — không trần tốc độ hay gia tốc nào chạm tới
      được. Làm trơn **đích** của trợ lý còn tệ hơn: nó cho anh ta đuổi **chậm
      hơn**.

      ✅ Thứ duy nhất chạm được là **không cho khối nhảy**. Giới hạn bước dọc mỗi
      biên pha ở `BUOC_DOC_MOI_PHA`, và hàng thủ thôi dời 24 m một mốc.
    */
    const lech = bong.x - bongDocCuaPha
    bongDocCuaPha +=
      Math.sign(lech) * Math.min(Math.abs(lech), BUOC_DOC_MOI_PHA)
    choDung = choDungCuaBong(mocCuaPha)

    for (const ben of ['nha', 'khach'] as const) {
      const goc = ben === 'nha' ? 0 : SO_O_DOI_HINH
      const gocDoiPhuong = ben === 'nha' ? SO_O_DOI_HINH : 0
      const lay = (tu: number) =>
        Array.from({ length: SO_O_DOI_HINH }, (_, k) => tu + k)

      const viTri = lay(goc).map((o) => ({ x: coHoc[o]!.x, y: coHoc[o]!.y }))
      const viTriDoiPhuong = lay(gocDoiPhuong).map((o) => ({
        x: coHoc[o]!.x,
        y: coHoc[o]!.y,
      }))
      /*
        Ô đối phương đang cầm bóng, quy về chỉ số **trong đội ấy** (0..10) —
        hoặc `-1`. `oCuaNguoiGiu` trả chỉ số trong bố cục 22 ô, nên phép trừ
        `gocDoiPhuong` là phép quy đổi, không phải một phép tính.
      */
      const oCamBongDoiPhuong =
        oGiuChuoi >= gocDoiPhuong && oGiuChuoi < gocDoiPhuong + SO_O_DOI_HINH
          ? oGiuChuoi - gocDoiPhuong
          : -1

      const bcDoi: BoiCanhDoi = {
        ben,
        choDung: lay(goc).map((o) => choDung[o] ?? { x: TAM_X, y: TAM_Y }),
        viTri,
        coMat: lay(goc).map((o) => (coMat[o] ?? 0) > 0),
        laThuMon: lay(goc).map((o) => thuMonCuaO[o] !== null),
        bong: bongHienTai,
        viTriDoiPhuong,
        coMatDoiPhuong: lay(gocDoiPhuong).map((o) => (coMat[o] ?? 0) > 0),
        oCamBongDoiPhuong,
        doiPhuongCamBong: pha.doi !== ben,
        hangThuDoiPhuong:
          ben === 'nha' ? capHangThu.khach : capHangThu.nha,
        phanUng: phanUngCua(ben, mocCuaPha),
      }

      const phanCong = phanMucDich(bcDoi)
      for (let k = 0; k < SO_O_DOI_HINH; k += 1) {
        const o = goc + k
        const cu = nguoi[o]!
        if (!nenChonLaiMucDich(mocCuaPha, cu.mocChonMucDich, true)) continue
        const pc = phanCong[k]!
        nguoi[o] = {
          ...cu,
          mucDich: pc.mucDich,
          mocChonMucDich: mocCuaPha,
          oDangKem: pc.oKem < 0 ? KHONG_AI_GIU : gocDoiPhuong + pc.oKem,
        }
      }
    }
  }

  for (let i = 0; i < cacPha.length; i += 1) {
    const pha = cacPha[i]!
    const truocKhiGhi = lo.soMocDaGhi
    const mocDauChuoi = mocDau + i * BUOC_MOI_CHUOI
    chiaVaiChoHaiDoi(pha, mocDauChuoi)

    /*
      ❗❗ **MỞ CỬA SỔ PHẢN ỨNG cho pha SAU, ngay tại đây** (T833, AC-40.4).

      Pha này kết thúc bằng `mat-bong` thì bên tổ chức nó (`pha.doi`) **vừa mất
      bóng**, và cửa sổ của họ mở ở **biên chuỗi** — `mocDauChuoi +
      BUOC_MOI_CHUOI` — đúng chỗ `plan.md` mục 9 chỉ. Kết cục của một pha do v6
      quyết **trước** khi pha ấy được diễn ra mốc, nên con số này biết được từ
      đây mà không cần nhìn về sau.

      ⚠️ **Lần rút lấy từ nguồn của `mocDauChuoi`, KHÔNG của biên chuỗi** — và
      đó là một lựa chọn có lý do, không một sự tiện tay. Biên chuỗi có thể nằm
      ở **phút sau** (một phút có đúng ba pha, nên biên thứ ba bắc qua ranh giới
      phút); một lần rút ở đó sẽ rơi vào một `nguonCuaMoc` mà phút sau dựng
      **lại từ đầu**, nên nó vừa **thoát khỏi** bộ đếm của `T821` vừa **trùng
      dãy** với lần rút của chính mốc ấy. Rút trên mốc đầu pha thì cả hai bệnh
      không có: mốc ấy luôn thuộc phút này, luôn được ghi, và nguồn của nó là
      **cùng một** đối tượng mà `thucTheTaiMoc` sẽ dùng — nên `soLanRut()` cộng
      đủ.

      📌 Đặt nó **trước** `dienChuoiRaMoc` cũng vì bộ đếm: `demRutTheoMoc` được
      đẩy ở lối ra của `thucTheTaiMoc`, nên một lần rút sau đó sẽ không được
      đếm vào mốc nào.
    */
    if (pha.kq.ketCuc === 'mat-bong') {
      matBong = {
        mocMatBong: mocDauChuoi + BUOC_MOI_CHUOI,
        ben: pha.doi,
        phanUng: phanUngMatBong(rngCuaMoc(mocDauChuoi)),
      }
    }

    const boCuc = boCucPha(pha.kq.ketCuc, pha.kq.cacHanhDong.length)
    dienChuoiRaMoc(
      pha,
      mocDauChuoi,
      lo,
      oCuaNguoiGiu(pha),
      coMat,
      (chiSoMoc, _phaCon, nguoiGiu) =>
        thucTheTaiMoc(pha, boCuc, chiSoMoc - mocDauChuoi, nguoiGiu, i, chiSoMoc),
      phaDay[i] ?? false,
    )

    /*
      Số lần rút dòng cơ học mà mỗi mốc vừa ghi đã tiêu — **ĐO, không đoán**
      (T821, **D164**). Trước task này dòng dưới là một hằng số viết tay, nên
      cổng dải là mã chết; nay nó là con số `thucTheTaiMoc` đếm được từ `rngMoc`.

      Hai mảng phải thẳng hàng **từng phần tử**, và điều ấy được **kiểm** chứ
      không được tin: `ghiMoc` (`loMoc.ts:109`) **ném lỗi** khi lô đầy thay vì
      lặng lẽ bỏ mốc, nên `soMocDaGhi` không bao giờ tụt lại sau bộ đếm. Nếu một
      ngày ai đó cho `dienChuoiRaMoc` ghi một mốc **không** đi qua
      `thucTheTaiMoc` thì hai con số lệch, và dòng này nói ra ngay — thay vì để
      một `?? 0` lặng lẽ dựng lại đúng cái hằng số mà T821 vừa xoá.
    */
    if (demRutTheoMoc.length !== lo.soMocDaGhi) {
      throw new Error(
        `bộ đếm có ${demRutTheoMoc.length} mốc, lô đã ghi ${lo.soMocDaGhi}`,
      )
    }

    for (let m = truocKhiGhi; m < lo.soMocDaGhi; m += 1) {
      const daRut = demRutTheoMoc[m]!
      if (daRut > RUT_MOI_MOC) {
        throw new Error(
          `mốc thứ ${m} tiêu ${daRut} lần rút, quá dải ${RUT_MOI_MOC}`,
        )
      }
      rutMoiMoc.push(daRut)
    }
  }

  return {
    tt: {
      tran: tranSau,
      maTran: ttVao.maTran,
      chiSoMoc: mocDau + BUOC_MOI_PHUT,
      coHoc,
      dieuKien: ttVao.dieuKien,
      mocDaGhiTruoc,
      nguoi,
      matBong,
    },
    lo,
    rutMoiMoc,
    cacPha,
  }
}

/**
 * Chạy hết trận ở chế độ liên tục.
 *
 * Chặn cứng `tongPhutTran + 2`, **dùng nguyên khuôn** `chayHetTran` của v6: một
 * vòng `for` có trần chứ không `while (!ketThuc)`, nên một lỗi trong điều kiện
 * dừng là một trận dài hơn hai phút, không phải một vòng lặp vô tận.
 *
 * KHÔNG giữ lô: lô là đầu ra của từng phút, và giữ cả trận là đúng hình dạng bộ
 * đệm 3,4 MB mà D119 đã loại. Ai cần lô thì gọi `buocPhutLienTuc` từng phút.
 */
export function chayHetTranLienTuc(tt: TrangThaiLienTuc): TrangThaiLienTuc {
  let hienTai = tt
  const chanCung = tongPhutTran(tt.tran) + 2
  for (let i = 0; i < chanCung && !hienTai.tran.ketThuc; i += 1) {
    hienTai = buocPhutLienTuc(hienTai).tt
  }
  return hienTai
}
