import { describe, expect, it } from 'vitest'
import type { PositionId } from '../../domain/types'
import type { BenSan } from '../hinhHocSan'
import type { Diem } from './coHoc'
import { DAI_SAN, RONG_SAN, TAM_X, TAM_Y, trongSan } from '../hinhHocSan'
import { BAN_KINH_TRANH, SAN_GIAN_NGUOI } from './coHoc'
import { cauHinhMau, MA_TRAN_CO_DINH } from '../__fixtures__/doiMau'
import { dungTepXuat } from './tepXuat'
import {
  CAC_PHAN_UNG_MAT_BONG,
  choDungKhoiMet,
  DAI_KHOI_DOC,
  DAI_KHOI_NGANG,
  HE_SO_TAM_NGANG,
  hinhKhoi,
  LUI_TAM_KHOI,
  SAU_KHUNG_THU_MON,
  DAI_KHOI_NGANG_TOI_DA,
  GIAN_KHI_CO_BONG,
  GIAY_CUA_SO_MAT_BONG,
  luiKhoi,
  LUI_KHI_PHAN_UNG,
  phanUngMatBong,
  LUI_KHI_DAN,
  SO_COT_LUOI,
  SO_DAI_LUOI,
  SO_PHUT_CUOI,
  type BoiCanhKhoi,
  type PhanUngMatBong,
} from './khoiDoiHinh'
import { GIAN_TRONG_VUNG } from './viTriMet'

/*
  ====================================================================
  PHÉP KIỂM CỦA HÌNH KHỐI (T832).
  ====================================================================

  Bốn nhóm, và nhóm thứ ba là nhóm mà cả task tồn tại vì nó:

    1. cái hộp **luôn trong sân** — thứ cho `choDungKhoiMet` khỏi cần một phép
       kẹp từng người, và phép kẹp ấy mới là thứ phá lời hứa về bề;
    2. hai tâm là **hàm đơn điệu** của quả bóng, và hệ số ngang đúng **dẫn
       xuất** chứ không một con số gõ tay;
    3. bề của mười người ngoài thủ môn **đúng bằng** `daiDoc × daiNgang`, **với
       mọi sơ đồ** — tính chất mà `AC-40.1` và `AC-40.2` đứng trên;
    4. ba lời hứa của `T814` còn nguyên: nhận cả danh sách, tất định, không hai
       người cùng một điểm.

  📌 **Ba sơ đồ dùng ở đây không phải ba sơ đồ tuỳ ý.** `4-4-2` là sơ đồ **duy
  nhất** mà 10 mã `MA_TRAN_CO_DINH` chạy (`SO_DO_MAC_DINH`), nên nó là sơ đồ mọi
  con số nền được đo trên. `4-3-3` và `5-3-2` vào đây để chứng rằng bề khối
  **không** phụ thuộc sơ đồ — nếu nó phụ thuộc thì `AC-40.1` sẽ xanh trên một
  sơ đồ và đỏ trên sơ đồ khác, và không một phép đo nào của `doMucDich.ts` thấy
  được điều ấy vì nó chỉ chạy `4-4-2`.
*/

const SO_DO_4_4_2: readonly PositionId[] = [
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
]
const SO_DO_4_3_3: readonly PositionId[] = [
  'GK',
  'DL',
  'DC',
  'DC',
  'DR',
  'DM',
  'MC',
  'MC',
  'AML',
  'ST',
  'AMR',
]
const SO_DO_5_3_2: readonly PositionId[] = [
  'GK',
  'DL',
  'DC',
  'DC',
  'DC',
  'DR',
  'MC',
  'DM',
  'MC',
  'ST',
  'ST',
]
const CAC_SO_DO = [
  ['4-4-2', SO_DO_4_4_2],
  ['4-3-3', SO_DO_4_3_3],
  ['5-3-2', SO_DO_5_3_2],
] as const

/** Lưới bóng để quét: vạch vôi, vòng cấm, tâm, hai biên. */
const BONG_QUET = [0, 10, 26.25, TAM_X, 78.75, 95, DAI_SAN].flatMap((x) =>
  [0, 12, TAM_Y, 56, RONG_SAN].map((y) => ({ x, y })),
)

const BEN = ['nha', 'khach'] as const

/**
 * Bối cảnh khối mặc định: **không** có bóng, đầu trận, tỉ số hoà.
 *
 * 📌 Một hàm dựng chứ 27 object literal: `T834` thêm bốn trường vào
 * `BoiCanhKhoi`, và một phép kiểm phải nói **trường nào nó quan tâm** chứ nhắc
 * lại cả bốn. Mặc định chọn nhánh *"không bóng, không cuối trận"* vì đó là nhánh
 * mà mọi `it` viết trước T834 vốn đo.
 */
function bcKhoi(
  ben: BenSan,
  bong: Diem,
  sua: Partial<BoiCanhKhoi> = {},
): BoiCanhKhoi {
  return {
    ben,
    bong,
    coBong: false,
    phut: 0,
    tongPhut: 95,
    hieuSoBanThang: 0,
    ...sua,
  }
}

/** Mười ô ngoài thủ môn của một sơ đồ. */
function oNgoaiThuMon(soDo: readonly PositionId[]): readonly number[] {
  const ra: number[] = []
  for (let i = 0; i < soDo.length; i += 1) if (soDo[i] !== 'GK') ra.push(i)
  return ra
}

