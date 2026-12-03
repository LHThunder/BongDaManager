import { describe, expect, it } from 'vitest'
import type { PositionId } from '../../domain/types'
import { DAI_SAN, RONG_SAN, TAM_X, TAM_Y, trongSan } from '../hinhHocSan'
import {
  BAN_KINH_TRANH,
  SAN_GIAN_NGUOI,
  hangThuCuoiNgoaiThuMon,
  MOT_PHAN_BA_SAN,
  type Diem,
} from './coHoc'
import { choDungDoiHinhMet, GIAN_TRONG_VUNG } from './viTriMet'
import type { BenSan } from '../hinhHocSan'
import {
  hinhKhoi,
  type BoiCanhKhoi,
  type PhanUngMatBong,
} from './khoiDoiHinh'
/*
  📌 **Vì sao `hangThuCuoiNgoaiThuMon(...)!` có dấu `!` ở mọi lời gọi dưới đây.**
  Hàm ấy trả `number | undefined` (T825): `undefined` là **câu trả lời** cho một
  đội không còn ai, và mỗi nơi gọi tự chọn đường lui. Mọi đội hình mẫu trong
  file này có **đủ 11 ô**, nên nhánh ấy không bao giờ được chạm ở đây — và `!`
  nói ra điều đó thay vì che nó bằng một `?? 0` lặng lẽ, vì một `0` đi vào
  `hangThuDoiPhuong` sẽ làm phép kẹp việt vị kẹp về vạch vôi.
  ⚠️ Chính chỗ này là bằng chứng chữ ký của T825 **đã bắt được** một cái gì:
  bản nháp của file này dựng trong một sandbox có hàm giả trả `number`, nên nó
  biên dịch được ở đó và **đỏ sáu chỗ** khi gặp hàm thật.
*/
import {
  CAC_MUC_DICH,
  dichTheoMucDich,
  HE_SO_CO_KHOI,
  kepSauHangThu,
  LE_SAU_HANG_THU,
  maMucDich,
  MUC_DICH_THU_MON,
  phanMucDich,
  SO_NGUOI_MOT_VAI,
  SO_O_DOI_HINH,
  tamDoiHinh,
  type BoiCanhDoi,
  type BoiCanhNguoi,
  type MucDich,
  type PhanCongMucDich,
} from './mucDich'

/*
  Bộ kiểm của `mucDich.ts` — ba giai đoạn, cùng thứ tự với file sản phẩm.

  ⚠️ **Mọi phép đo ở đây là SỐ HỌC, không phải mô phỏng.** File này không gọi
  `chayTran`, không đọc mã trận, không chạm `tranLienTuc.ts` — nên nó không thể
  dời một vị trí nào, và bảng vân tay 10 mã cùng 11 tỉ lệ nợ cơ học của lát 0
  không có đường nào đổi được.

  💰 **Giá, đo trong `vitest` 2.1.4 trên máy rảnh (CPU 1–16%), ba lượt:** `tests
  325–334 ms`, cả file `804–879 ms`. Hai `it` chiếm gần hết: phép quét *"không
  bao giờ vượt hàng thủ"* **232 ms** (22.720 mẫu) và phép quét `trongSan`
  **81 ms** (9.000 mẫu). 37 `it` còn lại dưới 1 ms mỗi cái. ⚠️ Con số này **đo
  trong `vitest`**, không `vite-node` — cùng mã, hai công cụ lệch 1,66 lần
  (104,48 ms so với 173,38 ms ở nền trận liên tục), nên công cụ đo là **một
  phần của con số**.
*/

// ---------------------------------------------------------------------------
// Dụng cụ dựng bối cảnh — một chỗ, để 20 phép kiểm không có 20 đội hình khác
// nhau rồi tranh nhau giải thích vì sao con số lệch.
// ---------------------------------------------------------------------------

/** Sơ đồ 4-4-2 theo thứ tự `doiHinhTrenSan`: ô 0 là thủ môn. */
const SO_DO_4_4_2 = [
  'GK',
  'DL',
  'DC',
  'DC',
  'DR',
  'ML',
  'MC',
  'MC',
  'MR',
  'ST',
  'ST',
] as const

/**
 * Sơ đồ 4-5-1 — **sơ đồ mà luật một-người-một-khoảng-trống thật sự bị dùng**.
 *
 * 🐞 Với 4-4-2 luật ấy **không ràng gì**: ba ứng viên cao nhất là hai `ST`
 * (`y = 29` và `39`) và một `ML` (`y = 14,96`), đôi một cách nhau ít nhất
 * `GIAN_TRONG_VUNG`, nên trần ba người chạm trước. Phép kiểm vì thế **xanh mà
 * không đo gì** — đã bơm ca ngược và nó **không đỏ**. Với 4-5-1 thì một `ST`
 * đứng một mình ở dải 3 (`y = 34`) và **ba** `MC` dải 2 (`y = 24 / 34 / 44`),
 * nên hai ứng viên bị luật lan **loại thật**.
 */
const SO_DO_4_5_1 = [
  'GK',
  'DL',
  'DC',
  'DC',
  'DR',
  'ML',
  'MC',
  'MC',
  'MC',
  'MR',
  'ST',
] as const

function choDungMau(
  ben: 'nha' | 'khach',
  soDo: readonly PositionId[] = SO_DO_4_4_2,
): readonly Diem[] {
  return choDungDoiHinhMet([...soDo], ben)
}

function doiMau(ben: 'nha' | 'khach'): Partial<BoiCanhDoi> {
  const cho = choDungMau(ben)
  return {
    ben,
    choDung: cho,
    viTri: cho,
    coMat: cho.map(() => true),
    laThuMon: cho.map((_, o) => o === 0),
  }
}

/**
 * Bối cảnh đội **nhà**, với đội khách đứng đúng sơ đồ của họ.
 *
 * `doiPhuongCamBong` mặc định `true` vì đó là nhánh có cả ba vai phòng ngự —
 * nhánh tấn công được gọi riêng ở từng phép kiểm cần nó.
 */
/** Bối cảnh khối mặc định cho các phép kiểm mục đích — không bóng, đầu trận. */
function bcKhoi(ben: BenSan, bong: Diem): BoiCanhKhoi {
  return { ben, bong, coBong: false, phut: 0, tongPhut: 95, hieuSoBanThang: 0 }
}

function bcDoiMau(sua: Partial<BoiCanhDoi> = {}): BoiCanhDoi {
  const nha = doiMau('nha')
  const khach = choDungMau('khach')
  return {
    ...(nha as BoiCanhDoi),
    bong: { x: TAM_X, y: TAM_Y },
    viTriDoiPhuong: khach,
    coMatDoiPhuong: khach.map(() => true),
    oCamBongDoiPhuong: 6,
    doiPhuongCamBong: true,
    hangThuDoiPhuong: hangThuCuoiNgoaiThuMon(khach, 'khach')!,
    /*
      `null` mặc định — **không** ở trong một cửa sổ phản ứng (T833). Phép kiểm
      nào cần một nhánh thì truyền `phanUng` qua `sua`, nên mọi `it` cũ giữ đúng
      nghĩa cũ.
    */
    phanUng: null,
    ...sua,
  }
}

/** Bối cảnh **một người**, lấy đúng từ bối cảnh đội để hai bên không trôi. */
function bcNguoiMau(sua: Partial<BoiCanhNguoi> = {}): BoiCanhNguoi {
  const bc = bcDoiMau()
  return {
    ben: 'nha',
    // Ô 9 là một tiền đạo: người duy nhất mà cả bốn vai sân đều có nghĩa.
    choDung: bc.choDung[9]!,
    bong: bc.bong,
    tamKhoi: tamDoiHinh(bc.choDung, bc.coMat),
    /*
      Hộp khối **dẫn từ chính `hinhKhoi`**, không dựng tay (**T832**). Một hộp
      gõ tay ở đây là một chỗ để phép kẹp dọc của `dichTheoMucDich` thử một hộp
      mà engine không bao giờ phát.
    */
    khoi: hinhKhoi(bcKhoi('nha', bc.bong)),
    hangThuDoiPhuong: bc.hangThuDoiPhuong,
    nguoiBiKem: bc.viTriDoiPhuong[6]!,
    ...sua,
  }
}

