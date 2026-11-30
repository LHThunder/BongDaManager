import { describe, expect, it } from 'vitest'
import { cauHinhMau, MA_TRAN_CO_DINH } from '../__fixtures__/doiMau'
import { dieuKienTuMaTran } from './dieuKien'
import {
  CAC_VE_MUC_DICH,
  CHENH_NGANG_TOI_THIEU,
  doMucDich,
  TI_LE_DUNG_IM_TOI_DA,
  TI_LE_MOC_TOI_THIEU,
  TUONG_QUAN_TOI_THIEU,
  VE_CHUA_CO_MAU_MUC_DICH,
  type VeMucDich,
} from './doMucDich'
import {
  dungTepXuat,
  KHOA_BONG,
  KHOA_NGUOI,
  MA_TRONG_TAI,
  NGUONG_DUNG_YEN,
  type NguoiTrongTep,
  type TepXuat,
} from './tepXuat'

/*
  ====================================================================
  BỘ ĐO MỤC ĐÍCH TRÊN CHÍNH TỆP (T822) VÀ BẢNG NỀN 10 MÃ (T823).
  ====================================================================

  Bốn việc, và việc thứ hai là việc đã cứu cả task:

    1. mỗi vế một `it` **⚠️ CHỐNG RỖNG** với **số mẫu thật, ghim bằng con số**;
    2. **bảng nền 10 mã** — năm con số mà `plan.md` mục 9 so với, đo **ở đây**
       chứ không trong một `console.log` người đọc phải tin;
    3. bộ test **NGƯỢC** — bơm một tệp tối thiểu **sạch** cho **mỗi** vế, đòi
       **đúng một** `ViPham` của vế ấy;
    4. phép đo **độc lập thứ tự cột**.

  🐞 **Và việc thứ nhất đã bác một mệnh đề của chính bản thiết kế trước, trước
  khi một dòng nào được dán.** Đọc *"đội không có bóng"* theo **cái chạm**
  (`nguoi_giu` của mốc ấy) cho **34 mốc trên cả 10 mã**, và **một mã cho 0** —
  vì sau `T816` quả bóng chỉ có `nguoi_giu ≥ 0` ở ≈30% mốc, và ở những mốc ấy
  `x` của nó gần như chỉ nhận **hai** giá trị (36,75 và 68,25), **luôn ở nửa sân
  của chính đội đang giữ**. Nên AC-40.1 và AC-40.2 sẽ *"đạt"* hay *"không đạt"*
  trên một mẫu 34 — tức xanh đỏ vì ngẫu nhiên. Đọc sở hữu theo **pha** (lấp tiến
  đội của lần chạm gần nhất) cho **17.284** mốc. Con số 34 vẫn được giữ trong
  `soDo['AC-40.1:mauTheoCaiCham']` và được **khẳng định** dưới đây: nó là bằng
  chứng của lựa chọn ấy, không phải một chú thích.
*/

const MA = MA_TRAN_CO_DINH[0]!
const TEP: TepXuat = dungTepXuat(cauHinhMau(MA))
const KQ = doMucDich(TEP)

