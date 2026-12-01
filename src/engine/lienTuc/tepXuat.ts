import type { CauHinhTran, TrangThaiTran } from '../tran'
import { tongPhutTran } from '../tran'
import { dieuKienTuMaTran, type DieuKienTran } from './dieuKien'
import { docMoc, KHONG_AI_GIU, type LoMoc } from './loMoc'
import { CAC_MUC_DICH, maMucDich, type MucDich } from './mucDich'
import {
  CHI_SO_BONG,
  CHI_SO_TRO_LY_1,
  CHI_SO_TRO_LY_2,
  CHI_SO_TRONG_TAI,
  SO_THUC_THE,
} from './moc'
import {
  buocPhutLienTuc,
  oCuaNguoiTrenSan,
  taoTranLienTuc,
  type TrangThaiLienTuc,
} from './tranLienTuc'
import { dungNhatKy, type DongNhatKy } from './nhatKy'
import { laTamDanhDau } from './vatLyBong'

/*
  ====================================================================
  TỆP XUẤT JSON (T740, AC-45.5 + AC-45.6, quyết định D125).
  ====================================================================

  Một tệp `.json` **thô** — không nén, không nhị phân — vì chính giá trị mà
  AC-45.5 đòi là "đọc được bằng công cụ thường": `jq`, `node -e`, một trình soạn
  thảo. Nén xuống 3 MB mà phải cài công cụ để mở là đổi đúng thứ AC muốn lấy
  một thứ AC không hỏi.

  **Năm khoá gốc**, và chỉ năm: `dinh_dang`, `khoi_dau`, `nhat_ky`, `moc`,
  `tinh_huong`.

  ⚠️ **HAI khối khung hình, hai hình dạng, và đó là quyết định đắt nhất của
  D125.**

    - `moc` — **mỏng**: 1 giây một khung, phủ **100%** trận, dạng **tuple** cộng
      một hàng tiêu đề. Dạng object cho cả trận đo được **23,0 MB thô**; tuple
      cộng hàng khoá chở **cùng lượng tin** mà rẻ hơn ~5 MB.
    - `tinh_huong` — **dày**: 0,5 giây một khung, chỉ ở những pha quan trọng, và
      **nguyên văn mục 15** của bản mô tả gốc: đúng bốn khoá `t`/`bong`/
      `cau_thu`/`su_kien`, `bong` 7 khoá, mỗi `cau_thu` 8 khoá.

  Chỉ giữ khối dày thì **chín AC cơ học chỉ gác được ~10%** thời lượng trận —
  đó là lý do khối mỏng tồn tại dù nó chiếm phần lớn kích thước.

  ⚠️ **Mã ngắn gán từ BẢN GHI, không từ thứ tự duyệt.** `A1…A16` theo đúng thứ
  tự `cacCauThu` của đội — một danh sách **không đổi** suốt trận. Gán theo thứ
  tự người **đang trên sân** thì một lượt thay người làm mọi mã sau đó trượt
  đi, và hai lần xuất cùng một mã trận ra hai tệp khác nhau.
*/

/** Phiên bản định dạng tệp xuất. Tăng khi hình dạng đổi, không khi nội dung đổi. */
export const PHIEN_BAN_TEP = 2

/** Số chữ số thập phân cho một con số **mét** trong tệp. */
export const SO_LE_MET = 2

/** Số chữ số thập phân cho một con số **độ** trong tệp. */
export const SO_LE_GOC = 1

/**
 * Enum **ĐÓNG** của `trang_thai`, đúng 14 giá trị của mục 15.
 *
 * ⚠️ **Hôm nay engine chỉ phát SÁU trong số đó**, và chỗ này nói thẳng điều
 * ấy thay vì để người đọc tự đếm: `dung_yen`, `di_bo`, `chay`, `nuoc_rut`,
 * `dan_bong`, `danh_dau`. Tám giá trị còn lại cần những thứ spec 007 **không
 * có**: `nhay`/`nga`/`tac_bong`/`bat_bong` cần pha tranh chấp và thủ môn (spec
 * 008), `giam_toc`/`quay_nguoi` cần một ngưỡng mà không AC nào nêu, `chuyen`/
 * `sut` là **hành động một khoảnh khắc** chứ không phải trạng thái của cả một
 * khung 0,5 giây.
 *
 * Enum vẫn liệt đủ 14 vì AC-45.5 đòi hình dạng **nguyên văn mục 15**; phép
 * kiểm canh "mọi giá trị phát ra đều thuộc enum", không canh "đủ 14 đều xuất
 * hiện" — một phép kiểm như thế sẽ ép tôi bịa ra tám trạng thái.
 */