function be(
  cho: readonly { x: number; y: number }[],
  os: readonly number[],
): { doc: number; ngang: number } {
  const xs = os.map((o) => cho[o]!.x)
  const ys = os.map((o) => cho[o]!.y)
  return {
    doc: Math.max(...xs) - Math.min(...xs),
    ngang: Math.max(...ys) - Math.min(...ys),
  }
}

describe('hinhKhoi — cái hộp luôn trong sân (T832)', () => {
  it('⚠️ CHỐNG RỖNG: lưới quét có 35 chỗ bóng × 2 bên = 70 hình khối', () => {
    expect(BONG_QUET).toHaveLength(35)
    expect(BONG_QUET.length * BEN.length).toBe(70)
  })

  it('bốn biên của hộp nằm trong sân ở MỌI chỗ bóng, cả hai bên', () => {
    for (const ben of BEN) {
      for (const bong of BONG_QUET) {
        const k = hinhKhoi(bcKhoi(ben, bong))
        expect(trongSan(k.tamDoc - k.daiDoc / 2, k.tamNgang - k.daiNgang / 2)).toBe(
          true,
        )
        expect(trongSan(k.tamDoc + k.daiDoc / 2, k.tamNgang + k.daiNgang / 2)).toBe(
          true,
        )
      }
    }
  })

  it('bóng NGOÀI sân vẫn cho hộp trong sân — bóng chết không được sinh toạ độ lạ', () => {
    for (const bong of [
      { x: -40, y: -40 },
      { x: 200, y: 200 },
      { x: TAM_X, y: -1 },
    ]) {
      for (const ben of BEN) {
        const k = hinhKhoi(bcKhoi(ben, bong))
        expect(trongSan(k.tamDoc - k.daiDoc / 2, k.tamNgang - k.daiNgang / 2)).toBe(
          true,
        )
        expect(trongSan(k.tamDoc + k.daiDoc / 2, k.tamNgang + k.daiNgang / 2)).toBe(
          true,
        )
      }
    }
  })

  it('CA NGƯỢC: toạ độ bóng không hữu hạn thì NÉM, không đi tiếp', () => {
    for (const bong of [
      { x: NaN, y: TAM_Y },
      { x: TAM_X, y: NaN },
      { x: Infinity, y: TAM_Y },
    ]) {
      expect(() => hinhKhoi(bcKhoi('nha', bong))).toThrow(/hữu hạn/)
    }
  })
})

describe('hinhKhoi — hai tâm là hàm của quả bóng (T832)', () => {
  it('hệ số tâm ngang dẫn từ bề LỚN NHẤT, không từ bề của mốc (T834)', () => {
    /*
      ❗ **`DAI_KHOI_NGANG_TOI_DA`, không `DAI_KHOI_NGANG`** — và một phép đo bác
      phương án kia: dẫn từ bề không-bóng cho `tamNgang` dịch tới `±10,6 m`, nên
      hộp của đội **có bóng** chạm `44,6 + 25 = 69,6` m, **ra khỏi** sân rộng 68.
      `it` *"bốn biên của hộp nằm trong sân"* dưới kia là chỗ điều ấy bị bắt.
    */
    expect(DAI_KHOI_NGANG_TOI_DA).toBe(DAI_KHOI_NGANG + GIAN_KHI_CO_BONG)
    expect(HE_SO_TAM_NGANG).toBeCloseTo(
      1 - DAI_KHOI_NGANG_TOI_DA / RONG_SAN,
      12,
    )
    /*
      ⚠️ **Và nó là biên CHẶT.** Nới thêm một chút là hộp ra khỏi sân khi bóng
      ở sát biên — tức phép kiểm *"bốn biên trong sân"* trên kia đỏ. Phép kiểm
      này nói ra rằng hệ số **không** còn chỗ nới.
    */
    expect(
      (RONG_SAN / 2) * HE_SO_TAM_NGANG + DAI_KHOI_NGANG_TOI_DA / 2,
    ).toBeCloseTo(RONG_SAN / 2, 10)
  })

  it('tâm ngang TĂNG CHẶT theo `bong.y` trên sân — đúng điều T832 đòi', () => {
    for (const ben of BEN) {
      let truoc = -Infinity
      for (let y = 0; y <= RONG_SAN; y += 1) {
        const t = hinhKhoi(bcKhoi(ben, { x: TAM_X, y })).tamNgang
        expect(t).toBeGreaterThan(truoc)
        truoc = t
      }
    }
  })

  it('tâm ngang KHÔNG lật theo bên — nếu lật thì AC-40.3 cho một đội `r` âm', () => {
    for (const bong of BONG_QUET) {
      expect(hinhKhoi(bcKhoi('nha', bong)).tamNgang).toBeCloseTo(
        hinhKhoi(bcKhoi('khach', bong)).tamNgang,
        12,
      )
    }
  })

  it('tâm dọc đơn điệu theo bóng, và hai bên PHẢN CHIẾU nhau qua tâm sân', () => {
    let truoc = -Infinity
    for (let x = 0; x <= DAI_SAN; x += 1) {
      const nha = hinhKhoi(bcKhoi('nha', { x, y: TAM_Y })).tamDoc
      expect(nha).toBeGreaterThanOrEqual(truoc)
      truoc = nha
      const khach = hinhKhoi(bcKhoi('khach', { x: DAI_SAN - x, y: TAM_Y })).tamDoc
      expect(nha + khach).toBeCloseTo(DAI_SAN, 10)
    }
  })

  it('tâm dọc lùi SAU bóng đúng `LUI_TAM_KHOI` khi phép kẹp không cắn', () => {
    /*
      Phép kẹp chỉ cắn ở hai đầu sân; ở giữa sân thì tâm đúng bằng
      `bóng − LUI_TAM_KHOI` theo chiều tấn công. Đó là cả nghĩa của hằng ấy, và
      nếu một ngày nó thành 0 thì phép kiểm này nói ra chứ không im lặng.
    */
    expect(LUI_TAM_KHOI).toBeGreaterThan(0)
    const k = hinhKhoi(bcKhoi('nha', { x: TAM_X, y: TAM_Y }))
    expect(k.tamDoc).toBeCloseTo(TAM_X - LUI_TAM_KHOI, 10)
  })

  it('phép kẹp dọc CẮN ở hai đầu sân — mép sau khối KHÔNG chạm vạch vôi', () => {
    /*
      🧮 Sàn **dẫn xuất**, không `daiDoc/2`: mép sau phải cách chỗ đứng thủ môn
      đúng cái sàn mà `tachChen` thi hành, nên khối không bao giờ bắt phép tách
      đẩy một hậu vệ khỏi thủ môn của chính mình. Bản đầu kẹp ở `daiDoc/2`, tức
      mép sau **đúng trên vạch vôi** — xem chú thích trong `hinhKhoi`.
    */
    const sau = hinhKhoi(bcKhoi('nha', { x: 0, y: TAM_Y }))
    expect(sau.tamDoc).toBeCloseTo(
      SAU_KHUNG_THU_MON + SAN_GIAN_NGUOI + DAI_KHOI_DOC / 2,
      10,
    )
    expect(sau.tamDoc - DAI_KHOI_DOC / 2).toBeCloseTo(
      SAU_KHUNG_THU_MON + SAN_GIAN_NGUOI,
      10,
    )
    const truoc = hinhKhoi(bcKhoi('nha', { x: DAI_SAN, y: TAM_Y }))
    expect(truoc.tamDoc).toBeCloseTo(DAI_SAN - DAI_KHOI_DOC / 2, 10)
  })
})