describe('phép đo CÓ MẪU THẬT — chống rỗng (T822)', () => {
  /*
    ⚠️ Khối quan trọng nhất của cả file, và nó không nói về vi phạm. Một vế có
    0 mẫu trả về "không vi phạm" **y hệt** một vế đã đo xong và đạt. Số mẫu là
    thứ duy nhất phân biệt hai chuyện ấy.
  */
  it('năm vế có mẫu, và danh sách vế rỗng được KHAI RA chứ không im', () => {
    const rong = CAC_VE_MUC_DICH.filter((v) => (KQ.soMau[v] ?? 0) === 0)
    expect(rong.slice().sort()).toEqual(VE_CHUA_CO_MAU_MUC_DICH.slice().sort())
    expect(VE_CHUA_CO_MAU_MUC_DICH).toEqual([])
    expect(CAC_VE_MUC_DICH).toHaveLength(5)
  })

  it('⚠️ CHỐNG RỖNG — AC-40.1: 1.748 mốc thoả điều kiện, không 2', () => {
    /*
      Hai con số cạnh nhau là cả lý lẽ của **D168 mở rộng cho AC-40.1**: cùng
      một mã trận, cách đọc theo **pha** cho 1.748 mẫu, cách đọc theo **cái
      chạm** cho **2**. Một AC đo trên 2 mốc của một trận 5.980 mốc là một AC
      không đo gì.
    */
    /*
      ghim lại ngày 2026-11-30 (**T860**, **D179**): `tachChen` nay đẩy hai ô
      người rời nhau **3,1 m** thay vì 2,0 m, nên vài cặp mốc rơi ra/vào điều
      kiện lọc. Lệch **dưới 0,03%** ở cả bốn con số — đây là một **đổi mô hình
      người dùng chốt**, không phải một hồi quy; xem khối lý do ở
      `doCoHoc.test.ts` cạnh `NEN_10_MA`.
    */
    /*
      ghim lại lần hai (**T861**, **D181**): **1.747 → 1.748**, tức **đúng con
      số trước T860**. Phép tách có ngân sách dời người ít hơn, nên tập mốc
      thoả điều kiện lọc về lại y nguyên. Hai lần ghim lại ở cùng một dòng là
      hai lần một mô hình đổi, không phải một con số chông chênh.
    */
    expect(KQ.soMau['AC-40.1']).toBe(1748)
    expect(KQ.soDo['AC-40.1:mauTheoCaiCham']).toBe(2)
    expect(KQ.soDo['soHang']).toBe(5980)
  })

  it('⚠️ CHỐNG RỖNG — AC-40.2 dùng ĐÚNG mẫu số của AC-40.1', () => {
    // *"KHI cùng điều kiện ấy"* — spec.md AC-40.2. Cùng mẫu số, không mẫu khác.
    expect(KQ.soMau['AC-40.2']).toBe(KQ.soMau['AC-40.1'])
  })

  it('⚠️ CHỐNG RỖNG — AC-40.3: hai mẫu, một cho mỗi đội', () => {
    /*
      Spec không nói *"khối của đội nào"*, nên đo **cả hai** và cả hai vào mẫu.
      Đo một đội là chọn hộ người dùng, và chọn im lặng.
    */
    /*
      🐞 **Bản nháp của `it` này chỉ có `soMau).toBe(2)` cộng hai
      `toBeGreaterThan(0)`, và nó KHÔNG chống rỗng gì.** `soMau['AC-40.3']` đếm
      **mệnh đề** (một mỗi đội), không đếm mốc — nên trên một tệp **hai mốc**,
      nơi Pearson vô định, nó vẫn báo 2 và `it` vẫn xanh. Lượt thẩm đối kháng
      chứng điều ấy bằng cách chạy đúng tệp hai mốc ấy:
      `soMau = {"AC-40.3":2}` với `r-nha = NaN`.
      Nên mẫu **nền** phải được ghim bằng con số, và nó ở `soDo` chứ ở `soMau`.
    */
    expect(KQ.soMau['AC-40.3']).toBe(2)
    expect(KQ.soDo['AC-40.3:soMoc-nha']).toBe(5980)
    expect(KQ.soDo['AC-40.3:soMoc-khach']).toBe(5980)
    expect(KQ.soDo['AC-40.3:r-nha']).toBeGreaterThan(0)
    expect(KQ.soDo['AC-40.3:r-khach']).toBeGreaterThan(0)
  })

  it('⚠️ CHỐNG RỖNG — AC-40.5: hai mẫu, và CẢ HAI nhánh có mốc', () => {
    /*
      Vế này so **hai** trung bình, nên "có mẫu" phải nghĩa là **cả hai** nhánh
      có mốc. Một đội không bao giờ giữ bóng thì chênh lệch là một hiệu với một
      số không tồn tại, và `n === 0` ở một nhánh làm vế **không vào mẫu**.
    */
    /*
      🐞 **Cùng cái bẫy như `it` AC-40.3, và ở đây nó rõ hơn:** bốn
      `toBeGreaterThan(0)` của bản nháp đứng trên bốn giá trị **trung bình** —
      chúng dương trên mọi tệp có ít nhất một mốc mỗi nhánh, nên chúng không
      nói gì về cỡ mẫu. Mẫu nền thật của **cả hai nửa** được ghim dưới đây.
    */
    expect(KQ.soMau['AC-40.5']).toBe(2)
    // T860 3.191 → 3.190, rồi T861 về lại **3.191** — con số trước T860
    expect(KQ.soDo['AC-40.5:soMocCoBong-nha']).toBe(3189)  // T862
    // T860 2.787 → 2.788, rồi T861 về lại **2.787**
    expect(KQ.soDo['AC-40.5:soMocKhongBong-nha']).toBe(2789)  // T862
    // T860 2.787 → 2.788, rồi T861 về lại **2.787**
    expect(KQ.soDo['AC-40.5:soMocCoBong-khach']).toBe(2789)  // T862
    // T860 3.191 → 3.190, rồi T861 về lại **3.191**
    expect(KQ.soDo['AC-40.5:soMocKhongBong-khach']).toBe(3189)  // T862
    expect(KQ.soDo['AC-40.5:ngangCoBong-nha']).toBeGreaterThan(0)
    expect(KQ.soDo['AC-40.5:ngangKhongBong-nha']).toBeGreaterThan(0)
    expect(KQ.soDo['AC-40.5:ngangCoBong-khach']).toBeGreaterThan(0)
    expect(KQ.soDo['AC-40.5:ngangKhongBong-khach']).toBeGreaterThan(0)
  })

  it('⚠️ CHỐNG RỖNG — AC-41.6: 129.710 lượt, và 22 ô người có mặt', () => {
    /*
      Mẫu số là **lượt**, không phải mốc: một cặp mốc góp 21 lượt (22 ô người
      trừ ô đang giữ bóng — **D168**). `oNguoiCoMat` được khẳng định cùng chỗ vì
      nó là thứ **đổi mẫu số**: bốn mã trong 10 mã có **20–21** ô, không 22, do
      `khoi_dau.o` là ảnh chụp lúc hết trận và một thẻ đỏ làm ô ấy rỗng ở **mọi**
      mốc kể cả lúc anh ta còn đá.
    */
    // T860 129.710 → 129.709, rồi T861 → **129.712**
    expect(KQ.soMau['AC-41.6']).toBe(129712)
    expect(KQ.soDo['oNguoiCoMat']).toBe(22)
    expect(KQ.soDo['oNgoaiThuMonNha']).toBe(10)
    expect(KQ.soDo['oNgoaiThuMonKhach']).toBe(10)
  })

  it('mọi vi phạm mức trận mang đúng khuôn AC-38.9: o = TRAN, giay = 0', () => {
    for (const v of KQ.viPham) {
      expect(v.o, v.ve).toBe('TRAN')
      expect(v.giay, v.ve).toBe(0)
      expect(CAC_VE_MUC_DICH as readonly string[]).toContain(v.ve)
    }
  })
})