const BON_MUC_DICH_SAN: readonly MucDich[] = [
  'giu-vi-tri',
  'chay-cho-sau-lung',
  'kem-nguoi',
  'lui-ve-giu-khoi',
]

function goc(tu: Diem, den: Diem): number {
  return (Math.atan2(den.y - tu.y, den.x - tu.x) * 180) / Math.PI
}

function lechGoc(a: number, b: number): number {
  const d = Math.abs(a - b) % 360
  return d > 180 ? 360 - d : d
}

// ===========================================================================
// GIAI ĐOẠN A (T824) — danh mục đóng, cộng bảng mã
// ===========================================================================

describe('giai đoạn A — danh mục mục đích và bảng mã', () => {
  it('⚠️ CHỐNG RỖNG: có đúng sáu mục đích, và `CAC_MUC_DICH` suy từ `maMucDich`', () => {
    expect(CAC_MUC_DICH.length).toBe(6)
    expect([...CAC_MUC_DICH].sort()).toEqual(
      Object.keys(maMucDich).sort(),
    )
  })

  it('sáu mã đôi một khác nhau', () => {
    const cac = CAC_MUC_DICH.map((m) => maMucDich[m])
    expect(new Set(cac).size).toBe(6)
  })

  it('mọi mã nằm trong 0..5 và là số nguyên — `oMucDich` là `Int8Array`', () => {
    for (const m of CAC_MUC_DICH) {
      const ma = maMucDich[m]
      expect(Number.isInteger(ma)).toBe(true)
      expect(ma).toBeGreaterThanOrEqual(0)
      expect(ma).toBeLessThanOrEqual(5)
    }
  })

  /*
    📌 **D175, và đây là phép kiểm quan trọng nhất của giai đoạn A.**

    Hai đường cùng ghi số 0 mà không ai quyết định gì: `oMucDich` là
    `Int8Array` (ô chưa ghi đọc ra 0) và nhánh `dienPha.ts` không có
    `thucTheCuaMoc` ghi 0 cho cả 22 ô. Nếu `giu-vi-tri` không phải mã 0 thì mọi
    ô khuyết trong tệp xuất khai một mục đích mà **không ai đã chọn** — và
    không gì đỏ, vì đó là một số hợp lệ.
  */
  it('`giu-vi-tri` đúng bằng 0 (D175)', () => {
    expect(maMucDich['giu-vi-tri']).toBe(0)
  })

  it('hai mục đích thủ môn nằm trong danh mục và không trùng nhau', () => {
    expect(MUC_DICH_THU_MON.length).toBe(2)
    for (const m of MUC_DICH_THU_MON) expect(CAC_MUC_DICH).toContain(m)
    expect(new Set(MUC_DICH_THU_MON).size).toBe(2)
  })

  /*
    🧪 **Ca ngược của giai đoạn A KHÔNG chạy được lúc chạy — nó là lỗi BIÊN
    DỊCH, nên nó được thử bằng tay một lần và ghi lại ở đây.**

    2026-11-30: xoá dòng `'kem-nguoi': 2` khỏi `maMucDich` rồi `npx tsc
    --noEmit` cho:

        src/engine/lienTuc/mucDich.ts(…): error TS2741: Property
        '"kem-nguoi"' is missing in type '{ "giu-vi-tri": number; … }' but
        required in type 'Record<MucDich, number>'.

    Thêm một mục vào `MucDich` mà quên `maMucDich` cho **cùng** lỗi ấy. Đó là
    cổng mà `tasks.md` T824 đòi, và nó có thật.
  */
  /*
    🐞 **Một bản nháp của khối này có một phép kiểm TRÙNG NGÔN, không bao giờ
    đỏ được:** nó so `Object.keys(maMucDich).length` với `CAC_MUC_DICH.length`,
    mà `CAC_MUC_DICH` **chính là** `Object.keys(maMucDich)`. Lượt thẩm đối
    kháng chứng minh bằng cách xoá dòng `'kem-nguoi': 2` — bốn phép kiểm khác
    đỏ, còn phép kiểm ấy **vẫn xanh**. Nó đã bị gỡ: cái nó định canh (danh mục
    và bảng mã không lệch nhau) do `Record<MucDich, number>` canh ở tầng **kiểu**
    — thiếu một mục là lỗi **biên dịch**, và `it` dưới đây ghim đúng điều ấy.
  */
  it('danh mục đóng SÁU giá trị, và mã 0 là `giu-vi-tri` (D175)', () => {
    expect(CAC_MUC_DICH).toHaveLength(6)
    expect(new Set(Object.values(maMucDich)).size).toBe(6)
    expect(maMucDich['giu-vi-tri']).toBe(0)
    for (const m of CAC_MUC_DICH) {
      expect(maMucDich[m], m).toBeGreaterThanOrEqual(0)
      expect(maMucDich[m], m).toBeLessThanOrEqual(5)
    }
  })
})

// ===========================================================================
// GIAI ĐOẠN B (T826) — một mục đích thành một điểm đích
// ===========================================================================