describe('choDungKhoiMet — bề khối ĐÚNG BẰNG hộp, với mọi sơ đồ (T832)', () => {
  it('⚠️ CHỐNG RỖNG: mỗi sơ đồ có đúng 10 ô ngoài thủ môn', () => {
    for (const [ten, soDo] of CAC_SO_DO) {
      expect(oNgoaiThuMon(soDo), ten).toHaveLength(10)
    }
  })

  it('bề dọc và bề ngang của MƯỜI người đúng bằng `daiDoc × daiNgang`', () => {
    for (const [ten, soDo] of CAC_SO_DO) {
      const os = oNgoaiThuMon(soDo)
      for (const ben of BEN) {
        for (const bong of BONG_QUET) {
          const khoi = hinhKhoi(bcKhoi(ben, bong))
          const b = be(choDungKhoiMet(soDo, ben, khoi), os)
          expect(b.doc, `${ten}/${ben}`).toBeCloseTo(khoi.daiDoc, 9)
          expect(b.ngang, `${ten}/${ben}`).toBeCloseTo(khoi.daiNgang, 9)
        }
      }
    }
  })

  it('BA SƠ ĐỒ cho CÙNG một bề khối — bề không phụ thuộc sơ đồ', () => {
    const khoi = hinhKhoi(bcKhoi('nha', { x: 30, y: 20 }))
    const bes = CAC_SO_DO.map(([, soDo]) =>
      be(choDungKhoiMet(soDo, 'nha', khoi), oNgoaiThuMon(soDo)),
    )
    for (const b of bes) {
      expect(b.doc).toBeCloseTo(bes[0]!.doc, 9)
      expect(b.ngang).toBeCloseTo(bes[0]!.ngang, 9)
    }
  })

  it('hàng thủ ở phía sân MÌNH, tiền đạo ở phía sân ĐỐI PHƯƠNG — cả hai bên', () => {
    const khoi = { tamDoc: TAM_X, tamNgang: TAM_Y, daiDoc: 40, daiNgang: 40 }
    /* ô 1 = `DL` (dải 1), ô 9 = `ST` (dải 3) */
    const nha = choDungKhoiMet(SO_DO_4_4_2, 'nha', khoi)
    expect(nha[9]!.x).toBeGreaterThan(nha[1]!.x)
    const khach = choDungKhoiMet(SO_DO_4_4_2, 'khach', khoi)
    expect(khach[9]!.x).toBeLessThan(khach[1]!.x)
  })

  it('mọi chỗ đứng TRONG SÂN — không cần một phép kẹp từng người', () => {
    for (const [ten, soDo] of CAC_SO_DO) {
      for (const ben of BEN) {
        for (const bong of BONG_QUET) {
          for (const d of choDungKhoiMet(soDo, ben, hinhKhoi(bcKhoi(ben, bong)))) {
            expect(trongSan(d.x, d.y), `${ten}/${ben}`).toBe(true)
          }
        }
      }
    }
  })
})