export const CAC_TRANG_THAI = [
  'dung_yen',
  'di_bo',
  'chay',
  'nuoc_rut',
  'giam_toc',
  'quay_nguoi',
  'nhay',
  'nga',
  'dan_bong',
  'chuyen',
  'sut',
  'tac_bong',
  'danh_dau',
  'bat_bong',
] as const

export type TrangThaiNguoi = (typeof CAC_TRANG_THAI)[number]

/** Ngưỡng tốc độ chia bốn trạng thái di chuyển, m/s. */
export const NGUONG_DUNG_YEN = 0.3
export const NGUONG_DI_BO = 2
export const NGUONG_CHAY = 5.5

/** Mã ngắn của ba điểm trọng tài — không phải cầu thủ nên không mang A/B. */
export const MA_TRONG_TAI = ['REF', 'AR1', 'AR2'] as const

/** Tên các cột của quả bóng trong khối mỏng. */
export const KHOA_BONG = ['x', 'y', 'z', 'nguoi_giu'] as const

/** Tên các cột của **mỗi** ô người trong khối mỏng. */
export const KHOA_NGUOI = ['x', 'y', 'huong_nguoi'] as const

/**
 * Bảng tra **mã số → tên mục đích** của `dinh_dang.ma_muc_dich` (T848, AC-41.2).
 *
 * ❗❗ **CHIỀU NGƯỢC với `maMucDich`, và vì thế nó phải được SUY RA.**
 * `mucDich.ts` khai `maMucDich: Record<MucDich, number>` — **tên → mã**, vì đó
 * là chiều mà engine dùng khi ghi. Tệp xuất cần chiều kia: người đọc tệp thấy
 * số `2` và phải tra ra `kem-nguoi`. Viết tay bảng ngược là dựng **nguồn sự
 * thật thứ hai** cho cùng một danh mục — đúng cái mà chú thích của
 * `CAC_MUC_DICH` cấm bằng chữ: *"thêm một mục vào `maMucDich` mà quên mảng này
 * thì `tsc` KHÔNG đỏ"*. `Object.entries` thì không quên được.
 *
 * 📌 Khoá là **chuỗi** vì JSON không có khoá số: `JSON.stringify` biến mọi khoá
 * thành chuỗi, nên khai nó là `Record<string, …>` ngay ở đây là khai đúng thứ
 * sẽ nằm trong tệp, chứ không khai một thứ rồi ghi ra một thứ khác.
 */
export const BANG_MA_MUC_DICH: Readonly<Record<string, MucDich>> =
  Object.fromEntries(
    CAC_MUC_DICH.map((ten) => [String(maMucDich[ten]), ten]),
  )

export interface NguoiTrongTep {
  readonly ma: string
  readonly uuid: string
  readonly vai_tro: string
  readonly doi: 'nha' | 'khach'
}

export interface KhoiDau {
  readonly ma_tran: string
  readonly doi_nha: string
  readonly doi_khach: string
  readonly quan_so: number
  readonly thoi_luong_phut: number
  readonly thoi_tiet: DieuKienTran['thoiTiet']
  readonly gio_toc_do: number
  readonly gio_huong: number
  /** Bảng tra mã ngắn → uuid, đặt **một lần** cho cả tệp. */
  readonly nguoi: readonly NguoiTrongTep[]
  /** Thứ tự ô trong mỗi hàng của khối mỏng: 22 cầu thủ rồi ba trọng tài. */
  readonly o: readonly string[]
}