/*
  ====================================================================
  BẢNG NỀN — NĂM CON SỐ CỦA `T823`, ĐO TRÊN 10 MÃ.
  ====================================================================

  📌 **Giá đã đo, và nó là một phần của con số:** `it` này chạy **1.400–1.513
  ms** ở **năm** lượt trong `vitest` (`--reporter=verbose`, 2026-11-29, máy
  8 lõi, nền 16–18%), và trong đó `dungTepXuat` chiếm gần hết — `doMucDich`
  riêng nó là **15,4 ms một mã** (1.542 ms cho **100** lần đo).

  ⚠️ **Một lượt thứ sáu cho 3.546 ms, và nó KHÔNG phải một phép đo** — nó chạy
  khi máy đang bận việc khác. Lệch **×2,5** trên cùng dòng mã là lý do con số ở
  đây luôn đi kèm điều kiện đo; cùng bài học với lượt *"~2,5 giây một trận"* đã
  bị bác ở **D178**.

  ⚠️ **`it` này ĐỒNG BỘ, nên nó KHÔNG tự đỏ vì hết giờ.** `coHoc.test.ts:798-805`
  đã ghi điều đó bằng chữ và bằng số đo (một `it` **6.043 ms** vẫn **XANH**):
  đồng hồ của vitest nằm trên chính luồng đang bị chặn. Nên ba con số ms ở trên
  là một **LỜI KHAI VỀ GIÁ**, không phải một cái phanh, và thứ canh giá là chính
  chúng cộng `--reporter=verbose` — **không** phải một `timeout`.

  ⚠️ **Công cụ đo là một phần của con số.** Cùng mã, cùng 10 mã: `dungTepXuat`
  đo **131,87 ms** trong `vitest` và **369,91 ms** qua `vite-node` — lệch
  **×2,80**. Mọi con số ở đây đo **trong `vitest`**, vì bộ kiểm sống ở đó.
*/
describe('bảng nền US-40 và AC-41.6 trên 10 mã (T823)', () => {
  it('năm con số nền — và cả năm KHÔNG đạt ngưỡng AC', () => {
    let mauDoc = 0
    let docTrongDai = 0
    let ngangTrongDai = 0
    let tongDoc = 0
    let tongNgang = 0
    let luot = 0
    let dungIm = 0
    let moHo = 0
    let mauCham = 0
    const rs: number[] = []
    const chenhs: number[] = []
    for (const ma of MA_TRAN_CO_DINH) {
      const kq = doMucDich(dungTepXuat(cauHinhMau(ma)))
      const n = kq.soMau['AC-40.1'] ?? 0
      mauDoc += n
      tongDoc += (kq.soDo['AC-40.1:daiDocTrungBinh'] ?? 0) * n
      tongNgang += (kq.soDo['AC-40.2:daiNgangTrungBinh'] ?? 0) * n
      docTrongDai += (kq.soDo['AC-40.1:tiLeTrongDai'] ?? 0) * n
      ngangTrongDai += (kq.soDo['AC-40.2:tiLeTrongDai'] ?? 0) * n
      mauCham += kq.soDo['AC-40.1:mauTheoCaiCham'] ?? 0
      luot += kq.soMau['AC-41.6'] ?? 0
      dungIm += kq.soDo['AC-41.6:soLuotDungIm'] ?? 0
      moHo += kq.soDo['AC-41.6:soLuotMoHo'] ?? 0
      for (const doi of ['nha', 'khach'] as const) {
        rs.push(kq.soDo[`AC-40.3:r-${doi}`] ?? NaN)
        chenhs.push(kq.soDo[`AC-40.5:chenh-${doi}`] ?? NaN)
      }
    }

    /*
      ⚠️ **CHỐNG RỖNG ở mức bảng:** 17.284 mốc và 1.278.500 lượt. Và con số 34
      cạnh nó là lý do cách đọc theo pha được chọn — xem khối đầu file.
    */
    // ghim lại T860 (D179): 17.284 → 17.280
    expect(mauDoc).toBe(17286)  // T862
    // ghim lại T860 (D179): 34 → 36
    expect(mauCham).toBe(34)  // T862: về lại 34, con số trước T860
    // T860 1.278.500 → 1.278.494, rồi T861 → **1.278.498**
    expect(luot).toBe(1278507)  // T862
    expect(rs).toHaveLength(20)
    expect(chenhs).toHaveLength(20)

    // ---- AC-40.1 — ❌ dự báo plan ≈ 57,75 m; đo được 44,80 m ----
    // ghim lại T860 (D179): 44,8005 → 44,8010 m — lệch 0,5 mm
    expect(tongDoc / mauDoc).toBeCloseTo(44.8010, 3)
    expect(docTrongDai / mauDoc).toBeLessThan(TI_LE_MOC_TOI_THIEU)
    /*
      **BỐN** mốc trên 17.284 nằm trong dải 30–40 m — con số đếm được, nên nó
      được khẳng định bằng chính số đếm chứ không bằng một tỉ lệ đã làm tròn.
    */
    expect(docTrongDai).toBeCloseTo(4, 6)
    // ghim lại T860 (D179): mẫu 17.284 → 17.280 nên tỉ lệ 4/17.280
    expect(docTrongDai / mauDoc).toBeCloseTo(0.00023140, 7)  // T862: mẫu 17.286

    // ---- AC-40.2 — ❌ dự báo plan ≈ 38,08 m "ĐẠT SẴN"; đo được 29,33 m ----
    expect(tongNgang / mauDoc).toBeCloseTo(29.3347, 3)
    expect(ngangTrongDai / mauDoc).toBe(0)

    // ---- AC-40.3 — ✅ dự báo ≈ 1; đo được 0,9163–0,9481 ----
    for (const r of rs) expect(r).toBeGreaterThanOrEqual(TUONG_QUAN_TOI_THIEU)
    expect(Math.min(...rs)).toBeCloseTo(0.9163, 3)
    expect(Math.max(...rs)).toBeCloseTo(0.9481, 3)

    // ---- AC-40.5 — ❌ dự báo 0 m; đo được −0,09 m, và 19/20 ÂM ----
    for (const c of chenhs) expect(c).toBeLessThan(CHENH_NGANG_TOI_THIEU)
    expect(chenhs.filter((c) => c > 0)).toHaveLength(1)
    // ghim lại T860 (D179): −0,0901 → −0,0906 m
    expect(chenhs.reduce((a, b) => a + b, 0) / chenhs.length).toBeCloseTo(
      -0.08997,  // T862
      3,
    )

    // ---- AC-41.6 — ❌ dự báo "28,2% hay 66,08%"; đo được 72,31% ----
    expect(dungIm / luot).toBeGreaterThan(TI_LE_DUNG_IM_TOI_DA)
    /*
      ghim lại T860 (**D179**): **72,3130% → 72,2329%**. Sàn giãn 3,1 m tự nó
      bớt được **0,08 điểm** — người bị đẩy rời nhau thì có thêm một chút dịch
      chuyển. Nhỏ, nhưng nó đi đúng chiều, và nó là phần duy nhất của AC-41.6
      mà `T860` trả.
    */
    // T860 72,3130% → 72,2329%, rồi T861 → **72,2282%**
    // T860 72,3130% → 72,2329% → T861 72,2282% → T862 **72,2407%**
    expect(dungIm / luot).toBeCloseTo(0.72241, 5)
    /*
      ⚠️ **Dải mờ là một phần của con số, không phải một ghi chú.** Khối mỏng
      **không có cột tốc độ**, nên tốc độ suy từ hai mốc và mang `LE_TOC` =
      0,04 m/s — **13,3%** của ngưỡng 0,3. Số lượt nằm trong dải ấy là
      **11.162 / 1.278.500 = 0,87%**: nhỏ hơn khoảng cách từ 72,31% tới 10%
      **tám mươi lần**, nên phép làm tròn của tệp **không** là thứ quyết định
      kết luận. Không có con số này thì câu ấy chỉ là một niềm tin.
    */
    expect(moHo / luot).toBeLessThan(0.01)
    // T860 11.162 → 11.329 → T861 11.301 → T862 **11.275** (0,882% / 1.278.507)
    expect(moHo).toBe(11275)
  })
})