describe('choDungKhoiMet — ba lời hứa của T814 còn nguyên (T832)', () => {
  const khoi = hinhKhoi(bcKhoi('nha', { x: 40, y: 25 }))

  it('TẤT ĐỊNH: cùng đội hình ra cùng kết quả', () => {
    expect(choDungKhoiMet(SO_DO_4_4_2, 'nha', khoi)).toEqual(
      choDungKhoiMet(SO_DO_4_4_2, 'nha', khoi),
    )
  })

  it('KHÔNG hai người cùng một điểm, và cặp chặt nhất còn rời hai đĩa vẽ', () => {
    /*
      🧮 Ngưỡng **dẫn xuất**, không gõ tay: đĩa vẽ rộng nhất là `2,6` đơn vị
      sân 2D, tức `3,01 m`, nên hai tâm cần hơn `6,01 m` mới không chồng — đúng
      con số mà `viTriMet.ts` ghi cho `GIAN_TRONG_VUNG`.
      Phép chuẩn hoá **co** lệch giãn-trong-vùng lại, nên con số này là chỗ
      phép co ấy được đo chứ được tin.
    */
    const NGUONG_HAI_DIA = 6.01
    for (const [ten, soDo] of CAC_SO_DO) {
      for (const ben of BEN) {
        for (const bong of BONG_QUET) {
          const cho = choDungKhoiMet(soDo, ben, hinhKhoi(bcKhoi(ben, bong)))
          const os = oNgoaiThuMon(soDo)
          for (let i = 0; i < os.length; i += 1) {
            for (let j = i + 1; j < os.length; j += 1) {
              const a = cho[os[i]!]!
              const b2 = cho[os[j]!]!
              expect(
                Math.hypot(a.x - b2.x, a.y - b2.y),
                `${ten}/${ben} ${os[i]}-${os[j]}`,
              ).toBeGreaterThan(NGUONG_HAI_DIA)
            }
          }
        }
      }
    }
  })

  it('📊 lệch giãn-trong-vùng còn ĐÚNG `GIAN_TRONG_VUNG` ở mọi sơ đồ thật', () => {
    /*
      ❗ **Và đó là một con số ĐO ĐƯỢC bác một phép tính tôi đã viết sẵn.** Chú
      thích bước 2 của `choDungKhoiMet` dự rằng phép chuẩn hoá **co** lệch này
      lại còn `GIAN_TRONG_VUNG × daiNgang / (daiNgang + GIAN_TRONG_VUNG)`. Phép
      kiểm trả **10,000 m**, không `8,2394`.

      🧮 **Lý do, và nó là một tính chất của lưới chứ một sự may:** phép co chỉ
      xảy ra khi hộp bao **rộng hơn** `daiNgang`, tức khi một nhóm đông người
      nằm ở **cột biên**. Trong cả ba sơ đồ thật, mọi vùng có từ hai người đều
      ở cột **giữa** (`giua-1` hai `DC`, `giua-2` hai `MC`, `giua-3` hai `ST`) —
      lệch của chúng đi vào **giữa** hộp, nơi còn chỗ. Hộp bao vì thế do hai cột
      biên quyết, bề đúng `daiNgang`, hệ số chuẩn hoá đúng **1**.

      📌 Mạnh hơn thế: bảng vị trí của lưới chỉ cho `trai` và `phai` **một** ô
      mỗi dải (`DL`/`DR`, `ML`/`MR`, `AML`/`AMR`), nên một nhóm hai người ở cột
      biên đòi một sơ đồ dùng **cùng một** ô biên hai lần — không sơ đồ 11 người
      nào của repo làm thế. Nên `10,000 m` là con số của **mọi** trận hôm nay,
      và `8,2394` là sàn của trường hợp xấu nhất mà `it` dưới đây dựng ra.
    */
    for (const [ten, soDo] of CAC_SO_DO) {
      const cho = choDungKhoiMet(soDo, 'nha', khoi)
      const nhom: number[][] = [
        [2, 3],
        [6, 7],
      ]
      for (const [a, b2] of nhom) {
        const x1 = cho[a!]!
        const x2 = cho[b2!]!
        /* chỉ xét cặp thật cùng vùng: cùng `x`, khác `y` */
        if (Math.abs(x1.x - x2.x) > 1e-9) continue
        expect(Math.abs(x1.y - x2.y), ten).toBeCloseTo(GIAN_TRONG_VUNG, 9)
      }
    }
  })

  it('CA NGƯỢC: nhóm đông ở CỘT BIÊN thì phép chuẩn hoá CÓ co lệch ấy lại', () => {
    /*
      Sơ đồ dựng tay, hai `DL` và hai `DR` — thứ không sơ đồ thật nào có. Lúc ấy
      hộp bao rộng `daiNgang + GIAN_TRONG_VUNG` và hệ số co cắn đúng công thức.
      `it` này tồn tại để công thức ở bước 2 **có một chỗ được kiểm**, thay vì
      là một chú thích không ai bác được.
    */
    const haiBien: readonly PositionId[] = [
      'GK',
      'DL',
      'DL',
      'DR',
      'DR',
      'MC',
      'MC',
      'ML',
      'MR',
      'ST',
      'ST',
    ]
    const cho = choDungKhoiMet(haiBien, 'nha', khoi)
    const con =
      (GIAN_TRONG_VUNG * khoi.daiNgang) / (khoi.daiNgang + GIAN_TRONG_VUNG)
    expect(Math.abs(cho[1]!.y - cho[2]!.y)).toBeCloseTo(con, 9)
    expect(con).toBeCloseTo(7.7273, 4)
    /* và bề khối VẪN đúng bằng hộp — đó là cả mục đích của phép co */
    expect(be(cho, oNgoaiThuMon(haiBien)).ngang).toBeCloseTo(khoi.daiNgang, 9)
  })
})