describe('giai đoạn B — đích theo mục đích', () => {
  /*
    ❗ **Phép kiểm trung tâm của AC-41.4.** Hôm nay 22 vectơ dịch chuyển song
    song **tuyệt đối** — `viTriMet.ts` chứng minh bằng đại số: với một hệ số
    `p` duy nhất thì `Δđích_i = p · Δbóng` với **mọi** `i`. Nên *"ít nhất hai
    nhóm hướng cách nhau trên 90°"* đang là **0%**, và đây là chỗ con số ấy đổi.
  */
  it('bốn mục đích sân ở CÙNG một bối cảnh cho bốn đích khác nhau', () => {
    const bc = bcNguoiMau()
    const dich = BON_MUC_DICH_SAN.map((m) => dichTheoMucDich(m, bc))
    const khoa = new Set(dich.map((d) => `${d.x.toFixed(4)};${d.y.toFixed(4)}`))
    expect(khoa.size).toBe(4)
  })

  /*
    ❗ **Đây là vế hình thức của AC-41.4**, và nó lấy **đúng** ngưỡng mà AC viết:
    *"ít nhất hai nhóm hướng cách nhau trên 90°"*, nhóm là một tập vectơ lệch
    nhau dưới 45°. Không lấy *"cả sáu cặp trên 45°"* — đó là một ngưỡng tôi tự
    đặt, và nó **sai**: hai mục đích đều *đi về phía sân mình* (`kem-nguoi` và
    `lui-ve-giu-khoi`) **phải** gần nhau về hướng, đó là nghĩa của chúng.

    📐 Đo ở bối cảnh ô 6 (`MC`, chỗ đứng `62,25 ; 29,00`), bóng ở `40 ; 20`:

    | mục đích | đích | vectơ | dài | góc |
    |---|---|---|---|---|
    | `giu-vi-tri` | 56,69 ; 26,75 | −5,56 ; −2,25 | 6,00 m | −157,98° |
    | `chay-cho-sau-lung` | 73,25 ; 29,00 | +11,00 ; 0,00 | 11,00 m | 0,00° |
    | `kem-nguoi` | 39,65 ; 29,00 | −22,60 ; 0,00 | 22,60 m | 180,00° |  ← T864
    | `lui-ve-giu-khoi` | 53,86 ; 30,00 | −8,39 ; +1,00 | 8,45 m | 173,20° |

    ⚠️ Dòng `kem-nguoi` **nêu lại ở T864**: lệch đi `BAN_KINH_TRANH = 2,0` →
    `SAN_GIAN_NGUOI = 3,1`, nên đích lùi thêm 1,1 m. **Góc không đổi** —
    `kem-nguoi` chỉ dời theo trục `x` — nên mệnh đề của AC-41.4 không dính.

    Ba cặp trên 90°: `157,98` · `180,00` · `173,20`. Hôm nay con số ấy là **0%**
    vì 22 vectơ song song **tuyệt đối** (`viTriMet.ts` chứng minh bằng đại số,
    không bằng phép đo).
  */
  it('bốn đích cho ÍT NHẤT HAI nhóm hướng cách nhau trên 90° (AC-41.4)', () => {
    const bc = bcNguoiMau({ choDung: choDungMau('nha')[6]!, bong: { x: 40, y: 20 } })
    const huong = BON_MUC_DICH_SAN.map((m) =>
      goc(bc.choDung, dichTheoMucDich(m, bc)),
    )
    let caoNhat = 0
    for (let i = 0; i < huong.length; i += 1) {
      for (let j = i + 1; j < huong.length; j += 1) {
        caoNhat = Math.max(caoNhat, lechGoc(huong[i]!, huong[j]!))
      }
    }
    expect(caoNhat).toBeGreaterThan(90)
  })

  /*
    ⚠️ **Và phép kiểm ĐỐI của nó, vì nó ghi lại một giới hạn thật của thiết
    kế.** Với người **đã** ở bên kia hàng thủ đối phương (chỗ đứng sơ đồ của
    `ST` là `88,50` còn hàng thủ ở `74,25`), ba trong bốn đích **trùng `x`** ở
    `73,25` và bốn hướng co về trong **4,69°**.

    📌 Đó **không** phải một lỗi: với một người việt vị, trên trục dọc có **đúng
    một** chỗ hợp lệ để nhắm. Nên AC-41.4 **không** đạt được từ bốn lựa chọn của
    **một** người — nó là tính chất của **phép phân công trên 22 người**, và
    `phanMucDich` mới là nơi trả nó. Ghi phép kiểm này lại để không ai *"sửa"*
    chỗ đó bằng cách nới phép kẹp việt vị và làm AC-41.7 vỡ lần nữa.
  */
  it('người đã việt vị thì ba đích trùng đường việt vị — một chỗ hợp lệ duy nhất', () => {
    const bc = bcNguoiMau()
    const xs = (['giu-vi-tri', 'chay-cho-sau-lung', 'lui-ve-giu-khoi'] as const).map(
      (m) => dichTheoMucDich(m, bc).x,
    )
    expect(bc.choDung.x).toBeGreaterThan(bc.hangThuDoiPhuong)
    /*
      ❗❗ **VIẾT LẠI ngày 2026-12-02 (T832): ba đích nay trùng ở `min` của HAI
      phép kẹp, không ở đường việt vị.**

      `kepDocTrongKhoi` kẹp thành phần dọc vào trong hộp khối, và ở bối cảnh mẫu
      **nó là phép kẹp chặt hơn**: mép trước hộp ở `71,9` m còn đường việt vị trừ
      lề ở `73,25`. Mệnh đề của `it` này — *"với một người việt vị, trên trục dọc
      có **đúng một** chỗ hợp lệ để nhắm"* — **vẫn đúng từng chữ**; thứ đổi là
      *chỗ* ấy ở đâu, và nó phải được **tính** chứ ghim.

      ⚠️ **Và nó được tính từ chính `bc.khoi`, không từ một con số gõ tay**, nên
      ngày `DAI_KHOI_DOC` hay `LUI_TAM_KHOI` đổi thì phép kiểm đi theo chứ không
      đỏ giả.
    */
    const mepTruoc = bc.khoi.tamDoc + bc.khoi.daiDoc / 2
    const chiMotCho = Math.min(bc.hangThuDoiPhuong - LE_SAU_HANG_THU, mepTruoc)
    expect(mepTruoc).toBeLessThan(bc.hangThuDoiPhuong - LE_SAU_HANG_THU)
    for (const x of xs) {
      expect(x).toBeCloseTo(chiMotCho, 12)
    }
    // Và chúng vẫn là ba ĐIỂM khác nhau: `y` của chúng không trùng.
    const ys = (['giu-vi-tri', 'chay-cho-sau-lung', 'lui-ve-giu-khoi'] as const).map(
      (m) => dichTheoMucDich(m, bc).y,
    )
    expect(new Set(ys.map((y) => y.toFixed(6))).size).toBe(3)
  })

  /*
    ❗ **Cơ chế duy nhất trả AC-41.7 — 99,6% xuống dưới 20%.** Quét một dải
    hàng thủ rộng hơn cả sân và cả hai bên, vì phép kẹp phải đúng kể cả khi
    hàng thủ đối phương dâng tới vạch vôi nhà mình.
  */
  it('`chay-cho-sau-lung` KHÔNG BAO GIỜ vượt hàng thủ cuối đối phương', () => {
    let mau = 0
    let vuot = 0
    for (const ben of ['nha', 'khach'] as const) {
      const chieu = ben === 'nha' ? 1 : -1
      for (let hangThu = 0; hangThu <= DAI_SAN; hangThu += 1.5) {
        for (let yCho = 0; yCho <= RONG_SAN; yCho += 7) {
          for (let xCho = 0; xCho <= DAI_SAN; xCho += 7) {
            const d = dichTheoMucDich('chay-cho-sau-lung', {
              ...bcNguoiMau(),
              ben,
              choDung: { x: xCho, y: yCho },
              hangThuDoiPhuong: hangThu,
            })
            mau += 1
            if ((d.x - hangThu) * chieu > 0) vuot += 1
            expect(trongSan(d.x, d.y)).toBe(true)
          }
        }
      }
    }
    expect(mau).toBeGreaterThan(5000)
    expect(vuot).toBe(0)
  })

  /*
    🧪 **CA NGƯỢC — bơm được, và nó phải đỏ.** Đích "ngây thơ" của một pha chạy
    chỗ (chỗ đứng cộng 25 m về phía trước, không kẹp) **vượt** hàng thủ trong
    phần lớn mẫu. Nếu phép kiểm trên xanh với cả cái này thì nó không đo gì.
  */
  it('ca ngược: đích KHÔNG qua `kepSauHangThu` thì vượt hàng thủ thật', () => {
    const hangThu = 70
    let vuot = 0
    let mau = 0
    for (let xCho = 40; xCho <= 90; xCho += 1) {
      const ngayTho = { x: xCho + 25, y: TAM_Y }
      mau += 1
      if (ngayTho.x > hangThu) vuot += 1
    }
    expect(vuot).toBeGreaterThan(mau / 2)
    // Và cùng những chỗ đứng ấy, qua phép kẹp thì không một mẫu nào vượt.
    for (let xCho = 40; xCho <= 90; xCho += 1) {
      const d = dichTheoMucDich('chay-cho-sau-lung', {
        ...bcNguoiMau(),
        choDung: { x: xCho, y: TAM_Y },
        hangThuDoiPhuong: hangThu,
      })
      expect(d.x).toBeLessThanOrEqual(hangThu)
    }
  })

  it('`kepSauHangThu` để nguyên điểm đã ở phía sân mình, và luỹ đẳng', () => {
    const an = { x: 40, y: 20 }
    expect(kepSauHangThu(an, 70, 'nha')).toEqual(an)
    const bi = { x: 90, y: 20 }
    const mot = kepSauHangThu(bi, 70, 'nha')
    expect(mot.x).toBeCloseTo(70 - LE_SAU_HANG_THU, 12)
    expect(kepSauHangThu(mot, 70, 'nha')).toEqual(mot)
    // Khách tấn công về `x` nhỏ, nên phép kẹp lật chiều.
    expect(kepSauHangThu({ x: 10, y: 20 }, 35, 'khach').x).toBeCloseTo(
      35 + LE_SAU_HANG_THU,
      12,
    )
  })

  /*
    ⚠️ Lời gọi **DUY NHẤT** buộc **T825** đi trước T826: định nghĩa *"người cuối
    ngoài thủ môn"* phải sống ở **một** chỗ, nếu không AC-41.7 **báo đạt ở bộ đo
    mà sai trên sân**.
  */
  it('phép kẹp dùng ĐÚNG `hangThuCuoiNgoaiThuMon` của T825, không bản chép tay', () => {
    const khach = choDungMau('khach')
    const hangThu = hangThuCuoiNgoaiThuMon(khach, 'khach')!
    const xs = [...khach].map((d) => d.x).sort((a, b) => b - a)
    // Thứ HAI từ khung thành của họ, không phải thủ môn.
    expect(hangThu).toBeCloseTo(xs[1]!, 12)
    const bc = { ...bcNguoiMau(), hangThuDoiPhuong: hangThu }
    const d = dichTheoMucDich('chay-cho-sau-lung', bc)
    /*
      ❗ **VIẾT LẠI (T832):** đích là `min` của hai phép kẹp — việt vị và hộp
      khối. Mệnh đề mà `it` này canh là *"phép kẹp dùng ĐÚNG
      `hangThuCuoiNgoaiThuMon`, không một bản chép tay"*, và nó vẫn được canh
      nguyên vẹn bởi `expect(hangThu).toBeCloseTo(xs[1]!, 12)` ngay trên.
    */
    expect(d.x).toBeCloseTo(
      Math.min(
        hangThu - LE_SAU_HANG_THU,
        bc.khoi.tamDoc + bc.khoi.daiDoc / 2,
      ),
      12,
    )
  })

  it('MỌI mục đích cho đích `trongSan`, kể cả ở bối cảnh cực đoan', () => {
    const cucDoan: readonly Diem[] = [
      { x: -50, y: -50 },
      { x: DAI_SAN + 50, y: RONG_SAN + 50 },
      { x: 0, y: 0 },
      { x: DAI_SAN, y: RONG_SAN },
      { x: TAM_X, y: TAM_Y },
    ]
    let mau = 0
    for (const ben of ['nha', 'khach'] as const) {
      for (const bong of cucDoan) {
        for (const choDung of cucDoan) {
          for (const nguoiBiKem of [...cucDoan, null]) {
            for (const hangThuDoiPhuong of [-20, 0, TAM_X, DAI_SAN, DAI_SAN + 20]) {
              for (const m of CAC_MUC_DICH) {
                const d = dichTheoMucDich(m, {
                  ben,
                  choDung,
                  bong,
                  tamKhoi: choDung,
                  khoi: hinhKhoi(bcKhoi(ben, bong)),
                  hangThuDoiPhuong,
                  nguoiBiKem,
                })
                expect(trongSan(d.x, d.y)).toBe(true)
                expect(Number.isFinite(d.x) && Number.isFinite(d.y)).toBe(true)
                mau += 1
              }
            }
          }
        }
      }
    }
    expect(mau).toBe(9000)
  })

  it('`kem-nguoi` đứng phía khung thành NHÀ so với người bị kèm, đúng `SAN_GIAN_NGUOI`', () => {
    const bc = bcNguoiMau()
    const d = dichTheoMucDich('kem-nguoi', bc)
    expect(d.x).toBeCloseTo(bc.nguoiBiKem!.x - SAN_GIAN_NGUOI, 12)
    expect(d.y).toBeCloseTo(bc.nguoiBiKem!.y, 12)
    // Khách lật chiều.
    const dk = dichTheoMucDich('kem-nguoi', { ...bc, ben: 'khach' })
    expect(dk.x).toBeCloseTo(bc.nguoiBiKem!.x + SAN_GIAN_NGUOI, 12)
  })

  /*
    ❗❗ **TÍNH CHẤT, không con số — và nó là cả nội dung của T864 (D184).**

    Bản trước lấy lệch `BAN_KINH_TRANH = 2,0` m với lý lẽ *"đúng khoảng mà
    `tachChen` muốn giữ"*. **T860 làm câu ấy sai** khi nâng sàn giãn **2,0 →
    3,1** (D179), và không một phép kiểm nào đỏ — vì cả hai bên của mọi khẳng
    định đều viết lại **cùng một ký hiệu** `BAN_KINH_TRANH`. Đo được cái giá
    khi `T829` phát `kem-nguoi`: AC-49.6 đếm **1,765%** số cặp không phân biệt
    được trên sa bàn, cổng là **1%** và dây bẫy **0,2%**; `d` trung vị của cặp
    xấu là **2,296 m**, dồn ngay trên 2,0.

    Nên phép kiểm này **không** viết lại hằng của hàm; nó so hai hằng **khác
    tầng** — đích của `kem-nguoi` với sàn của `tachChen` — và đòi đích **không
    nằm trong** sàn. Ngày ai nâng sàn lần nữa mà quên hàm này, nó đỏ.
  */
  it('⚠️ và lệch của `kem-nguoi` KHÔNG BAO GIỜ nằm trong sàn của `tachChen`', () => {
    for (const ben of ['nha', 'khach'] as const) {
      const bc = bcNguoiMau({ ben })
      const d = dichTheoMucDich('kem-nguoi', bc)
      const lech = Math.hypot(d.x - bc.nguoiBiKem!.x, d.y - bc.nguoiBiKem!.y)
      expect(lech, `bên ${ben}`).toBeGreaterThanOrEqual(SAN_GIAN_NGUOI - 1e-12)
    }
    /*
      📌 Và nó **bằng** sàn, không lớn hơn: `tachChen` chỉ ra tay khi
      `d < SAN_GIAN_NGUOI`, nên đúng sàn là lệch **nhỏ nhất** mà hai lớp không
      đánh nhau — phép kèm **chặt nhất** còn hợp lệ. Một lệch lớn hơn là một
      phép kèm lỏng hơn mà không ai đòi.
    */
    const bc = bcNguoiMau()
    const d = dichTheoMucDich('kem-nguoi', bc)
    expect(
      Math.hypot(d.x - bc.nguoiBiKem!.x, d.y - bc.nguoiBiKem!.y),
    ).toBeCloseTo(SAN_GIAN_NGUOI, 12)
    // ⚠️ CA NGƯỢC: hằng cũ KHÔNG còn thoả tính chất trên, nên nó có răng.
    expect(BAN_KINH_TRANH).toBeLessThan(SAN_GIAN_NGUOI)
  })

  it('`kem-nguoi` không có đối tượng thì ép quả bóng, không ném', () => {
    const bc = bcNguoiMau({ nguoiBiKem: null })
    const d = dichTheoMucDich('kem-nguoi', bc)
    expect(d.x).toBeCloseTo(bc.bong.x - SAN_GIAN_NGUOI, 12)
    expect(d.y).toBeCloseTo(bc.bong.y, 12)
  })

  /*
    ⚠️ Phép co khối là một phép **đồng dạng**, nên nó không được biến hai chỗ
    đứng khác nhau thành một đích — đúng lời hứa của T814. Một phép "mọi người
    về tâm khối" vỡ ngay chỗ này.
  */
  it('`lui-ve-giu-khoi` co khối mà KHÔNG dồn hai người vào một đích', () => {
    const bc = bcDoiMau()
    const tamKhoi = tamDoiHinh(bc.choDung, bc.coMat)
    const dich = bc.choDung.map((choDung) =>
      dichTheoMucDich('lui-ve-giu-khoi', { ...bcNguoiMau(), choDung, tamKhoi }),
    )
    const khoa = new Set(dich.map((d) => `${d.x.toFixed(6)};${d.y.toFixed(6)}`))
    expect(khoa.size).toBe(SO_O_DOI_HINH)
    // Hai người cùng vùng (hai `DC`, ô 2 và 3) còn cách nhau trên `BAN_KINH_TRANH`.
    const gan = Math.hypot(dich[2]!.x - dich[3]!.x, dich[2]!.y - dich[3]!.y)
    expect(gan).toBeGreaterThan(BAN_KINH_TRANH)
    expect(gan).toBeCloseTo(GIAN_TRONG_VUNG * HE_SO_CO_KHOI, 10)
  })

  it('hai mục đích thủ môn nằm trong một phần ba sân nhà (AC-30.7 spec 005)', () => {
    for (const ben of ['nha', 'khach'] as const) {
      for (const bong of [
        { x: 0, y: 0 },
        { x: TAM_X, y: TAM_Y },
        { x: DAI_SAN, y: RONG_SAN },
      ]) {
        for (const m of MUC_DICH_THU_MON) {
          const d = dichTheoMucDich(m, { ...bcNguoiMau(), ben, bong })
          if (ben === 'nha') expect(d.x).toBeLessThanOrEqual(MOT_PHAN_BA_SAN)
          else expect(d.x).toBeGreaterThanOrEqual(DAI_SAN - MOT_PHAN_BA_SAN)
        }
      }
    }
  })

  it('hai mục đích thủ môn KHÁC chỗ nhau, không phải hai biến thể một điểm', () => {
    const bc = bcNguoiMau({ bong: { x: 80, y: 20 } })
    const a = dichTheoMucDich('giu-khung', bc)
    const b = dichTheoMucDich('bo-tro-hang-thu', bc)
    expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(GIAN_TRONG_VUNG)
  })
})