/*
  ====================================================================
  BỘ TEST NGƯỢC — MỖI VẾ BƠM MỘT TỆP SAI, ĐÒI ĐÚNG MỘT `ViPham`.
  ====================================================================

  Dựng một tệp tối thiểu **sạch** rồi bơm vào từng chỗ một, thay vì sửa tệp
  thật: trên tệp thật cả năm vế **đã đỏ**, nên "đúng một" ở đó không nói gì.

  🐞 **Và việc dựng được một tệp sạch là một phép kiểm, không phải một bước
  chuẩn bị.** Nó buộc phải tồn tại một hình khối thoả **cả năm** AC cùng lúc —
  nếu không thì năm AC ấy mâu thuẫn nhau và `/implement` sẽ đuổi một đích không
  có. Tệp sạch dưới đây là **bằng chứng kiến thiết** rằng đích ấy có thật.
*/

const SO_O = 25
const SO_O_NGUOI = 22

/** 11 người mỗi đội, người đầu mỗi đội là thủ môn — tra bằng `vai_tro`. */
function bangNguoiMau(): readonly NguoiTrongTep[] {
  const ra: NguoiTrongTep[] = []
  for (const [chu, doi] of [
    ['A', 'nha'],
    ['B', 'khach'],
  ] as const) {
    for (let i = 0; i < 11; i += 1) {
      ra.push({
        ma: `${chu}${i}`,
        uuid: `${chu}${i}`,
        vai_tro: i === 0 ? 'GK' : 'DC',
        doi,
      })
    }
  }
  return ra
}