describe('choDungKhoiMet — thủ môn nằm NGOÀI khối (T832)', () => {
  it('`SAU_KHUNG_THU_MON` dẫn lại từ `BAN_KINH_TRANH` — hai thứ phải bằng nhau', () => {
    expect(SAU_KHUNG_THU_MON).toBe(BAN_KINH_TRANH)
  })

  it('thủ môn ở trước vạch vôi NHÀ, giữa sân theo trục ngang, mọi chỗ bóng', () => {
    for (const bong of BONG_QUET) {
      const nha = choDungKhoiMet(
        SO_DO_4_4_2,
        'nha',
        hinhKhoi(bcKhoi('nha', bong)),
      )[0]!
      expect(nha.x).toBe(SAU_KHUNG_THU_MON)
      expect(nha.y).toBe(TAM_Y)
      const khach = choDungKhoiMet(
        SO_DO_4_4_2,
        'khach',
        hinhKhoi(bcKhoi('khach', bong)),
      )[0]!
      expect(khach.x).toBe(DAI_SAN - SAU_KHUNG_THU_MON)
    }
  })

  it('CA NGƯỢC: thủ môn KHÔNG vào phép chuẩn hoá — bề khối không đổi vì anh ta', () => {
    /*
      Nếu thủ môn bị tính vào khối thì bề dọc sẽ bị hộp bao của **11** người
      quyết, và `AC-40.1` — nói *"mười cầu thủ ngoài thủ môn"* bằng chữ — sẽ đo
      một đại lượng khác hẳn thứ nó khai.
    */
    const khoi = hinhKhoi(bcKhoi('nha', { x: 80, y: 34 }))
    const cho = choDungKhoiMet(SO_DO_4_4_2, 'nha', khoi)
    const muoi = be(cho, oNgoaiThuMon(SO_DO_4_4_2))
    const muoiMot = be(cho, [...Array(11).keys()])
    expect(muoi.doc).toBeCloseTo(khoi.daiDoc, 9)
    expect(muoiMot.doc).toBeGreaterThan(khoi.daiDoc + 1)
  })
})

describe('choDungKhoiMet — ca biên của lưới (T832)', () => {
  it('CA NGƯỢC: sơ đồ chỉ lấp MỘT dải thì trục dọc co về tâm, trục ngang vẫn rời', () => {
    /*
      Không sơ đồ thật nào như thế, nhưng hàm **thuần** và gọi được từ bất cứ
      đâu — một phép chia cho `0` ở đây là một `NaN` đi vào toạ độ mốc.
    */
    const motDai: readonly PositionId[] = [
      'GK',
      'DL',
      'DC',
      'DC',
      'DR',
      'DL',
      'DC',
      'DC',
      'DR',
      'DL',
      'DR',
    ]
    const khoi = hinhKhoi(bcKhoi('nha', { x: 50, y: 30 }))
    const cho = choDungKhoiMet(motDai, 'nha', khoi)
    for (const o of oNgoaiThuMon(motDai)) {
      expect(Number.isFinite(cho[o]!.x)).toBe(true)
      expect(cho[o]!.x).toBeCloseTo(khoi.tamDoc, 10)
    }
    expect(be(cho, oNgoaiThuMon(motDai)).ngang).toBeCloseTo(khoi.daiNgang, 9)
  })

  it('danh sách TOÀN thủ môn (ô trống sau thẻ đỏ) không ném, không sinh NaN', () => {
    const toanGK: readonly PositionId[] = Array.from(
      { length: 11 },
      () => 'GK' as PositionId,
    )
    const cho = choDungKhoiMet(
      toanGK,
      'nha',
      hinhKhoi(bcKhoi('nha', { x: 50, y: 30 })),
    )
    for (const d of cho) {
      expect(Number.isFinite(d.x)).toBe(true)
      expect(Number.isFinite(d.y)).toBe(true)
    }
  })

  it('số dải và số cột là DẪN XUẤT của lưới, không hai con số gõ tay', () => {
    expect(SO_DAI_LUOI).toBe(4)
    expect(SO_COT_LUOI).toBe(3)
  })
})

/*
  ====================================================================
  PHẢN ỨNG MẤT BÓNG (T833, AC-40.4).
  ====================================================================
*/

/** Một nguồn rút giả trả đúng dãy số cho trước, và đếm số lần bị gọi. */
function nguonGia(cac: readonly number[]): {
  next(): number
  soLanRut(): number
} {
  let i = 0
  return {
    next(): number {
      const v = cac[i] ?? 0
      i += 1
      return v
    },
    soLanRut(): number {
      return i
    },
  }
}