// ===========================================================================
// GIAI ĐOẠN C (T827) — phân công cấp đội
// ===========================================================================

/** Có hai người nào cùng kèm một đối thủ không. */
function coKemTrung(pc: readonly PhanCongMucDich[]): boolean {
  const da = new Set<number>()
  for (const p of pc) {
    if (p.mucDich !== 'kem-nguoi') continue
    if (da.has(p.oKem)) return true
    da.add(p.oKem)
  }
  return false
}

/**
 * Có hai người chạy chỗ nào cùng một khoảng trống không.
 *
 * *"Một khoảng trống"* = một dải ngang rộng `GIAN_TRONG_VUNG` — đúng con số mà
 * `choDungDoiHinhMet` dùng để hai người cùng vùng không đứng chung một điểm.
 */
function coKhoangTrongTrung(
  pc: readonly PhanCongMucDich[],
  choDung: readonly Diem[],
): boolean {
  const ys: number[] = []
  for (let o = 0; o < pc.length; o += 1) {
    if (pc[o]!.mucDich !== 'chay-cho-sau-lung') continue
    const y = choDung[o]!.y
    if (ys.some((z) => Math.abs(z - y) < GIAN_TRONG_VUNG)) return true
    ys.push(y)
  }
  return false
}

describe('giai đoạn C — phân công cấp đội', () => {
  it('trả đúng 11 phần tử, mỗi ô đúng MỘT mục đích thuộc danh mục (AC-41.1)', () => {
    const pc = phanMucDich(bcDoiMau())
    expect(pc.length).toBe(SO_O_DOI_HINH)
    for (const p of pc) expect(CAC_MUC_DICH).toContain(p.mucDich)
  })

  it('NÉM khi một mảng khác 11 ô — một ô khuyết là một mốc khuyết', () => {
    const goc = bcDoiMau()
    const cat = <T,>(a: readonly T[]) => a.slice(0, 10)
    expect(() => phanMucDich({ ...goc, choDung: cat(goc.choDung) })).toThrow(
      /11/,
    )
    expect(() => phanMucDich({ ...goc, viTri: cat(goc.viTri) })).toThrow(/11/)
    expect(() => phanMucDich({ ...goc, coMat: cat(goc.coMat) })).toThrow(/11/)
    expect(() =>
      phanMucDich({ ...goc, laThuMon: cat(goc.laThuMon) }),
    ).toThrow(/11/)
    expect(() =>
      phanMucDich({ ...goc, viTriDoiPhuong: cat(goc.viTriDoiPhuong) }),
    ).toThrow(/11/)
    expect(() =>
      phanMucDich({ ...goc, coMatDoiPhuong: cat(goc.coMatDoiPhuong) }),
    ).toThrow(/11/)
    // 12 ô cũng ném: một ô thừa là một ô không có chỗ trong lô mốc.
    expect(() =>
      phanMucDich({ ...goc, coMat: [...goc.coMat, true] }),
    ).toThrow(/11/)
  })

  /* **R73** — tất định tới từng phần tử, không chỉ "trông giống nhau". */
  it('gọi hai lần cùng đầu vào cho ĐÚNG từng phần tử (R73)', () => {
    for (const doiPhuongCamBong of [true, false]) {
      const bc = bcDoiMau({ doiPhuongCamBong })
      expect(phanMucDich(bc)).toEqual(phanMucDich(bc))
    }
  })

  /*
    ⚠️ **KHÔNG TIÊU MỘT LẦN RÚT NÀO** — và phép kiểm này đo điều ấy chứ không
    tin chữ ký. `tasks.md` T827 nói thẳng; `plan.md` mục 5 lại liệt `rng` trong
    `BoiCanhDoi`. Một lần rút ở đây đổi `hatGiongMoc` của mọi mốc sau nó, tức
    đổi **dòng sự kiện** của mọi trận đã lưu (P1/P2).
  */
  it('không gọi `Math.random` một lần nào, ở cả hai nhánh', () => {
    const that = Math.random
    let dem = 0
    Math.random = () => {
      dem += 1
      return that()
    }
    try {
      for (const doiPhuongCamBong of [true, false]) {
        const bc = bcDoiMau({ doiPhuongCamBong })
        const pc = phanMucDich(bc)
        for (let o = 0; o < pc.length; o += 1) {
          dichTheoMucDich(pc[o]!.mucDich, {
            ben: bc.ben,
            choDung: bc.choDung[o]!,
            bong: bc.bong,
            tamKhoi: tamDoiHinh(bc.choDung, bc.coMat),
            khoi: hinhKhoi(bcKhoi(bc.ben, bc.bong)),
            hangThuDoiPhuong: bc.hangThuDoiPhuong,
            nguoiBiKem:
              pc[o]!.oKem >= 0 ? bc.viTriDoiPhuong[pc[o]!.oKem]! : null,
          })
        }
      }
    } finally {
      Math.random = that
    }
    expect(dem).toBe(0)
  })

  /*
    ❗ **AC-41.14, và nó đúng theo CẤU TRÚC chứ không theo một tỉ lệ đo được:**
    người có mặt gần người cầm bóng nhất được chia vai **trước mọi ai khác**.
  */
  it('đối phương cầm bóng ⇒ người gần nhất nhận `kem-nguoi` nhắm ĐÚNG người ấy', () => {
    for (const oCam of [0, 3, 6, 9, 10]) {
      const bc = bcDoiMau({ oCamBongDoiPhuong: oCam })
      const pc = phanMucDich(bc)
      const kem = pc.filter((p) => p.mucDich === 'kem-nguoi')
      expect(kem.length).toBeGreaterThanOrEqual(1)
      expect(kem.map((p) => p.oKem)).toContain(oCam)

      // Và người kèm anh ta đúng là người CÓ MẶT gần nhất, không phải thủ môn.
      const nguoiKem = pc.findIndex(
        (p) => p.mucDich === 'kem-nguoi' && p.oKem === oCam,
      )
      const nham = bc.viTriDoiPhuong[oCam]!
      const d = (o: number) =>
        Math.hypot(bc.viTri[o]!.x - nham.x, bc.viTri[o]!.y - nham.y)
      for (let o = 0; o < SO_O_DOI_HINH; o += 1) {
        if (!bc.coMat[o] || bc.laThuMon[o]) continue
        expect(d(nguoiKem)).toBeLessThanOrEqual(d(o) + 1e-9)
      }
    }
  })

  it('bóng đang bay (không ai cầm) vẫn có người kèm — nhắm đối thủ gần bóng nhất', () => {
    const bc = bcDoiMau({ oCamBongDoiPhuong: -1, bong: { x: 70, y: 50 } })
    const pc = phanMucDich(bc)
    const kem = pc.filter((p) => p.mucDich === 'kem-nguoi')
    expect(kem.length).toBeGreaterThanOrEqual(1)
    const ganBong = [...bc.viTriDoiPhuong]
      .map((d, o) => ({ o, d: Math.hypot(d.x - 70, d.y - 50) }))
      .sort((a, b) => a.d - b.d)[0]!.o
    expect(kem.map((p) => p.oKem)).toContain(ganBong)
  })

  it('KHÔNG hai người cùng kèm một đối thủ, trên mọi ô cầm bóng', () => {
    for (let oCam = 0; oCam < SO_O_DOI_HINH; oCam += 1) {
      for (const bong of [
        { x: TAM_X, y: TAM_Y },
        { x: 20, y: 5 },
        { x: 95, y: 60 },
      ]) {
        const pc = phanMucDich(bcDoiMau({ oCamBongDoiPhuong: oCam, bong }))
        expect(coKemTrung(pc)).toBe(false)
        expect(pc.filter((p) => p.mucDich === 'kem-nguoi').length).toBeLessThanOrEqual(
          SO_NGUOI_MOT_VAI,
        )
      }
    }
  })

  /* 🧪 **CA NGƯỢC** — dụng cụ đo phải đỏ được, không chỉ xanh được. */
  it('ca ngược: hai người kèm cùng một đối thủ thì `coKemTrung` ĐỎ', () => {
    const bay: readonly PhanCongMucDich[] = [
      { mucDich: 'kem-nguoi', oKem: 6 },
      { mucDich: 'kem-nguoi', oKem: 6 },
    ]
    expect(coKemTrung(bay)).toBe(true)
  })

  it('CHỈ MỘT người đi vào một khoảng trống', () => {
    for (const soDo of [SO_DO_4_4_2, SO_DO_4_5_1]) {
      for (const hangThu of [60, 75, 90, 100]) {
        const cho = choDungMau('nha', soDo)
        const bc = bcDoiMau({
          choDung: cho,
          viTri: cho,
          doiPhuongCamBong: false,
          hangThuDoiPhuong: hangThu,
        })
        const pc = phanMucDich(bc)
        expect(coKhoangTrongTrung(pc, bc.choDung)).toBe(false)
        const chay = pc.filter((p) => p.mucDich === 'chay-cho-sau-lung')
        expect(chay.length).toBeGreaterThanOrEqual(1)
        expect(chay.length).toBeLessThanOrEqual(SO_NGUOI_MOT_VAI)

        // Và hai đích chạy chỗ cách nhau ít nhất `GIAN_TRONG_VUNG` theo `y`.
        const ys: number[] = []
        for (let o = 0; o < pc.length; o += 1) {
          if (pc[o]!.mucDich !== 'chay-cho-sau-lung') continue
          const d = dichTheoMucDich('chay-cho-sau-lung', {
            ...bcNguoiMau(),
            choDung: bc.choDung[o]!,
            hangThuDoiPhuong: hangThu,
          })
          for (const z of ys) {
            expect(Math.abs(z - d.y)).toBeGreaterThanOrEqual(GIAN_TRONG_VUNG)
          }
          ys.push(d.y)
        }
      }
    }
  })

  /*
    ⚠️ **Phép kiểm chống-xanh-rỗng của luật lan.** Một phép kiểm bảo đảm *"chỉ
    một người một khoảng trống"* mà luật ấy chưa bao giờ loại ai thì nó đang
    khẳng định cái trần ba người, không khẳng định luật. Với 4-5-1 nó loại
    **đúng hai** ứng viên: `MC` ở `y = 24` (cách `ML` 9,04 m) và `MC` ở
    `y = 34` (trùng lan với `ST`).
  */
  it('⚠️ CHỐNG RỖNG: luật lan THẬT SỰ loại người, không chỉ đứng cạnh cái trần', () => {
    const cho = choDungMau('nha', SO_DO_4_5_1)
    const bc = bcDoiMau({
      choDung: cho,
      viTri: cho,
      doiPhuongCamBong: false,
      hangThuDoiPhuong: 90,
    })
    const chay = phanMucDich(bc)
      .map((p, o) => ({ o, m: p.mucDich }))
      .filter((v) => v.m === 'chay-cho-sau-lung')
      .map((v) => v.o)
    // `ST` (ô 10), `ML` (ô 5), `MC` cuối (ô 8) — không phải ba ô đầu theo thứ tự.
    expect(chay).toEqual([5, 8, 10])
    expect(cho[6]!.y).toBeCloseTo(24, 6)
    expect(cho[7]!.y).toBeCloseTo(34, 6)
    expect(chay).not.toContain(6)
    expect(chay).not.toContain(7)
  })

  /* 🧪 **CA NGƯỢC** cho bảo đảm khoảng trống. */
  it('ca ngược: hai người chạy chỗ cùng một dải thì `coKhoangTrongTrung` ĐỎ', () => {
    const cho: readonly Diem[] = [
      { x: 80, y: 34 },
      { x: 80, y: 36 },
    ]
    const bay: readonly PhanCongMucDich[] = [
      { mucDich: 'chay-cho-sau-lung', oKem: -1 },
      { mucDich: 'chay-cho-sau-lung', oKem: -1 },
    ]
    expect(coKhoangTrongTrung(bay, cho)).toBe(true)
  })

  /*
    ❗ **Trường hợp biên thẻ đỏ** (`spec.md` mục 6): *"mục đích PHẢI phân lại
    cho số người còn lại; PHẢI KHÔNG có hai người cùng kèm một đối thủ, và
    AC-41.14 PHẢI vẫn đúng"*.

    ⚠️ Ô của người bị thẻ đỏ **vẫn tồn tại** trong bố cục 26 ô — `coMat` mới là
    thứ nói anh ta còn trên sân. Nên đội hình vẫn **11 ô** và hàm **không ném**:
    hai câu *"ném khi khác 11 ô"* và *"phân lại cho số người còn lại"* cùng đúng
    được, nhưng **chỉ khi** `BoiCanhDoi` mang `coMat`.
  */
  it('thẻ đỏ: ô vắng mặt giữ mã 0 và không bao giờ nhận một vai nào', () => {
    for (const oDo of [1, 5, 9, 10]) {
      for (const doiPhuongCamBong of [true, false]) {
        const goc = bcDoiMau({ doiPhuongCamBong })
        const bc: BoiCanhDoi = {
          ...goc,
          coMat: goc.coMat.map((c, o) => (o === oDo ? false : c)),
        }
        const pc = phanMucDich(bc)
        expect(pc.length).toBe(SO_O_DOI_HINH)
        expect(pc[oDo]!.mucDich).toBe('giu-vi-tri')
        expect(maMucDich[pc[oDo]!.mucDich]).toBe(0)
        expect(pc[oDo]!.oKem).toBe(-1)
        expect(coKemTrung(pc)).toBe(false)
        if (doiPhuongCamBong) {
          expect(
            pc.some(
              (p) =>
                p.mucDich === 'kem-nguoi' && p.oKem === bc.oCamBongDoiPhuong,
            ),
          ).toBe(true)
        }
      }
    }
  })

  it('đội còn 9 người vẫn phân được, và AC-41.14 vẫn đúng', () => {
    const goc = bcDoiMau()
    const bc: BoiCanhDoi = {
      ...goc,
      coMat: goc.coMat.map((c, o) => (o === 4 || o === 8 ? false : c)),
    }
    const pc = phanMucDich(bc)
    expect(pc[4]!.mucDich).toBe('giu-vi-tri')
    expect(pc[8]!.mucDich).toBe('giu-vi-tri')
    expect(
      pc.some(
        (p) => p.mucDich === 'kem-nguoi' && p.oKem === bc.oCamBongDoiPhuong,
      ),
    ).toBe(true)
  })

  it('thủ môn nhận mục đích thủ môn, và CHỈ thủ môn nhận chúng', () => {
    for (const doiPhuongCamBong of [true, false]) {
      const pc = phanMucDich(bcDoiMau({ doiPhuongCamBong }))
      expect(pc[0]!.mucDich).toBe(
        doiPhuongCamBong ? 'giu-khung' : 'bo-tro-hang-thu',
      )
      for (let o = 1; o < SO_O_DOI_HINH; o += 1) {
        expect(MUC_DICH_THU_MON).not.toContain(pc[o]!.mucDich)
      }
    }
  })

  it('thủ môn bị thẻ đỏ: không ô nào nhận mục đích thủ môn, và không ném', () => {
    const goc = bcDoiMau()
    const pc = phanMucDich({
      ...goc,
      coMat: goc.coMat.map((c, o) => (o === 0 ? false : c)),
    })
    for (const p of pc) expect(MUC_DICH_THU_MON).not.toContain(p.mucDich)
    expect(pc[0]!.mucDich).toBe('giu-vi-tri')
  })

  /*
    ❗ **AC-41.3 theo cấu trúc, không theo tỉ lệ:** hôm nay số mục đích cùng
    diễn ra trên sân là **1**, ở 100% số mốc. Hai đội hợp lại, mỗi mốc, phải cho
    **từ 3 trở lên** — và đây là chỗ con số ấy đổi. Mốc bóng bay cũng tính, vì
    `doiPhuongCamBong` đọc bên của **pha**, không đọc ai đang chạm bóng.
  */
  it('hai đội hợp lại cho TỪ 3 mục đích khác nhau trở lên, ở mọi bối cảnh thử', () => {
    for (const oCam of [0, 4, 6, -1]) {
      for (const bong of [
        { x: TAM_X, y: TAM_Y },
        { x: 15, y: 10 },
        { x: 92, y: 58 },
      ]) {
        const nha = phanMucDich(
          bcDoiMau({ bong, oCamBongDoiPhuong: oCam, doiPhuongCamBong: true }),
        )
        const khachGoc = doiMau('khach')
        const khach = phanMucDich({
          ...(khachGoc as BoiCanhDoi),
          bong,
          viTriDoiPhuong: choDungMau('nha'),
          coMatDoiPhuong: choDungMau('nha').map(() => true),
          oCamBongDoiPhuong: -1,
          doiPhuongCamBong: false,
          hangThuDoiPhuong: hangThuCuoiNgoaiThuMon(choDungMau('nha'), 'nha')!,
        })
        const tap = new Set(
          [...nha, ...khach].map((p) => maMucDich[p.mucDich]),
        )
        expect(tap.size).toBeGreaterThanOrEqual(3)
        /*
          ❗ **CỔNG CHỐNG MỘT VAI BIẾN MẤT — và nó lấp một lỗ đã được chứng
          minh bằng cách bơm.** Lượt thẩm đối kháng thay
          `ra[o]!.mucDich = 'lui-ve-giu-khoi'` thành `'giu-vi-tri'`, tức xoá
          **hoàn toàn** vai của **6 trong 11** người bên phòng ngự — và
          **39/39 phép kiểm vẫn xanh**. Lý do: ba khẳng định liên quan đều là
          `toBeGreaterThanOrEqual(1)` hay `toBeLessThanOrEqual(...)`, nên
          không cái nào đòi một vai **có mặt**.

          `lui-ve-giu-khoi` là trụ của cả lời kể về khối đội hình, nên nó phải
          được đòi **đích danh**, không qua một phép đếm tập hợp.
        */
        const vaiNha = new Set(nha.map((p) => p.mucDich))
        expect(
          vaiNha.has('lui-ve-giu-khoi'),
          `oCam=${oCam} bóng=(${bong.x},${bong.y}): bên phòng ngự KHÔNG phát ra 'lui-ve-giu-khoi' — vai của 6/11 người đã biến mất`,
        ).toBe(true)
        expect(vaiNha.has('kem-nguoi'), 'phải có người kèm (AC-41.14)').toBe(true)
        expect(
          new Set(khach.map((p) => p.mucDich)).has('chay-cho-sau-lung'),
          'bên cầm bóng phải có người chạy chỗ (AC-41.3)',
        ).toBe(true)
      }
    }
  })

  /*
    ❗❗ **AC-41.7 — con số đầu bài của cả spec (99,6% → dưới 20%), đo ở tầng
    duy nhất mà lát 1 với tới được: ĐÍCH.**

    🐞 **Và đây là phép kiểm đã BÁC một bản thiết kế.** Bản đầu chỉ kẹp
    `chay-cho-sau-lung`, với lý lẽ *"chỉ người chạy chỗ mới có nguy cơ việt
    vị"*. Đo trên đội hình 4-4-2 cho **người cao nhất vượt 5,25 m / 7,13 m /
    13,38 m** ở ba trong bốn bối cảnh — vì người cao nhất **không** phải người
    chạy chỗ, mà là một `ST` rơi về `giu-vi-tri`. Hai nguyên nhân, cả hai đã
    sửa: (1) phép kẹp nay áp cho **mọi** mục đích của người **không** đang theo
    một đối thủ cụ thể; (2) `phanMucDich` xếp người ở **trên** trước và không
    loại người đã việt vị ra khỏi suất chạy chỗ.

    📐 **Gốc của 99,6% là lưới đội hình, không phải lớp cơ học** — và con số ấy
    tính ra được: `TI_LE_DAI_MET[3] = 0,9` cho `ST` nhà ở `x = 94,5`, trừ
    `LUI_VE_SAN_MINH` còn **88,50**; `TI_LE_DAI_MET[1] = 0,35` cho hậu vệ khách
    ở `x = 68,25`, cộng 6 thành **74,25**. Chênh **14,25 m**, ở **mọi** mốc,
    trước khi quả bóng lăn một mét. So với *"trung vị vượt 10,3 m"* mà spec đo
    được: cùng một hiện tượng.
  */
  it('KHÔNG người nào của bên tấn công NHẮM vượt hàng thủ đối phương (AC-41.7)', () => {
    let mau = 0
    for (const bong of [
      { x: TAM_X, y: TAM_Y },
      { x: 20, y: 10 },
      { x: 85, y: 55 },
      { x: 60, y: 34 },
      { x: 104, y: 67 },
      { x: 1, y: 1 },
    ]) {
      for (const ben of ['nha', 'khach'] as const) {
        const ta = choDungMau(ben)
        const dp = choDungMau(ben === 'nha' ? 'khach' : 'nha')
        const bc: BoiCanhDoi = {
          ben,
          choDung: ta,
          viTri: ta,
          coMat: ta.map(() => true),
          laThuMon: ta.map((_, o) => o === 0),
          bong,
          viTriDoiPhuong: dp,
          coMatDoiPhuong: dp.map(() => true),
          oCamBongDoiPhuong: -1,
          doiPhuongCamBong: false,
          hangThuDoiPhuong: hangThuCuoiNgoaiThuMon(
            dp,
            ben === 'nha' ? 'khach' : 'nha',
          )!,
          phanUng: null,
        }
        const pc = phanMucDich(bc)
        const chieu = ben === 'nha' ? 1 : -1
        const tamKhoi = tamDoiHinh(bc.choDung, bc.coMat)
        for (let o = 0; o < SO_O_DOI_HINH; o += 1) {
          if (!bc.coMat[o] || bc.laThuMon[o]) continue
          const d = dichTheoMucDich(pc[o]!.mucDich, {
            ben,
            choDung: bc.choDung[o]!,
            bong,
            tamKhoi,
            khoi: hinhKhoi(bcKhoi(ben, bong)),
            hangThuDoiPhuong: bc.hangThuDoiPhuong,
            nguoiBiKem:
              pc[o]!.oKem >= 0 ? bc.viTriDoiPhuong[pc[o]!.oKem]! : null,
          })
          expect((d.x - bc.hangThuDoiPhuong) * chieu).toBeLessThanOrEqual(0)
          mau += 1
        }
      }
    }
    expect(mau).toBe(120)
  })

  /*
    🧪 **CA NGƯỢC của phép kiểm trên, và nó là ca ngược đã xảy ra thật.** Trả
    lại điều kiện *"phải còn chỗ để chạy"* thì hai `ST` không nhận suất chạy
    chỗ nữa; dựng lại tình huống ấy bằng tay — một `ST` mang `giu-vi-tri`
    **không qua phép kẹp** — và con số vượt quay lại đúng `5,25 m`.
  */
  it('ca ngược: `giu-vi-tri` KHÔNG qua phép kẹp thì `ST` vượt đúng 5,25 m', () => {
    const nha = choDungMau('nha')
    const khach = choDungMau('khach')
    const hangThu = hangThuCuoiNgoaiThuMon(khach, 'khach')!
    const cho = nha[9]!
    const bong = { x: TAM_X, y: TAM_Y }
    // Đúng công thức `giu-vi-tri` cũ, KHÔNG qua phép kẹp việt vị.
    const ngayTho = cho.x + (bong.x - cho.x) * 0.25
    expect(ngayTho - hangThu).toBeCloseTo(5.25, 10)
    // Qua phép kẹp thì không vượt một milimét nào.
    const d = dichTheoMucDich('giu-vi-tri', {
      ...bcNguoiMau(),
      choDung: cho,
      bong,
      hangThuDoiPhuong: hangThu,
    })
    expect(d.x).toBeLessThanOrEqual(hangThu)
  })

  /*
    📌 **Hai mục đích được kẹp việt vị, một thì KHÔNG — và ranh giới ấy có lý
    lẽ, không phải một danh sách trừ.** Người mang `kem-nguoi` đang **theo một
    đối thủ cụ thể**, và anh ta chỉ mang mục đích ấy khi đội mình **không** cầm
    bóng (`phanMucDich` chỉ phát `kem-nguoi` ở nhánh `doiPhuongCamBong`) — lúc
    ấy việt vị không áp cho anh ta. Kẹp anh ta lại là bắt một hậu vệ thôi kèm
    một người đứng cao.
  */
  /*
    ❗ **`LE_SAU_HANG_THU` mang TOÀN BỘ lề việt vị của AC-41.7, và bản nháp
    không ràng nó.** Lượt thẩm đối kháng đặt nó bằng `0.001` và **39/39 vẫn
    xanh**, vì mọi khẳng định đều viết lại chính ký hiệu ấy
    (`toBeCloseTo(hangThu - LE_SAU_HANG_THU, 12)`) nên giá trị hoàn toàn tự do.

    Lý lẽ khai cho con số là *"lề nhỏ nhất mà `tachChen` không xoá được"*, và
    đó là một **tính chất kiểm được**: `tachChen` đẩy mọi cặp người về
    `BAN_KINH_TRANH`, nên một lề **nhỏ hơn nửa** khoảng ấy có thể bị chính phép
    tách đẩy ngược qua hàng thủ — tức một người được kẹp đúng luật vẫn thành
    việt vị sau phép tách, và AC-41.7 đỏ vì một lý do không ai truy ra được.
  */
  /*
    ❗ **Một đầu vào không hữu hạn phải NÉM.** Lượt thẩm đối kháng gọi
    `dichTheoMucDich('chay-cho-sau-lung', { … hangThuDoiPhuong: NaN })` trên bản
    nháp và nhận về `{ x: NaN, y: 29 }` — không ném, không bị bắt, và phép kiểm
    *"mọi đích trongSan"* không với tới vì nó chỉ quét đầu vào hữu hạn. Một
    `NaN` đi vào toạ độ mốc là một `NaN` đi vào tệp xuất rồi vào bộ đo, nơi mọi
    phép so **im lặng sai** thay vì đỏ.
  */
  it('NÉM khi `hangThuDoiPhuong` không hữu hạn — không để NaN đi vào toạ độ', () => {
    for (const xau of [NaN, Infinity, -Infinity]) {
      expect(
        () =>
          dichTheoMucDich('chay-cho-sau-lung', {
            ...bcNguoiMau(),
            hangThuDoiPhuong: xau,
          }),
        String(xau),
      ).toThrow(/phải là số hữu hạn/)
    }
    // Và một giá trị hữu hạn thì KHÔNG ném — phép kiểm trên không xanh vì ném bừa.
    expect(() =>
      dichTheoMucDich('chay-cho-sau-lung', {
        ...bcNguoiMau(),
        hangThuDoiPhuong: 60,
      }),
    ).not.toThrow()
  })

  it('`LE_SAU_HANG_THU` đủ lớn để `tachChen` không đẩy ngược qua hàng thủ', () => {
    expect(
      LE_SAU_HANG_THU,
      'lề phải ≥ nửa BAN_KINH_TRANH, nếu không `tachChen` có thể đẩy một người đã kẹp đúng luật thành việt vị',
    ).toBeGreaterThanOrEqual(BAN_KINH_TRANH / 2)
    // Và nó không được lớn tới mức kéo cả hàng công lùi vô nghĩa.
    expect(LE_SAU_HANG_THU).toBeLessThanOrEqual(BAN_KINH_TRANH)
  })

  it('`kem-nguoi` KHÔNG bị kẹp việt vị — người kèm phải theo được đối thủ đứng cao', () => {
    const d = dichTheoMucDich('kem-nguoi', {
      ...bcNguoiMau(),
      hangThuDoiPhuong: 40,
      nguoiBiKem: { x: 100, y: 34 },
    })
    expect(d.x).toBeCloseTo(100 - SAN_GIAN_NGUOI, 12)  // T864: was BAN_KINH_TRANH
    expect(d.x).toBeGreaterThan(40)
  })

  it('`tamDoiHinh` bỏ ô vắng mặt, và đội rỗng trả tâm sân chứ không ném', () => {
    const cho = choDungMau('nha')
    const het = tamDoiHinh(cho, cho.map(() => true))
    const bot = tamDoiHinh(
      cho,
      cho.map((_, o) => o !== 10),
    )
    expect(het.x).not.toBeCloseTo(bot.x, 6)
    expect(tamDoiHinh(cho, cho.map(() => false))).toEqual({ x: TAM_X, y: TAM_Y })
  })
})