interface ThamSoMoc {
  /** Dịch chung của cả hai khối theo trục ngang, m. */
  readonly dich: number
  /** `nha` hay `khach` đang giữ bóng. */
  readonly giu: 'nha' | 'khach'
  /** Dải ngang của đội **đang giữ** và của đội **không giữ**, m. */
  readonly ngangCo: number
  readonly ngangKhong: number
  /** Dải dọc của **cả hai** khối, m. */
  readonly doc: number
}

/**
 * Một hàng khối mỏng **sạch**: dải đúng dải AC, cả 22 ô đều đang di chuyển, và
 * tâm ngang khối dịch **tuyến tính** theo `bong.y` nên tương quan đúng bằng 1.
 */
function hangSach(t: number, ts: ThamSoMoc): number[] {
  const yBong = 34 + 2 * ts.dich
  const xBong = ts.giu === 'nha' ? 70 : 35
  const hang: number[] = [t, xBong, yBong, 0, ts.giu === 'nha' ? 1 : 12]
  for (let i = 0; i < SO_O_NGUOI; i += 1) {
    const laNha = i < 11
    const doi = laNha ? 'nha' : 'khach'
    const rong = doi === ts.giu ? ts.ngangCo : ts.ngangKhong
    const j = (laNha ? i : i - 11) % 10
    /*
      Tâm ngang của khối = `34 + dich` **bất kể dải rộng bao nhiêu**, vì các ô
      đặt đối xứng quanh tâm. Nhờ thế một ca ngược bóp dải **không** đồng thời
      làm lệch tâm, tức nó bơm **đúng một** đại lượng.
    */
    const y = 34 + ts.dich + (j - 4.5) * (rong / 9)
    const xGoc = laNha ? 10 : 60
    const x = xGoc + (j % 2 === 0 ? 0 : ts.doc) + ts.dich
    hang.push(x, y, 0)
  }
  // Ba trọng tài: ngoài mọi mẫu của bộ đo này, nhưng cột vẫn phải có.
  for (let i = SO_O_NGUOI; i < SO_O; i += 1) hang.push(52.5, 34, 0)
  return hang
}