describe('phanUngMatBong — hai việc, một lần rút (T833)', () => {
  it('⚠️ CHỐNG RỖNG: danh mục có ĐÚNG hai nhánh, và cả hai rút ra được', () => {
    expect(CAC_PHAN_UNG_MAT_BONG).toHaveLength(2)
    expect(new Set(CAC_PHAN_UNG_MAT_BONG).size).toBe(2)
    const ra = new Set<PhanUngMatBong>()
    for (let k = 0; k < 100; k += 1) {
      ra.add(phanUngMatBong(nguonGia([k / 100])))
    }
    expect([...ra].sort()).toEqual([...CAC_PHAN_UNG_MAT_BONG].sort())
  })

  it('tiêu ĐÚNG MỘT lần rút — không hai, không không', () => {
    /*
      ⚠️ Con số này là một **hợp đồng với dòng rút 2**, không một chi tiết: tiêu
      hai lần là dịch mọi số của mọi mốc sau đó, và tiêu không lần là một quyết
      định tất định, tức AC-40.4 mất phần *"một trong hai"*.
    */
    for (const v of [0, 0.25, 0.5, 0.75, 0.999]) {
      const ng = nguonGia([v])
      phanUngMatBong(ng)
      expect(ng.soLanRut(), `rút ở ${v}`).toBe(1)
    }
  })

  it('ranh giới ở ĐÚNG 0,5, và nó tất định', () => {
    expect(phanUngMatBong(nguonGia([0]))).toBe('ep-lai')
    expect(phanUngMatBong(nguonGia([0.4999999]))).toBe('ep-lai')
    expect(phanUngMatBong(nguonGia([0.5]))).toBe('lui-ve')
    expect(phanUngMatBong(nguonGia([0.9999999]))).toBe('lui-ve')
    expect(phanUngMatBong(nguonGia([0.3]))).toBe(
      phanUngMatBong(nguonGia([0.3])),
    )
  })

  it('cửa sổ dài 4 giây — TRUNG ĐIỂM của dải 3–5 mà AC-40.4 nêu', () => {
    expect(GIAY_CUA_SO_MAT_BONG).toBeGreaterThanOrEqual(3)
    expect(GIAY_CUA_SO_MAT_BONG).toBeLessThanOrEqual(5)
    expect(GIAY_CUA_SO_MAT_BONG).toBe((3 + 5) / 2)
  })

  it('`LUI_KHI_PHAN_UNG` dẫn từ `SAN_GIAN_NGUOI`, và nó ĐO ĐƯỢC trên tệp', () => {
    expect(LUI_KHI_PHAN_UNG).toBe(SAN_GIAN_NGUOI)
    /*
      🧮 Lề làm tròn của tệp xuất là `LE_DAI = 2 × LE_TRON_MET = 0,01` m. Một cú
      lùi nhỏ hơn thế thì phép đo của `T835` không phân biệt được nó với một
      phép làm tròn. Ở đây tỉ số là **380 lần**.
    */
    expect(LUI_KHI_PHAN_UNG / 0.01).toBeGreaterThan(100)
  })
})

describe('luiKhoi — hộp lùi mà vẫn trong sân (T833)', () => {
  const giuaSan = { x: TAM_X, y: TAM_Y }

  it('lùi 0 trả CHÍNH cái hộp vào — không một đối tượng mới nào', () => {
    const k = hinhKhoi(bcKhoi('nha', giuaSan))
    expect(luiKhoi(k, 'nha', 0)).toBe(k)
  })

  it('lùi về phía khung thành NHÀ, đúng chiều, ở cả hai bên', () => {
    const nha = hinhKhoi(bcKhoi('nha', giuaSan))
    expect(luiKhoi(nha, 'nha', LUI_KHI_PHAN_UNG).tamDoc).toBeCloseTo(
      nha.tamDoc - LUI_KHI_PHAN_UNG,
      10,
    )
    const khach = hinhKhoi(bcKhoi('khach', giuaSan))
    expect(luiKhoi(khach, 'khach', LUI_KHI_PHAN_UNG).tamDoc).toBeCloseTo(
      khach.tamDoc + LUI_KHI_PHAN_UNG,
      10,
    )
  })

  it('KHÔNG đổi ba đại lượng kia — chỉ tâm dọc dịch', () => {
    const k = hinhKhoi(bcKhoi('nha', { x: 70, y: 20 }))
    const l = luiKhoi(k, 'nha', LUI_KHI_PHAN_UNG)
    expect(l.tamNgang).toBe(k.tamNgang)
    expect(l.daiDoc).toBe(k.daiDoc)
    expect(l.daiNgang).toBe(k.daiNgang)
  })

  it('hộp sau khi lùi VẪN trong sân ở mọi chỗ bóng, cả hai bên', () => {
    for (const ben of BEN) {
      for (const bong of BONG_QUET) {
        const l = luiKhoi(hinhKhoi(bcKhoi(ben, bong)), ben, LUI_KHI_PHAN_UNG)
        expect(trongSan(l.tamDoc - l.daiDoc / 2, l.tamNgang - l.daiNgang / 2)).toBe(
          true,
        )
        expect(trongSan(l.tamDoc + l.daiDoc / 2, l.tamNgang + l.daiNgang / 2)).toBe(
          true,
        )
      }
    }
  })

  it('CA NGƯỢC: phép kẹp CẮN khi bóng ở sát khung thành nhà — không lùi thêm', () => {
    /*
      Không có phép kẹp này thì một cú lùi ở sát vạch vôi đẩy mép sau qua vạch,
      đúng cái lỗi mà `docThapNhat` của `hinhKhoi` được dựng để chặn — và nó sẽ
      dồn bốn hậu vệ cộng thủ môn vào vài mét vuông.
    */
    const sau = hinhKhoi(bcKhoi('nha', { x: 0, y: TAM_Y }))
    expect(luiKhoi(sau, 'nha', LUI_KHI_PHAN_UNG).tamDoc).toBe(sau.tamDoc)
    expect(luiKhoi(sau, 'nha', 50).tamDoc).toBe(sau.tamDoc)
  })
})