/*
  ====================================================================
  CỬA SỔ PHẢN ỨNG MẤT BÓNG ĐỔI PHÉP CHIA VAI (T833, AC-40.4).
  ====================================================================

  ❗ Mệnh đề (3) của AC-40.4 — *"việc đã chọn PHẢI đọc được trong dữ liệu
  trận"* — đứng trên một tính chất của **phép chia vai**, không của một phép đo:
  hai nhánh phải cho hai **tập mã** phân biệt được. Bốn `it` dưới đây ràng đúng
  tính chất ấy ở cấp hàm, nên nó không phụ thuộc một bộ mẫu trận nào.
*/
describe('phanMucDich — cửa sổ phản ứng mất bóng (T833)', () => {
  const demKem = (phanUng: PhanUngMatBong | null): number =>
    phanMucDich(bcDoiMau({ phanUng })).filter((p) => p.mucDich === 'kem-nguoi')
      .length

  const demLui = (phanUng: PhanUngMatBong | null): number =>
    phanMucDich(bcDoiMau({ phanUng })).filter(
      (p) => p.mucDich === 'lui-ve-giu-khoi',
    ).length

  it("⚠️ CHỐNG RỖNG: ngoài cửa sổ, phép chia vai VẪN phát ≥ 2 mã kèm", () => {
    /*
      Không có `it` này thì ba `it` dưới xanh cả khi `phanMucDich` **không bao
      giờ** phát `kem-nguoi` — và khi ấy *"0 mã kèm"* chẳng chứng minh gì.
    */
    expect(demKem(null)).toBeGreaterThanOrEqual(2)
  })

  it("`'ep-lai'` giữ nguyên phép kèm — không ít hơn ngoài cửa sổ", () => {
    expect(demKem('ep-lai')).toBe(demKem(null))
  })

  it("❗ `'lui-ve'` phát ĐÚNG KHÔNG mã kèm — dấu hiệu mà AC-40.4 đọc", () => {
    expect(demKem('lui-ve')).toBe(0)
  })

  it("và `'lui-ve'` cho CẢ ĐỘI lùi khối, không chỉ ai đứng trên tâm", () => {
    /*
      🧮 Mười người sân cộng một thủ môn: thủ môn mang một trong hai mã thủ môn,
      nên `lui-ve-giu-khoi` phủ đúng **mười** ô còn lại.
    */
    expect(demLui('lui-ve')).toBe(SO_O_DOI_HINH - 1)
    expect(demLui('lui-ve')).toBeGreaterThan(demLui(null))
  })

  it('CA NGƯỢC: cửa sổ KHÔNG đổi gì khi đội này đang CẦM bóng', () => {
    /*
      `phanUng` chỉ có nghĩa cho bên **vừa mất** bóng. Nơi gọi đã lọc theo `ben`,
      nhưng hàm này thuần nên nhánh ấy phải có nghĩa: bên đang cầm bóng đi vào
      nhánh `else` và không đọc `phanUng` một lần nào.
    */
    const coBong = { doiPhuongCamBong: false }
    expect(phanMucDich(bcDoiMau({ ...coBong, phanUng: 'lui-ve' }))).toEqual(
      phanMucDich(bcDoiMau({ ...coBong, phanUng: null })),
    )
  })
})
