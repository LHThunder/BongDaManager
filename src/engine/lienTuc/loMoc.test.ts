import { describe, expect, it } from 'vitest'
import { BUOC_MOI_PHUT, CHI_SO_TRONG_TAI, SO_THUC_THE } from './moc'
import {
  docMoc,
  donLoMoc,
  ghiMoc,
  KHONG_AI_GIU,
  soByteCuaLo,
  SO_O_MUC_DICH,
  STRIDE,
  STRIDE_TIEU_DE,
  taoLoMoc,
  TEN_O,
  type ThucTheTaiMoc,
} from './loMoc'
import { CAC_MUC_DICH, maMucDich } from './mucDich'

/*
  Lô mốc (T704, D119, mục 0 của plan).

  Phép kiểm nặng nhất ở đây là con số bộ nhớ: 97,5 KiB cho trường hợp xấu nhất.
  Nó là lý do cả ba hình dạng bộ đệm khác bị loại, nên nếu stride hay số thực
  thể đổi thì con số ấy phải đỏ chứ không được âm thầm trôi.
*/

function thucThe(i: number): ThucTheTaiMoc {
  return {
    x: i + 0.5,
    y: i * 2 + 0.25,
    z: i % 3,
    vx: -i,
    vy: i / 2,
    vz: 0,
    huong: (i * 13) % 360,
    coMat: i % 7 === 0 ? 0 : 1,
  }
}

const MOT_MOC = Array.from({ length: SO_THUC_THE }, (_, i) => thucThe(i))

/**
 * 22 mã mục đích mẫu — **đôi một khác nhau nhiều nhất có thể** (T847).
 *
 * `i % 6` quét hết cả sáu mã của `maMucDich` rồi quay lại, nên một lỗi lệch
 * chỉ số khi ghi hay khi đọc **đổi giá trị** chứ không trùng vào chính nó. Một
 * mảng 22 số giống nhau sẽ xanh với mọi phép lệch chỉ số — đúng loại phép kiểm
 * chỉ trông như một phép kiểm.
 */
const MUC_DICH_MOC = Array.from(
  { length: SO_O_MUC_DICH },
  (_, i) => i % CAC_MUC_DICH.length,
)

describe('hình dạng lô', () => {
  it('stride 8 có tên, đúng thứ tự của mục 0', () => {
    expect(STRIDE).toBe(8)
    expect(TEN_O).toEqual(['x', 'y', 'z', 'vx', 'vy', 'vz', 'huong', 'coMat'])
    expect(TEN_O).toHaveLength(STRIDE)
  })

  it('header 2 ô mỗi mốc', () => {
    expect(STRIDE_TIEU_DE).toBe(2)
  })

  it('22 ô mục đích mỗi mốc, và con số 22 được SUY RA', () => {
    /*
      ⚠️ **Phép kiểm này ràng một quan hệ, không một con số.** `SO_O_MUC_DICH`
      phải **bằng** `CHI_SO_TRONG_TAI` — ô đầu tiên không phải cầu thủ — nên
      ngày sơ đồ lô đổi (một trọng tài thứ tư, một thực thể mới) thì mảng mục
      đích đi theo, chứ không đứng lại ở một hằng 22 viết tay. Con số 22 vẫn
      được khẳng định cạnh nó, để một thay đổi vô tình vẫn phải đi qua đây.
    */
    expect(SO_O_MUC_DICH).toBe(CHI_SO_TRONG_TAI)
    expect(SO_O_MUC_DICH).toBe(22)
    // Và nó KHÁC `SO_THUC_THE`: ba trọng tài cộng quả bóng không có mục đích.
    expect(SO_THUC_THE - SO_O_MUC_DICH).toBe(4)
  })

  it('lô xấu nhất của một phút là 97,5 KiB + 960 byte header + 2.640 mục đích', () => {
    const lo = taoLoMoc(BUOC_MOI_PHUT)
    expect(lo.oLieu.byteLength).toBe(120 * 26 * 8 * 4)
    expect(lo.oLieu.byteLength).toBe(99_840)
    expect(lo.oLieu.byteLength / 1024).toBeCloseTo(97.5, 3)
    expect(lo.oTieuDe.byteLength).toBe(120 * 2 * 4)
    expect(lo.oTieuDe.byteLength).toBe(960)
    /*
      ❗ **`100_800 → 103_440` (T847), và cái giá được ghim ở đây chứ không ở
      một chú thích.** Mảng mục đích là `120 × 22 × 1 =` **2.640 byte**, tức
      **+2,619%**. Phép so dưới đây giữ **cả ba** con số — hai mảng cũ và cái
      mới — nên không thể trả con số tổng về đúng bằng cách nhồi mục đích vào
      `oLieu` (nới `STRIDE` 8 → 9 tốn **12.480 byte**, gấp **4,7 lần**, và
      **D150** đã bác nó bằng đúng phép tính ấy).
    */
    expect(lo.oMucDich.byteLength).toBe(120 * 22 * 1)
    expect(lo.oMucDich.byteLength).toBe(2_640)
    expect(soByteCuaLo(lo)).toBe(103_440)
    expect(2_640 / 100_800).toBeCloseTo(0.02619, 5)
    // Và `Int8Array` chứ không `Int32Array`: một mã 0..5 không cần bốn byte.
    expect(lo.oMucDich.BYTES_PER_ELEMENT).toBe(1)
  })

  it('và nó nhỏ hơn hẳn hai hình dạng đã bị loại', () => {
    const lo = soByteCuaLo(taoLoMoc(BUOC_MOI_PHUT))
    // Bộ đệm trọn trận: ~5.754 mốc.
    const tronTran = 5_754 * SO_THUC_THE * STRIDE * 4
    expect(tronTran).toBeGreaterThan(3_000_000)
    expect(lo * 30).toBeLessThan(tronTran)
    // Bộ đệm vòng 1024 bước.
    const vong = 1_024 * SO_THUC_THE * STRIDE * 4
    expect(vong / 1024).toBeCloseTo(832, 0)
    expect(lo).toBeLessThan(vong)
  })
})