describe('AC-40.4 trên 10 mã: cả HAI nhánh đọc được từ cột mục đích (T833)', () => {
  /*
    ❗❗ **Đây là phép kiểm mà điều kiện ra của `T833` đòi**, và nó đọc **chính
    tệp xuất** chứ trạng thái engine — cùng triết lý `AC-45.6`: *kiểm được từ
    bên ngoài*. Không một cột nào được thêm; hai nhánh phân biệt bằng **22 mã
    mục đích** mà `T848` đã nối vào khối mỏng.

    📊 **Đo trên 10 mã / 60.340 mốc, mỗi mốc xét hai đội:**

    | dấu hiệu | số mốc-đội |
    |---|---|
    | `'lui-ve'` — **0** ô kèm **và** ≥ 8 ô `lui-ve-giu-khoi` | **9.780** |
    | `'ep-lai'` — **≥ 2** ô kèm | **50.560** |

    ⚠️ **Hai con số KHÔNG cộng thành 120.680**, và điều đó đúng: mốc-đội của
    bên **đang tấn công** không mang mã kèm nào và cũng không lùi khối, nên nó
    không thuộc nhánh nào. Phép kiểm vì thế gác **cả hai** con số, không gác
    tổng.
  */
  const DEM = (() => {
    let luiVe = 0
    let epLai = 0
    let moc = 0
    for (const ma of MA_TRAN_CO_DINH) {
      const tep = dungTepXuat(cauHinhMau(ma))
      const ten = new Map<number, string>()
      for (const [k, v] of Object.entries(tep.dinh_dang.ma_muc_dich)) {
        ten.set(Number(k), v as string)
      }
      const gocMucDich =
        1 + tep.moc.khoa_bong.length + 25 * tep.moc.khoa_nguoi.length
      for (const hang of tep.moc.hang) {
        moc += 1
        for (const ben of [0, 1]) {
          let kem = 0
          let lui = 0
          for (let o = 0; o < 11; o += 1) {
            const md = ten.get(hang[gocMucDich + ben * 11 + o]!)
            if (md === 'kem-nguoi') kem += 1
            if (md === 'lui-ve-giu-khoi') lui += 1
          }
          if (kem === 0 && lui >= 8) luiVe += 1
          if (kem >= 2) epLai += 1
        }
      }
    }
    return { luiVe, epLai, moc }
  })()

  it('⚠️ CHỐNG RỖNG: 60.340 mốc, và CẢ HAI nhánh có mặt', () => {
    expect(DEM.moc).toBe(60_340)
    expect(DEM.luiVe).toBeGreaterThan(0)
    expect(DEM.epLai).toBeGreaterThan(0)
  })

  it('và hai con số được ghim, nên một nhánh biến mất thì phép kiểm ĐỎ', () => {
    expect(DEM.luiVe).toBe(9_780)
    expect(DEM.epLai).toBe(50_560)
  })
})