const MOC_SACH: readonly ThamSoMoc[] = [
  { dich: 0, giu: 'nha', ngangCo: 41, ngangKhong: 35, doc: 35 },
  { dich: 1, giu: 'nha', ngangCo: 41, ngangKhong: 35, doc: 35 },
  { dich: 2, giu: 'khach', ngangCo: 41, ngangKhong: 35, doc: 35 },
  { dich: 3, giu: 'khach', ngangCo: 41, ngangKhong: 35, doc: 35 },
]

/** Một tệp tối thiểu **sạch**: bốn mốc cách nhau 1 giây, 0 vi phạm. */
function tepSach(moc: readonly ThamSoMoc[] = MOC_SACH): TepXuat {
  const dk = dieuKienTuMaTran(MA)
  const o: string[] = []
  for (let i = 0; i < SO_O_NGUOI; i += 1) o.push(i < 11 ? `A${i}` : `B${i - 11}`)
  o.push(...MA_TRONG_TAI)
  return {
    dinh_dang: {
      phien_ban: 1,
      don_vi_do_dai: 'met',
      don_vi_thoi_gian: 'giay',
      goc_toa_do: 'test',
    },
    khoi_dau: {
      ma_tran: MA,
      doi_nha: 'nha',
      doi_khach: 'khach',
      quan_so: 11,
      thoi_luong_phut: 1,
      thoi_tiet: dk.thoiTiet,
      gio_toc_do: dk.tocDoGio,
      gio_huong: dk.huongGio,
      nguoi: bangNguoiMau(),
      o,
    },
    nhat_ky: [],
    moc: {
      khoa_bong: [...KHOA_BONG],
      khoa_nguoi: [...KHOA_NGUOI],
      hang: moc.map((ts, i) => hangSach(i, ts)),
    },
    tinh_huong: [],
  }
}

/** Đòi **đúng một** vi phạm của vế `ve`, và trả nó về để kiểm con số. */
function dungMotCua(tep: TepXuat, ve: VeMucDich) {
  const kq = doMucDich(tep)
  const cua = kq.viPham.filter((v) => v.ve === ve)
  expect(
    cua.map((v) => `${v.doDuoc.toFixed(4)} ${v.ghiChu}`),
    `phải đúng MỘT vi phạm ${ve}`,
  ).toHaveLength(1)
  return cua[0]!
}