describe('ghi rồi đọc lại ra đúng từng số', () => {
  it('một mốc đi qua lô không mất một giá trị nào', () => {
    const lo = taoLoMoc(4)
    ghiMoc(lo, 42, 7, MOT_MOC, MUC_DICH_MOC)

    const ra = docMoc(lo, 0)
    expect(ra.chiSoMoc).toBe(42)
    expect(ra.nguoiGiu).toBe(7)
    expect(ra.cacThucThe).toHaveLength(SO_THUC_THE)

    for (let i = 0; i < SO_THUC_THE; i += 1) {
      const mong = MOT_MOC[i]!
      const thuc = ra.cacThucThe[i]!
      for (const o of TEN_O) {
        // Float32 làm tròn, nên so xấp xỉ ở độ chính xác của float32.
        expect(thuc[o], `thực thể ${i}, ô ${o}`).toBeCloseTo(mong[o], 5)
      }
    }
  })

  it('nhiều mốc không đè lên nhau', () => {
    const lo = taoLoMoc(3)
    ghiMoc(lo, 10, 0, MOT_MOC, MUC_DICH_MOC)
    ghiMoc(
      lo,
      11,
      KHONG_AI_GIU,
      MOT_MOC.map((t, i) => ({ ...t, x: i + 1000 })),
      MUC_DICH_MOC,
    )
    ghiMoc(lo, 12, 21, MOT_MOC, MUC_DICH_MOC)

    expect(lo.soMocDaGhi).toBe(3)
    expect(docMoc(lo, 0).chiSoMoc).toBe(10)
    expect(docMoc(lo, 1).chiSoMoc).toBe(11)
    expect(docMoc(lo, 2).chiSoMoc).toBe(12)

    expect(docMoc(lo, 0).cacThucThe[5]!.x).toBeCloseTo(5.5, 5)
    expect(docMoc(lo, 1).cacThucThe[5]!.x).toBeCloseTo(1005, 5)
    expect(docMoc(lo, 2).cacThucThe[5]!.x).toBeCloseTo(5.5, 5)
  })

  it('22 mã mục đích đi qua lô không mất một số nào (T847)', () => {
    const lo = taoLoMoc(3)
    ghiMoc(lo, 5, 0, MOT_MOC, MUC_DICH_MOC)
    const khac = MUC_DICH_MOC.map((m) => (m + 1) % CAC_MUC_DICH.length)
    ghiMoc(lo, 6, 1, MOT_MOC, khac)

    expect(docMoc(lo, 0).cacMucDich).toEqual(MUC_DICH_MOC)
    expect(docMoc(lo, 1).cacMucDich).toEqual(khac)
    // Dài 22, KHÔNG dài `SO_THUC_THE` — hai mảng khác độ dài, nói ra bằng máy.
    expect(docMoc(lo, 0).cacMucDich).toHaveLength(SO_O_MUC_DICH)
    expect(docMoc(lo, 0).cacThucThe).toHaveLength(SO_THUC_THE)
    /*
      ⚠️ **Hai mốc liền nhau KHÔNG đè lên nhau** — đây là chỗ một lỗi
      `chiSo * 22` sai sẽ lộ ra. Hai mảng lệch nhau đúng 1 ở mọi ô, nên một
      phép ghi đè sẽ làm một trong hai phép so trên đỏ.
    */
    expect(docMoc(lo, 0).cacMucDich[0]).not.toBe(docMoc(lo, 1).cacMucDich[0])
  })

  it('mọi mã đi qua lô đều tra được về danh mục — `Int8Array` không cắt mất gì', () => {
    /*
      Danh mục **đóng** sáu giá trị, mã `0..5`, nên `Int8Array` (dải −128…127)
      dư rộng. Phép kiểm ràng điều ấy bằng **cả danh mục**, không bằng một con
      số: ngày mục đích thứ bảy vào, nó vẫn xanh; ngày mục đích thứ 128 vào, nó
      đỏ — và đó đúng là mốc `Int8Array` thôi đủ.
    */
    const lo = taoLoMoc(1)
    const mang = CAC_MUC_DICH.map((m) => maMucDich[m])
    const day = Array.from({ length: SO_O_MUC_DICH }, (_, i) => mang[i % mang.length]!)
    ghiMoc(lo, 0, 0, MOT_MOC, day)
    expect(docMoc(lo, 0).cacMucDich).toEqual(day)
    for (const m of mang) expect(m).toBeLessThan(128)
    expect(Math.max(...mang)).toBe(CAC_MUC_DICH.length - 1)
  })

  it('KHONG_AI_GIU đi qua header mà không bị nhầm thành thực thể 0', () => {
    const lo = taoLoMoc(2)
    ghiMoc(lo, 1, KHONG_AI_GIU, MOT_MOC, MUC_DICH_MOC)
    expect(KHONG_AI_GIU).toBe(-1)
    expect(docMoc(lo, 0).nguoiGiu).toBe(-1)
    expect(docMoc(lo, 0).nguoiGiu).not.toBe(0)
  })
})