export interface KhoiMocMong {
  readonly khoa_bong: readonly string[]
  readonly khoa_nguoi: readonly string[]
  /**
   * Tên **22 cột mục đích**, nối **sau** khối 25 ô người (T848, D151).
   *
   * ❗❗ **Nó mang ĐÚNG 22 mã ngắn đầu của `khoi_dau.o`, và sự trùng lặp ấy là
   * CHỦ Ý.** `khoi_dau.o` có **25** ô — 22 cầu thủ rồi ba trọng tài — còn mục
   * đích chỉ có nghĩa cho 22 ô đầu. Chép lại đúng 22 tên ấy ở đây tốn ~150
   * byte một tệp và mua hai thứ:
   *
   * - Cột thứ `k` **ánh xạ về cùng ô** với `khoi_dau.o[k]`, nên hai bảng không
   *   thể lệch nhau — chúng dẫn từ **một** lời gọi `maCuaO`.
   * - `tepXuat.test.ts` ràng `khoa_muc_dich === khoi_dau.o.slice(0, 22)`, nên
   *   một **lệch một bậc** ở chỗ nối cột làm phép kiểm đỏ. Không có bảng này
   *   thì 22 cột là 22 số **không ai đối chiếu được với gì**.
   *
   * ❗❗ **NHƯNG BẢNG NÀY KHÔNG NÓI ĐƯỢC *"CỘT THỨ `k` THUỘC AI"* Ở MỌI MỐC, VÀ
   * CHỖ ẤY LÀ MỘT LỖ CÓ TỪ SPEC 007 — `T848` KHÔNG tạo ra nó và KHÔNG sửa được
   * nó** (soát đối kháng 2026-12-01, **R84**).
   *
   * `doiHinhTrenSan` (`tran.ts:505`) dựng danh sách bằng `continue` + `push`,
   * nên mảng **DỒN LẠI** khi một người rời sân: sau một thẻ đỏ cho ô viên thứ
   * `k`, ô `k` nhận người của ô viên `k+1`, và `maCuaO` để trống **ô CUỐI** của
   * đội ấy (`new Array(25).fill('')` rồi điền theo `oCuaNguoiTrenSan`) — **không
   * phải** ô của người bị đuổi. Mà `khoi_dau.o` là **một ảnh chụp LÚC HẾT TRẬN**
   * cho cả tệp. Hệ quả: với mọi mốc **trước** thẻ đỏ, nhãn của những ô sau ô
   * viên ấy **lệch một bậc**.
   *
   * 📌 **Điều ấy đúng với `khoa_nguoi` y như với `khoa_muc_dich`** — nó là một
   * tính chất của `khoi_dau.o`, không của 22 cột mới. 22 cột mục đích chỉ **thừa
   * hưởng** nó, và chúng vẫn ánh xạ **đúng cùng ô** với ba cột `x`/`y`/`huong`
   * của ô ấy, nên không có một lớp sai mới nào. Sửa gốc là đổi `khoi_dau.o`
   * thành một bảng **theo thời gian** — một thay đổi hợp đồng của spec 007, cần
   * task riêng.
   */
  readonly khoa_muc_dich: readonly string[]
  /**
   * Mỗi hàng: `[t, ...bóng, ...từng ô người, ...22 mã mục đích]`.
   *
   * Độ dài là một **mệnh đề kiểm được**: `1 + 4 + 25×3 + 22 =` **102**.
   */
  readonly hang: readonly (readonly number[])[]
}

export interface BongTrongKhung {
  readonly x: number
  readonly y: number
  readonly z: number
  readonly vx: number
  readonly vy: number
  readonly vz: number
  readonly nguoi_giu: string | null
}

export interface CauThuTrongKhung {
  readonly id: string
  readonly x: number
  readonly y: number
  readonly huong_nguoi: number
  readonly toc_do: number
  readonly trang_thai: TrangThaiNguoi
  /** Hành động tức thời — **chưa có từ vựng nào trong engine**, xem ghi chú. */
  readonly hanh_dong: string | null
  /**
   * Mục đích, dạng **chuỗi**, của khung dày — còn `null`, và `T849` điền nó.
   *
   * 🐞 **Chú thích cũ ở đây nói SAI hai lần, sửa ở T848:** nó khai mục đích là
   * *"**US-40** của spec 009"* và *"người dùng đã chốt **tám** loại trở lên"*.
   * `spec.md` chốt **US-41** (mục đích là của người **không cầm bóng**; US-40
   * là hình khối đội), và danh mục thật ở `mucDich.ts` có **SÁU** mã — bốn mục
   * đích sân cộng hai của thủ môn.
   *
   * 📌 **Và danh mục ấy nay TỒN TẠI, nên trường này `null` vì một lý do khác
   * hẳn:** khối **mỏng** đã mang mục đích ở **mọi mốc** từ T848 (`khoa_muc_dich`,
   * 22 cột mã số) — tức **AC-41.2 đã đạt**. Trường này là dạng **chuỗi** của
   * cùng thông tin cho khung dày, và nó đợi `T849`, vốn **buộc** phải đi cùng
   * `hanh_dong` (AC-41.8) và từ vựng hành động của `T844`/`T845`.
   */
  readonly muc_dich: string | null
}