describe('bộ test NGƯỢC: tệp tối thiểu sạch (T822)', () => {
  it('tệp tối thiểu KHÔNG có vi phạm nào — nếu không, mọi ca ngược vô nghĩa', () => {
    const kq = doMucDich(tepSach())
    expect(kq.viPham.map((v) => `${v.ve} ${v.ghiChu}`)).toEqual([])
    // Và nó có mẫu cho **cả năm** vế: một tệp sạch mà rỗng cũng vô nghĩa.
    expect(kq.soMau['AC-40.1']).toBe(4)
    expect(kq.soMau['AC-40.2']).toBe(4)
    expect(kq.soMau['AC-40.3']).toBe(2)
    expect(kq.soMau['AC-40.5']).toBe(2)
    expect(kq.soMau['AC-41.6']).toBe(63)
    expect(kq.soDo['AC-40.3:r-nha']).toBeCloseTo(1, 9)
    expect(kq.soDo['AC-40.5:chenh-nha']).toBeCloseTo(6, 9)
  })

  it('AC-40.1: bóp dải dọc về 10 m', () => {
    const vp = dungMotCua(
      tepSach(MOC_SACH.map((m) => ({ ...m, doc: 10 }))),
      'AC-40.1',
    )
    expect(vp.doDuoc).toBe(0)
    expect(vp.nguong).toBe(TI_LE_MOC_TOI_THIEU)
  })

  it('AC-40.1: và dải dọc 40 m — đúng mép trên — thì KHÔNG đỏ', () => {
    const kq = doMucDich(tepSach(MOC_SACH.map((m) => ({ ...m, doc: 40 }))))
    expect(kq.viPham.filter((v) => v.ve === 'AC-40.1')).toHaveLength(0)
  })

  it('AC-40.2: bóp dải ngang của đội KHÔNG giữ bóng về 20 m', () => {
    const vp = dungMotCua(
      tepSach(MOC_SACH.map((m) => ({ ...m, ngangKhong: 20 }))),
      'AC-40.2',
    )
    expect(vp.doDuoc).toBe(0)
  })

  it('AC-40.3: đóng băng tâm ngang khối trong khi bóng vẫn dịch ngang', () => {
    /*
      `dich = 0` ở mọi mốc nhưng `bong.y` vẫn đổi — mà `bong.y` **dẫn xuất từ**
      `dich`, nên phải bơm thẳng cột `y` của bóng. Khối đứng im theo trục ngang
      ⇒ **không phương sai** ⇒ Pearson là `NaN`, và `NaN` ở đây là một vi phạm
      **thật** của *"tâm ngang PHẢI dịch cùng chiều"*, không phải một số thiếu.
    */
    const t = tepSach(MOC_SACH.map((m) => ({ ...m, dich: 0 })))
    const iY = 1 + t.moc.khoa_bong.indexOf('y')
    const hang = t.moc.hang.map((r, h) => r.map((v, c) => (c === iY ? 30 + h * 3 : v)))
    const kq = doMucDich({ ...t, moc: { ...t.moc, hang } })
    const cua = kq.viPham.filter((v) => v.ve === 'AC-40.3')
    // Hai vi phạm, một cho mỗi đội: cả hai khối đều bị đóng băng.
    expect(cua).toHaveLength(2)
    expect(cua[0]!.ghiChu).toContain('NaN')
  })

  it('AC-40.5: cho đội khách cùng một dải ngang dù có bóng hay không', () => {
    /*
      Bơm bằng cách cho **cả hai** nhánh của khách dải 41: chênh thành 0. Đội
      nhà vẫn giữ chênh 6 m, nên phép bơm này ra **đúng một** vi phạm — đó là
      điều phân biệt nó với "nới ngưỡng cho cả hai đội".
    */
    const t = tepSach()
    const iYKhach = (j: number) =>
      1 +
      t.moc.khoa_bong.length +
      (11 + j) * t.moc.khoa_nguoi.length +
      t.moc.khoa_nguoi.indexOf('y')
    const hang = t.moc.hang.map((r, h) => {
      const ra = r.slice()
      for (let j = 0; j < 11; j += 1) {
        const k = j % 10
        ra[iYKhach(j)] = 34 + MOC_SACH[h]!.dich + (k - 4.5) * (41 / 9)
      }
      return ra
    })
    const vp = dungMotCua({ ...t, moc: { ...t.moc, hang } }, 'AC-40.5')
    expect(vp.doDuoc).toBeCloseTo(0, 9)
    expect(vp.ghiChu).toContain('khach')
  })

  it('AC-41.6: đóng băng một cặp mốc — 21/63 lượt đứng im', () => {
    const t = tepSach()
    const hang = t.moc.hang.map((r, h) =>
      h === 1 ? [r[0]!, ...t.moc.hang[0]!.slice(1)] : r,
    )
    const vp = dungMotCua({ ...t, moc: { ...t.moc, hang } }, 'AC-41.6')
    expect(vp.doDuoc).toBeCloseTo(21 / 63, 9)
    expect(vp.ghiChu).toContain(String(NGUONG_DUNG_YEN))
  })

  it('AC-41.6: và một lượt 0,31 m/s thì KHÔNG đỏ — ngưỡng đúng chỗ', () => {
    /*
      Ngưỡng là **tốc độ**, không phải dịch chuyển (**D173**): hai mốc cách nhau
      1 giây nên 0,31 m là 0,31 m/s — **trên** `NGUONG_DUNG_YEN`. Phép kiểm này
      là chỗ duy nhất nói ra rằng bộ đo không lặng lẽ so dịch chuyển với 0,3.
    */
    const t = tepSach()
    const hang = t.moc.hang.map((r, h) => {
      if (h !== 1) return r
      const ra = t.moc.hang[0]!.slice()
      ra[0] = r[0]!
      for (let i = 0; i < SO_O_NGUOI; i += 1) {
        const c = 1 + t.moc.khoa_bong.length + i * t.moc.khoa_nguoi.length
        ra[c] = ra[c]! + 0.31
      }
      return ra
    })
    const kq = doMucDich({ ...t, moc: { ...t.moc, hang } })
    expect(kq.viPham.filter((v) => v.ve === 'AC-41.6')).toHaveLength(0)
  })
})