describe('lô từ chối chuyện sai, không ghi nửa vời', () => {
  it('ghi quá sức chứa thì ném lỗi nói rõ số', () => {
    const lo = taoLoMoc(1)
    ghiMoc(lo, 0, 0, MOT_MOC, MUC_DICH_MOC)
    expect(() => ghiMoc(lo, 1, 0, MOT_MOC, MUC_DICH_MOC)).toThrow(
      /sức chứa 1/,
    )
  })

  it('mốc khuyết thực thể thì ném lỗi — AC-37.4 đòi không khuyết mốc', () => {
    const lo = taoLoMoc(2)
    expect(() =>
      ghiMoc(lo, 0, 0, MOT_MOC.slice(0, 25), MUC_DICH_MOC),
    ).toThrow(/phải đúng 26/)
    // Và lô vẫn rỗng: không ghi nửa vời.
    expect(lo.soMocDaGhi).toBe(0)
  })

  it('mốc khuyết MỤC ĐÍCH thì ném lỗi, và thứ tự hai phép kiểm là hợp đồng', () => {
    const lo = taoLoMoc(2)
    expect(() =>
      ghiMoc(lo, 0, 0, MOT_MOC, MUC_DICH_MOC.slice(0, 21)),
    ).toThrow(/phải đúng 22/)
    expect(() =>
      ghiMoc(lo, 0, 0, MOT_MOC, [...MUC_DICH_MOC, 0]),
    ).toThrow(/23 mục đích/)
    expect(lo.soMocDaGhi).toBe(0)
    /*
      ❗ **Và THỨ TỰ hai phép kiểm được ghim ở đây.** Thiếu **cả hai** thì thông
      điệp phải là của `SO_THUC_THE` (*"phải đúng 26"*), không của mục đích —
      vì `it` ngay trên ràng thông điệp ấy bằng một nơi gọi chỉ thiếu thực thể.
      Đảo thứ tự hai phép kiểm trong `ghiMoc` làm phép kiểm kia đỏ vì một lý do
      **sai**, và đó là loại đỏ tốn một lượt để hiểu.
    */
    expect(() => ghiMoc(lo, 0, 0, MOT_MOC.slice(0, 25), [])).toThrow(
      /phải đúng 26/,
    )
  })

  it('đọc mốc chưa ghi thì ném lỗi, không trả về số rác', () => {
    const lo = taoLoMoc(4)
    expect(() => docMoc(lo, 0)).toThrow(/đang giữ 0 mốc/)
    ghiMoc(lo, 0, 0, MOT_MOC, MUC_DICH_MOC)
    expect(() => docMoc(lo, 1)).toThrow(/đang giữ 1 mốc/)
    expect(() => docMoc(lo, -1)).toThrow()
  })
})

describe('dọn lô để dùng lại, không cấp mới mỗi phút', () => {
  it('dọn rồi ghi lại cho đúng mốc mới', () => {
    const lo = taoLoMoc(2)
    ghiMoc(lo, 100, 3, MOT_MOC, MUC_DICH_MOC)
    const truoc = lo.oLieu.byteLength

    donLoMoc(lo)
    expect(lo.soMocDaGhi).toBe(0)
    expect(lo.oLieu.byteLength).toBe(truoc)

    ghiMoc(lo, 200, 4, MOT_MOC, MUC_DICH_MOC)
    expect(docMoc(lo, 0).chiSoMoc).toBe(200)
    expect(lo.soMocDaGhi).toBe(1)
  })
})