export interface KhungDay {
  readonly t: number
  readonly bong: BongTrongKhung
  readonly cau_thu: readonly CauThuTrongKhung[]
  readonly su_kien: string | null
}

export interface TinhHuongDay {
  readonly phut: number
  readonly khung: readonly KhungDay[]
}

export interface TepXuat {
  readonly dinh_dang: {
    readonly phien_ban: number
    readonly don_vi_do_dai: 'met'
    readonly don_vi_thoi_gian: 'giay'
    readonly goc_toa_do: string
    /**
     * Bảng tra **mã số → tên mục đích** cho 22 cột của khối mỏng (T848).
     *
     * 📌 Nó ở `dinh_dang` chứ ở `khoi_dau` vì nó là một thuộc tính của **định
     * dạng tệp**, không của trận: hai trận khác nhau có cùng bảng này, và
     * `PHIEN_BAN_TEP` là thứ đổi khi bảng đổi.
     */
    readonly ma_muc_dich: Readonly<Record<string, MucDich>>
  }
  readonly khoi_dau: KhoiDau
  readonly nhat_ky: readonly DongNhatKy[]
  readonly moc: KhoiMocMong
  readonly tinh_huong: readonly TinhHuongDay[]
}

/** Làm tròn về `soLe` chữ số thập phân, và **không** để lại `-0`. */
function tron(x: number, soLe: number): number {
  const he = 10 ** soLe
  const ra = Math.round(x * he) / he
  return ra === 0 ? 0 : ra
}

/**
 * Mã ngắn của từng cầu thủ, gán từ **danh sách đăng ký** của mỗi đội.
 *
 * `cacCauThu` không đổi suốt trận — thay người và thẻ đỏ chỉ đổi `trenSan` —
 * nên mã của một người là **một hằng số của trận**. Đó là điều làm hai lần xuất
 * cùng mã trận ra hai tệp giống nhau từng byte.
 */
export function maNganCuaNguoi(tran: TrangThaiTran): ReadonlyMap<string, string> {
  const ra = new Map<string, string>()
  const cacBen = [
    ['A', tran.ben.nha],
    ['B', tran.ben.khach],
  ] as const
  for (const [chu, ben] of cacBen) {
    ben.cacCauThu.forEach((c, i) => ra.set(c.id, `${chu}${i + 1}`))
  }
  return ra
}

/** Trạng thái của một người, từ tốc độ và vai trò của anh ta ở mốc này. */
export function trangThaiCuaNguoi(
  tocDo: number,
  laNguoiGiuBong: boolean,
  zBong: number,
): TrangThaiNguoi {
  if (laNguoiGiuBong && laTamDanhDau(zBong)) return 'danh_dau'
  if (laNguoiGiuBong) return 'dan_bong'
  if (tocDo < NGUONG_DUNG_YEN) return 'dung_yen'
  if (tocDo < NGUONG_DI_BO) return 'di_bo'
  if (tocDo < NGUONG_CHAY) return 'chay'
  return 'nuoc_rut'
}

/** Bảng tra mã ngắn cho cả 25 ô: 22 cầu thủ rồi ba trọng tài. */
function maCuaO(
  tran: TrangThaiTran,
  maNgan: ReadonlyMap<string, string>,
): readonly string[] {
  const oCuaNguoi = oCuaNguoiTrenSan(tran)
  const ra: string[] = new Array<string>(SO_THUC_THE - 1).fill('')
  for (const [id, o] of oCuaNguoi) ra[o] = maNgan.get(id) ?? id
  ra[CHI_SO_TRONG_TAI] = MA_TRONG_TAI[0]
  ra[CHI_SO_TRO_LY_1] = MA_TRONG_TAI[1]
  ra[CHI_SO_TRO_LY_2] = MA_TRONG_TAI[2]
  return ra
}