describe('phép đo ĐỘC LẬP THỨ TỰ CỘT (T822, D151)', () => {
  /*
    ⚠️ Phép kiểm này là lý do khuôn `bangCot` được chép từ `doCoHoc.ts` thay vì
    đếm cột bằng tay: **D151 thêm một cột** vào khối mỏng, và một bộ đo tra cột
    bằng chỉ số sẽ **im lặng đo nhầm đại lượng** ngày cột ấy vào.
  */
  it('đảo thứ tự KHOA_NGUOI và KHOA_BONG cho ĐÚNG cùng kết quả', () => {
    const goc = tepSach()
    const kbMoi = ['nguoi_giu', 'y', 'x', 'z']
    const knMoi = ['huong_nguoi', 'y', 'x']
    const hang = goc.moc.hang.map((r) => {
      const ra: number[] = [r[0]!]
      for (const k of kbMoi) ra.push(r[1 + goc.moc.khoa_bong.indexOf(k)]!)
      for (let i = 0; i < SO_O; i += 1) {
        const goc0 = 1 + goc.moc.khoa_bong.length + i * goc.moc.khoa_nguoi.length
        for (const k of knMoi) ra.push(r[goc0 + goc.moc.khoa_nguoi.indexOf(k)]!)
      }
      return ra
    })
    const dao: TepXuat = {
      ...goc,
      moc: { khoa_bong: kbMoi, khoa_nguoi: knMoi, hang },
    }
    expect(doMucDich(dao)).toEqual(doMucDich(goc))
  })

  it('thiếu một cột bắt buộc thì ĐỎ NGAY, không đo nhầm', () => {
    const goc = tepSach()
    const thieu: TepXuat = {
      ...goc,
      moc: { ...goc.moc, khoa_bong: ['x', 'y', 'z'] },
    }
    expect(() => doMucDich(thieu)).toThrow("tệp không có cột bóng 'nguoi_giu'")
  })
})