/*
  ====================================================================
  BỀ NGANG THEO SỞ HỮU, VÀ LÙI KHỐI Ở 15 PHÚT CUỐI (T834).
  ====================================================================
*/
describe('AC-40.5 — bề ngang rộng ra khi có bóng (T834)', () => {
  const giuaSan = { x: TAM_X, y: TAM_Y }

  it('rộng thêm ĐÚNG `GIAN_KHI_CO_BONG`, và không đổi bề dọc', () => {
    const khong = hinhKhoi(bcKhoi('nha', giuaSan))
    const co = hinhKhoi(bcKhoi('nha', giuaSan, { coBong: true }))
    expect(co.daiNgang - khong.daiNgang).toBeCloseTo(GIAN_KHI_CO_BONG, 10)
    expect(co.daiDoc).toBe(khong.daiDoc)
    expect(co.tamDoc).toBe(khong.tamDoc)
    expect(co.tamNgang).toBe(khong.tamNgang)
  })

  it('`GIAN_KHI_CO_BONG` trên SÀN 5 m mà AC-40.5 nêu', () => {
    /*
      AC đòi hiệu của hai bề **đo được** ≥ 5 m. Bề hộp phải hơn thế, vì hiệu đo
      được chỉ bằng một phần hiệu hộp — xem bảng quét ở `khoiDoiHinh.ts`.
    */
    expect(GIAN_KHI_CO_BONG).toBeGreaterThanOrEqual(5)
  })

  it('hộp của đội CÓ BÓNG cũng luôn trong sân — mọi chỗ bóng, hai bên', () => {
    for (const ben of BEN) {
      for (const bong of BONG_QUET) {
        const k = hinhKhoi(bcKhoi(ben, bong, { coBong: true }))
        expect(k.daiNgang).toBe(DAI_KHOI_NGANG_TOI_DA)
        expect(trongSan(k.tamDoc - k.daiDoc / 2, k.tamNgang - k.daiNgang / 2)).toBe(
          true,
        )
        expect(trongSan(k.tamDoc + k.daiDoc / 2, k.tamNgang + k.daiNgang / 2)).toBe(
          true,
        )
      }
    }
  })

  it('và bề khối của mười người ĐÚNG bằng hộp rộng ấy, với mọi sơ đồ', () => {
    for (const [ten, soDo] of CAC_SO_DO) {
      const os = oNgoaiThuMon(soDo)
      for (const ben of BEN) {
        for (const bong of BONG_QUET) {
          const khoi = hinhKhoi(bcKhoi(ben, bong, { coBong: true }))
          const b = be(choDungKhoiMet(soDo, ben, khoi), os)
          expect(b.ngang, `${ten}/${ben}`).toBeCloseTo(khoi.daiNgang, 9)
        }
      }
    }
  })
})

describe('AC-40.16 — đội dẫn lùi khối ở 15 phút cuối (T834)', () => {
  const giuaSan = { x: TAM_X, y: TAM_Y }
  const TONG = 97

  /** Hộp của `nha` ở phút `phut` với hiệu số `hieu`. */
  const tamDocCua = (phut: number, hieu: number): number =>
    hinhKhoi(
      bcKhoi('nha', giuaSan, {
        phut,
        tongPhut: TONG,
        hieuSoBanThang: hieu,
      }),
    ).tamDoc

  it('⚠️ CHỐNG RỖNG: cửa sổ tính từ `tongPhut`, KHÔNG từ 90', () => {
    /*
      ❗ Không trận nào dài đúng 90 phút — đo được **94–99** (**D167**). Lấy 90
      làm mốc cho một cửa sổ dài **19–24** phút thay vì 15, tức phép đo của
      AC-40.16 so hai cửa sổ **chồng nhau**.
    */
    expect(SO_PHUT_CUOI).toBe(15)
    const bienThat = TONG - SO_PHUT_CUOI
    expect(bienThat).toBe(82)
    /* Phút 82 lùi; phút 81 thì không — và phút 76 (biên nếu lấy 90) cũng không. */
    expect(tamDocCua(82, 1)).toBeLessThan(tamDocCua(81, 1))
    expect(tamDocCua(76, 1)).toBe(tamDocCua(81, 1))
  })

  it('lùi ĐÚNG `LUI_KHI_DAN` khi đang dẫn, và phép kẹp không cắn ở giữa sân', () => {
    expect(tamDocCua(90, 1)).toBeCloseTo(tamDocCua(90, 0) - LUI_KHI_DAN, 10)
  })

  it('CA NGƯỢC: HOÀ thì KHÔNG lùi, và đang BỊ DẪN cũng không', () => {
    /*
      AC nói *"một đội **đang dẫn**"*. Đọc `>= 0` sẽ cho **cả hai** đội lùi ở mọi
      trận hoà, tức phép đo có mẫu mà mệnh đề thì sai.
    */
    const khongCuoi = tamDocCua(50, 0)
    expect(tamDocCua(90, 0)).toBe(khongCuoi)
    expect(tamDocCua(90, -1)).toBe(khongCuoi)
    expect(tamDocCua(90, -3)).toBe(khongCuoi)
  })

  it('khối lùi KHÔNG đẩy mép sau qua vạch vôi — phép kẹp vẫn gác', () => {
    for (const ben of BEN) {
      for (const bong of BONG_QUET) {
        const k = hinhKhoi(
          bcKhoi(ben, bong, {
            phut: 90,
            tongPhut: TONG,
            hieuSoBanThang: 3,
          }),
        )
        expect(trongSan(k.tamDoc - k.daiDoc / 2, k.tamNgang)).toBe(true)
        expect(trongSan(k.tamDoc + k.daiDoc / 2, k.tamNgang)).toBe(true)
      }
    }
  })

  it('hai đội lùi theo HAI CHIỀU NGƯỢC nhau — mỗi đội về khung thành mình', () => {
    const sua = { phut: 90, tongPhut: TONG, hieuSoBanThang: 2 }
    const nha = hinhKhoi(bcKhoi('nha', giuaSan, sua)).tamDoc
    const nhaKhong = hinhKhoi(
      bcKhoi('nha', giuaSan, { ...sua, hieuSoBanThang: 0 }),
    ).tamDoc
    expect(nha).toBeLessThan(nhaKhong)
    const khach = hinhKhoi(bcKhoi('khach', giuaSan, sua)).tamDoc
    const khachKhong = hinhKhoi(
      bcKhoi('khach', giuaSan, { ...sua, hieuSoBanThang: 0 }),
    ).tamDoc
    expect(khach).toBeGreaterThan(khachKhong)
  })
})