/** Một lô mốc, thành các hàng tuple của khối mỏng. */
function hangCuaLo(lo: LoMoc, chiSoMocDau: number): readonly number[][] {
  const ra: number[][] = []
  for (let i = 0; i < lo.soMocDaGhi; i += 1) {
    const m = docMoc(lo, i)
    const b = m.cacThucThe[CHI_SO_BONG]!
    const hang: number[] = [
      tron((m.chiSoMoc - chiSoMocDau) * 0.5, 1),
      tron(b.x, SO_LE_MET),
      tron(b.y, SO_LE_MET),
      tron(b.z, SO_LE_MET),
      m.nguoiGiu === KHONG_AI_GIU ? -1 : m.nguoiGiu,
    ]
    for (let o = 0; o < CHI_SO_BONG; o += 1) {
      const t = m.cacThucThe[o]!
      hang.push(tron(t.x, SO_LE_MET), tron(t.y, SO_LE_MET), tron(t.huong, SO_LE_GOC))
    }
    /*
      22 mã mục đích, nối **sau** cả khối 25 ô (T848, **D151**).

      ❗ **Không làm tròn, không đổi đơn vị:** đây là **mã**, không phải một số
      đo. `tron` ở đây sẽ là một phép vô nghĩa đi kèm một rủi ro — nó biến mã
      thành `number` qua một đường có `-0`.

      📌 **Nối SAU chứ không chen vào `khoa_nguoi`**, và lý lẽ ở `D151`: khoá
      thứ tư của `KHOA_NGUOI` sẽ cấp mã mục đích cho **ba trọng tài** — 19.320 ô
      mang một giá trị không tra được về danh mục nào, trong chính tệp mà
      AC-45.6 dùng làm **nguồn đo** — và còn đắt hơn 38.624 byte.
    */
    for (const md of m.cacMucDich) hang.push(md)
    ra.push(hang)
  }
  return ra
}

/** Một khung **dày**, đúng hình dạng mục 15. */
function khungDayCuaMoc(
  lo: LoMoc,
  i: number,
  maO: readonly string[],
): KhungDay {
  const m = docMoc(lo, i)
  const b = m.cacThucThe[CHI_SO_BONG]!
  const cauThu: CauThuTrongKhung[] = []
  for (let o = 0; o < CHI_SO_TRONG_TAI; o += 1) {
    const t = m.cacThucThe[o]!
    if (t.coMat === 0) continue
    const tocDo = Math.hypot(t.vx, t.vy)
    cauThu.push({
      id: maO[o] ?? `?${o}`,
      x: tron(t.x, SO_LE_MET),
      y: tron(t.y, SO_LE_MET),
      huong_nguoi: tron(t.huong, SO_LE_GOC),
      toc_do: tron(tocDo, SO_LE_MET),
      trang_thai: trangThaiCuaNguoi(tocDo, o === m.nguoiGiu, b.z),
      /*
        ⚠️ Hai khoá này có mặt vì mục 15 đòi **tám** khoá, và chúng mang `null`
        vì engine **chưa có** thứ để điền **ở dạng này**:
          - `hanh_dong` ("dao_chan", "tac_bong"…) cần một từ vựng hành động mà
            spec 007 không dựng — `LoaiHanhDong` chỉ có bốn giá trị, và chúng là
            **đường bóng**, không phải động tác. `T844`/`T845` dựng từ vựng ấy.
          - `muc_dich` là **US-41** của spec 009 — danh mục **SÁU** mã ở
            `mucDich.ts`, không "tám loại trở lên". 🐞 Hai chữ ấy ("US-40" và
            "tám") là **chú thích sai**, sửa ở `T848`.

        📌 **Khối MỎNG đã mang mục đích ở mọi mốc từ `T848`** (`khoa_muc_dich`,
        22 cột mã số) — nên AC-41.2 **không** đợi hai khoá này. `T849` điền dạng
        chuỗi cho khung dày, và nó đợi `hanh_dong` vì `AC-41.8` buộc hai khoá
        đi cùng một task.

        Điền bừa một chuỗi vào đây là nói dối trong một tệp mà AC-45.6 dùng làm
        **nguồn đo**.
      */
      hanh_dong: null,
      muc_dich: null,
    })
  }
  return {
    t: tron(m.chiSoMoc * 0.5, 1),
    bong: {
      x: tron(b.x, SO_LE_MET),
      y: tron(b.y, SO_LE_MET),
      z: tron(b.z, SO_LE_MET),
      vx: tron(b.vx, SO_LE_MET),
      vy: tron(b.vy, SO_LE_MET),
      vz: tron(b.vz, SO_LE_MET),
      nguoi_giu: m.nguoiGiu === KHONG_AI_GIU ? null : (maO[m.nguoiGiu] ?? null),
    },
    cau_thu: cauThu,
    su_kien: null,
  }
}

/**
 * Những đoạn mốc **dày** của một lô: các mốc liền nhau cách đúng **một** bước.
 *
 * Đọc độ dày **từ chính lô** thay vì hỏi lại `cacPhaDay`: lô là thứ sẽ nằm
 * trong tệp, nên nếu hai bên lệch nhau thì bên đúng là lô. Một nguồn, không hai.
 */
export function cacDoanDay(lo: LoMoc): readonly (readonly number[])[] {
  const ra: number[][] = []
  let dang: number[] = []
  for (let i = 1; i < lo.soMocDaGhi; i += 1) {
    const buoc = docMoc(lo, i).chiSoMoc - docMoc(lo, i - 1).chiSoMoc
    if (buoc === 1) {
      if (dang.length === 0) dang.push(i - 1)
      dang.push(i)
    } else if (dang.length > 0) {
      ra.push(dang)
      dang = []
    }
  }
  if (dang.length > 0) ra.push(dang)
  return ra
}

/**
 * Dựng tệp xuất của **cả một trận**, từ mã trận.
 *
 * Hàm **thuần**: cùng cấu hình ra cùng tệp, từng byte. Nó tự chạy trận chứ
 * không nhận một trạng thái đang chạy — một trạng thái giữa chừng không dựng
 * lại được phần trận đã trôi qua, mà khối mỏng đòi **100%** trận.
 */
export function dungTepXuat(cauHinh: CauHinhTran): TepXuat {
  let lt: TrangThaiLienTuc = taoTranLienTuc({
    ...cauHinh,
    cheDoMoPhong: 'lien-tuc',
  })
  const chiSoMocDau = lt.chiSoMoc
  const maNgan = maNganCuaNguoi(lt.tran)
  const hang: number[][] = []
  const tinhHuong: TinhHuongDay[] = []

  for (let p = 0; p < tongPhutTran(lt.tran) + 2 && !lt.tran.ketThuc; p += 1) {
    const phut = buocPhutLienTuc(lt)
    const maO = maCuaO(phut.tt.tran, maNgan)
    hang.push(...hangCuaLo(phut.lo, chiSoMocDau))
    for (const doan of cacDoanDay(phut.lo)) {
      tinhHuong.push({
        phut: phut.tt.tran.phut,
        khung: doan.map((i) => khungDayCuaMoc(phut.lo, i, maO)),
      })
    }
    lt = phut.tt
  }

  const dieuKien = dieuKienTuMaTran(cauHinh.maTran)
  /*
    Một ảnh chụp **duy nhất** của bảng ô, dùng cho **cả** `khoi_dau.o` và
    `moc.khoa_muc_dich` — nên hai bảng ấy không thể lệch nhau, dù `maCuaO` đọc
    `trenSan` vốn đổi theo thay người và thẻ đỏ.
  */
  const oCuoiTran = maCuaO(lt.tran, maNgan)
  return {
    dinh_dang: {
      phien_ban: PHIEN_BAN_TEP,
      don_vi_do_dai: 'met',
      don_vi_thoi_gian: 'giay',
      goc_toa_do: 'goc san phia doi nha, x doc theo chieu dai, y theo chieu rong',
      ma_muc_dich: BANG_MA_MUC_DICH,
    },
    khoi_dau: {
      ma_tran: cauHinh.maTran,
      /*
        `BenTran` giữ `teamId` chứ không giữ tên đội: tên sống ở lớp dữ liệu
        đội, và engine không đọc nó. Tệp mang **id**, và người đọc tệp tra tên
        ở đâu họ muốn — đó cũng là lý do P1 tái lập được từ mã trận mà không
        cần biết đội tên gì.
      */
      doi_nha: lt.tran.ben.nha.teamId,
      doi_khach: lt.tran.ben.khach.teamId,
      quan_so: lt.tran.quanSo,
      thoi_luong_phut: tongPhutTran(lt.tran),
      thoi_tiet: dieuKien.thoiTiet,
      gio_toc_do: tron(dieuKien.tocDoGio, SO_LE_MET),
      gio_huong: tron(dieuKien.huongGio, SO_LE_GOC),
      nguoi: bangNguoi(lt.tran, maNgan),
      o: oCuoiTran,
    },
    /*
      ⚠️ **Nhật ký dựng từ `ungVien`, KHÔNG từ `dongSuKien` — đó là cả nghĩa
      của chữ "không cắt".** `dongSuKien` chạy thêm `chonSuKien`, phép chọn mật
      độ giữ 60–100 dòng cho **màn hình đọc được**; một tệp dùng làm **nguồn
      đo** (AC-45.6) không có lý do gì phải chịu phép cắt ấy.

      Phép đổi `UngVienSuKien` → `SuKien` nằm **ở đây** chứ không trong
      `nhatKy.ts`: module ấy bị cấm biết tới hai cái tên này, và chính lệnh cấm
      giữ nó là một bộ dịch thuần, không bao giờ thành một bộ lọc thứ hai.
    */
    nhat_ky: dungNhatKy(
      lt.tran.ungVien.map((uv) => uv.suKien),
      maNgan,
    ),
    moc: {
      khoa_bong: KHOA_BONG,
      khoa_nguoi: KHOA_NGUOI,
      khoa_muc_dich: oCuoiTran.slice(0, CHI_SO_TRONG_TAI),
      hang,
    },
    tinh_huong: tinhHuong,
  }
}

function bangNguoi(
  tran: TrangThaiTran,
  maNgan: ReadonlyMap<string, string>,
): readonly NguoiTrongTep[] {
  const ra: NguoiTrongTep[] = []
  for (const [doi, ben] of [
    ['nha', tran.ben.nha],
    ['khach', tran.ben.khach],
  ] as const) {
    for (const c of ben.cacCauThu) {
      ra.push({
        ma: maNgan.get(c.id) ?? c.id,
        uuid: c.id,
        vai_tro: c.positions.join('/'),
        doi,
      })
    }
  }
  return ra
}

/*
  ====================================================================
  CHUỖI CỦA TỆP, VÀ SỐ BYTE THẬT CỦA NÓ (T744, T745, AC-45.11).
  ====================================================================

  Hai hàm thuần, đặt ở **engine** chứ không ở `services`, vì
  `boundaries.test.ts` chặn `tepXuat.test.ts` import `../../services` — và
  AC-45.11 đòi phép kiểm **đo kích thước thật**, nên phép đo phải với tới được
  từ chính file test của tệp. Khi `T743` dựng `xuatTranService.ts`, nó
  **import lại** hai hàm này chứ không viết bản thứ hai.

  ⚠️ **ĐƠN VỊ: `byteLength`, KHÔNG phải `length`.** Chuỗi JSON ở đây mang tên
  người Việt có dấu, và mỗi ký tự có dấu chiếm **2–3 byte** UTF-8. Đo bằng
  `chuoi.length` là đếm **mã đơn vị UTF-16** và sẽ báo thiếu — đúng loại sai số
  đủ để một tệp vượt ngưỡng mà phép kiểm vẫn xanh.
*/

/**
 * Chuỗi JSON của tệp xuất — **một** bản duy nhất của phép tuần tự hoá.
 *
 * Không `JSON.stringify(tep, null, 2)`: xuống dòng và thụt lề cho một tệp
 * 4,5 MB là thêm hàng trăm nghìn byte mà `jq` và `node -e` không cần. AC-45.5
 * đòi "đọc được bằng công cụ thường", không đòi đọc được bằng mắt trần.
 */
export function chuoiTep(tep: TepXuat): string {
  return JSON.stringify(tep)
}

/**
 * Số **byte** của một chuỗi khi ghi ra tệp UTF-8.
 *
 * `TextEncoder` có kiểu sẵn nhờ `lib: ["ES2022","DOM","DOM.Iterable"]` trong
 * `tsconfig.json`; không cần `@types/node`.
 */
export function soByteCuaChuoi(chuoi: string): number {
  return new TextEncoder().encode(chuoi).byteLength
}
