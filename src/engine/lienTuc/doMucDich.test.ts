import { describe, expect, it } from 'vitest'
import { cauHinhMau, MA_TRAN_CO_DINH } from '../__fixtures__/doiMau'
import { dieuKienTuMaTran } from './dieuKien'
import {
  CAC_VE_MUC_DICH,
  CHENH_NGANG_TOI_THIEU,
  doMucDich,
  GOC_HAI_NHOM_TOI_THIEU,
  LE_GOC_CAP,
  QUANG_VECTO_TOI_THIEU,
  TI_LE_CAP_MOC_TOI_THIEU,
  TI_LE_DUNG_IM_TOI_DA,
  TI_LE_MOC_TOI_THIEU,
  TI_LE_VUOT_TOI_DA,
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
  it('bảy vế có mẫu, và danh sách vế rỗng được KHAI RA chứ không im', () => {
    const rong = CAC_VE_MUC_DICH.filter((v) => (KQ.soMau[v] ?? 0) === 0)
    expect(rong.slice().sort()).toEqual(VE_CHUA_CO_MAU_MUC_DICH.slice().sort())
    expect(VE_CHUA_CO_MAU_MUC_DICH).toEqual([])
    // Năm vế của T822/T823 cộng **hai** vế của T830 (AC-41.4, AC-41.7).
    expect(CAC_VE_MUC_DICH).toHaveLength(7)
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
    /*
      ghim lại (**T865**, D185): bốn con số **3.189 / 2.789 / 2.789 / 3.189** →
      **2.973 / 3.005 / 3.005 / 2.973**. Hai nhánh **đổi chỗ nhau**: trước lát 1
      đội nhà có bóng ở **nhiều** mốc hơn là không bóng; nay ngược lại. Đó là
      một hệ quả của việc lát 1 cho người **chạy chỗ** và **kèm người** — chuỗi
      sở hữu đổi chủ khác đi — chứ không phải một phép đo lệch.
    */
    expect(KQ.soDo['AC-40.5:soMocCoBong-nha']).toBe(2973)
    expect(KQ.soDo['AC-40.5:soMocKhongBong-nha']).toBe(3005)
    expect(KQ.soDo['AC-40.5:soMocCoBong-khach']).toBe(3005)
    expect(KQ.soDo['AC-40.5:soMocKhongBong-khach']).toBe(2973)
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
    // T860 129.710 → 129.709 → T861 129.712 → T829 129.760 → **T865 129.786**
    expect(KQ.soMau['AC-41.6']).toBe(129786)
    expect(KQ.soDo['oNguoiCoMat']).toBe(22)
    expect(KQ.soDo['oNgoaiThuMonNha']).toBe(10)
    expect(KQ.soDo['oNgoaiThuMonKhach']).toBe(10)
  })

  it('⚠️ CHỐNG RỖNG — AC-41.4: 5.979 cặp mốc, và 9,13 vectơ dài một cặp', () => {
    /*
      Mẫu của vế này là **cặp mốc**, nên nó là `soHang − 1`: mọi cặp liền nhau
      có `dt > 0` đều vào mẫu, **kể cả** cặp mà cả 22 người đứng im. Đó là đúng
      nghĩa *"ở ít nhất 70% số cặp mốc"* — một cặp không ai di chuyển là một cặp
      **không** có hai nhóm hướng, không phải một cặp bị loại khỏi phép đo.

      ⚠️ **Và con số thứ hai mới là con số chống rỗng thật.** `capMoc` lớn chẳng
      nói gì nếu phép lọc `> 0,2 m` gạt sạch vectơ: khi ấy mọi cặp có 0 hoặc 1
      vectơ, `gocMax` luôn bằng 0, và vế đỏ **vì rỗng** chứ vì song song. Trung
      bình **9,13 / 22** vectơ qua được phép lọc là bằng chứng rằng mẫu có thật.
    */
    expect(KQ.soMau['AC-41.4']).toBe(5979)
    expect(KQ.soMau['AC-41.4']).toBe((KQ.soDo['soHang'] ?? 0) - 1)
    expect(KQ.soDo['AC-41.4:soVectoDaiTrungBinh']).toBeCloseTo(9.1323, 3)
    expect(KQ.soDo['AC-41.4:soVectoDaiTrungBinh']).toBeGreaterThan(2)
  })

  it('⚠️ CHỐNG RỖNG — AC-41.7: 5.978 mốc có đội tấn công, không 0', () => {
    /*
      Mẫu là mốc **có một đội đang tấn công**, đọc theo **pha** (`doiCoBong` đã
      lấp tiến). Con số `5.978` là `soHang − 1`: đúng **một** mốc của trận nằm
      **trước** cái chạm đầu tiên, nên không đội nào tấn công ở đó.

      ⚠️ Đọc theo **cái chạm** thì mẫu rơi xuống ≈30% — cùng cái bẫy đã bác
      AC-40.1 ở khối đầu file, và lý do nó được bác một lần cho cả hai vế.
    */
    expect(KQ.soMau['AC-41.7']).toBe(5978)
    expect(KQ.soDo['AC-41.7:mocCoTanCong']).toBe(5978)
    expect(KQ.soDo['AC-41.7:mocVuot']).toBe(938)
    // Và dải mờ là **4** mốc trên 5.978: phép làm tròn tệp không quyết định gì.
    expect(KQ.soDo['AC-41.7:mocMoHoVuot']).toBe(4)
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
      ⚠️ **CHỐNG RỖNG ở mức bảng:** 18.127 mốc và 1.279.368 lượt. Và con số 35
      cạnh nó là lý do cách đọc theo pha được chọn — xem khối đầu file.
    */
    /*
      ❗❗ **BẢNG NÀY ĐO LẠI SAU KHI LÁT 1 ĐƯỢC CẮM (T829 + T863–T865, D161 và
      D185), và CẢ NĂM con số nền đều dịch — tất cả đúng CHIỀU.**

      | AC | trước lát 1 | sau lát 1 | ngưỡng | |
      |---|---|---|---|---|
      | AC-40.1 tỉ lệ trong dải | **0,00023** | **0,3407** | ≥ 0,7 | ❌ nhưng **×1.480** |
      | AC-40.2 tỉ lệ trong dải | **0** | **0,0871** | ≥ 0,7 | ❌ **từ 0** |
      | AC-40.3 tương quan `r` | 0,9163–0,9481 | **0,6650–0,7766** | ≥ 0,6 | ✅ **vẫn đạt** |
      | AC-40.5 chênh ngang | **−0,090** m, 1/20 dương | **+1,053** m, **20/20** dương | ≥ 5 m | ❌ nhưng **đổi DẤU** |
      | AC-41.6 đứng im | **72,24%** | **59,82%** | ≤ 10% | ❌ **−12,4 điểm** |

      📌 **AC-40.5 đổi DẤU là con số đáng nhìn nhất ở đây.** Trước lát 1, đội có
      bóng **dàn NGANG HẸP HƠN** đội không bóng ở **19 trong 20** nửa trận — tức
      ngược hẳn bóng đá thật. Nay **20 trên 20** đi đúng chiều. Nó còn cách
      ngưỡng `5` m, nhưng nó thôi **sai dấu**, và đó là thứ mà lát 2 (`hinhKhoi`)
      nới ra được chứ một lát mục đích thì không.

      ⚠️ **AC-40.3 TỐT ĐI XUỐNG, và phải nói ra:** `r` đi từ `0,92` xuống
      `0,665`, vẫn trên ngưỡng `0,6` nhưng **lề chỉ còn 0,065**. Và đó là **đúng
      chủ ý**: `r` đo mức đội hình **đi song song**, còn cả nội dung của US-41 là
      phá sự song song ấy. Nên vế này là vế **duy nhất** mà lát 2 có thể làm
      **vỡ** trong khi mọi vế khác tốt lên — ghi ở đây để T832 nhìn thấy trước.
    */
    expect(mauDoc).toBe(18127)
    expect(mauCham).toBe(35)
    expect(luot).toBe(1279368)
    expect(rs).toHaveLength(20)
    expect(chenhs).toHaveLength(20)

    // ---- AC-40.1 — ❌ dự báo plan ≈ 57,75 m; đo được **46,99 m** (trước lát 1: 44,80) ----
    expect(tongDoc / mauDoc).toBeCloseTo(46.9931, 3)
    expect(docTrongDai / mauDoc).toBeLessThan(TI_LE_MOC_TOI_THIEU)
    /*
      ❗ **BỐN → 6.175 mốc trong dải 30–40 m (T865).** Trước lát 1 con số này là
      **4** trên 17.286, tức `0,023%`; nay **6.175** trên 18.127, tức `34,07%` —
      **gấp 1.480 lần**. Đó là phần lớn nhất mà lát 1 trả cho AC-40.1, và nó vẫn
      thiếu: ngưỡng là `70%`.

      📌 Giữ **cả hai** phép khẳng định (số đếm và tỉ lệ) như bản trước: số đếm
      bắt một thay đổi mẫu số, tỉ lệ bắt một thay đổi tử số, và một mình mỗi cái
      đều để lọt một nửa.
    */
    expect(docTrongDai).toBeCloseTo(6175, 6)
    expect(docTrongDai / mauDoc).toBeCloseTo(0.34065207, 7)

    // ---- AC-40.2 — ❌ dự báo plan ≈ 38,08 m "ĐẠT SẴN"; đo được **32,54 m** (trước lát 1: 29,33) ----
    expect(tongNgang / mauDoc).toBeCloseTo(32.5350, 3)
    /*
      ❗ **`toBe(0)` → `8,71%` (T865), và đây là vế đi từ RỖNG sang CÓ.** Trước
      lát 1 **không một mốc nào** có dải ngang trong dải yêu cầu; nay 8,71% có.
      Vẫn xa ngưỡng `70%`, nhưng một vế đi từ **0** là một vế mà cơ chế vừa
      được chứng là **tồn tại** — khác hẳn một vế nhích từ 60% lên 61%.
    */
    expect(ngangTrongDai / mauDoc).toBeCloseTo(0.08705246, 7)

    // ---- AC-40.3 — ✅ vẫn ĐẠT, nhưng lề co lại: 0,9163–0,9481 → **0,6650–0,7766** ----
    /*
      ⚠️ **Vế DUY NHẤT tốt đi XUỐNG, và nó xuống đúng chủ ý.** `r` đo mức 22
      vectơ dịch chuyển **đi song song**, còn cả nội dung của US-41 là phá sự
      song song ấy. Nên con số này **phải** giảm khi lát 1 được cắm.

      ❗ Nhưng nó nay chỉ còn **0,065** trên ngưỡng `0,6`, nên nó là vế duy nhất
      mà **lát 2** có thể làm **vỡ** trong khi mọi vế khác tốt lên. Phép kiểm
      giữ cả `toBeGreaterThanOrEqual(TUONG_QUAN_TOI_THIEU)` lẫn hai mốc đo, nên
      ngày nó vỡ thì đỏ ở dòng đầu chứ không im lặng trôi qua hai dòng sau.
    */
    for (const r of rs) expect(r).toBeGreaterThanOrEqual(TUONG_QUAN_TOI_THIEU)
    expect(Math.min(...rs)).toBeCloseTo(0.6650, 3)
    expect(Math.max(...rs)).toBeCloseTo(0.7766, 3)

    // ---- AC-40.5 — ❌ còn thiếu, nhưng ĐỔI DẤU: −0,09 m và 19/20 ÂM → **+1,05 m và 20/20 DƯƠNG** ----
    /*
      ❗❗ **Đây là con số đáng nhìn nhất của cả bảng.** Trước lát 1, đội **có
      bóng** dàn ngang **HẸP HƠN** đội không bóng ở **19 trong 20** nửa trận —
      ngược hẳn bóng đá thật, và nó là một trong ba phát hiện đã dựng nên spec
      này. Nay **20 trên 20** đi đúng chiều.

      📌 Nó vẫn cách ngưỡng `CHENH_NGANG_TOI_THIEU = 5` m một quãng xa, và đó là
      việc của **lát 2** (`hinhKhoi`, T832): một lát **mục đích** dời đích từng
      người, còn độ **dàn ngang của cả khối** là một đại lượng của khối.
    */
    for (const c of chenhs) expect(c).toBeLessThan(CHENH_NGANG_TOI_THIEU)
    expect(chenhs.filter((c) => c > 0)).toHaveLength(20)
    expect(chenhs.reduce((a, b) => a + b, 0) / chenhs.length).toBeCloseTo(
      1.05289,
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
    /*
      ❗❗ **72,2407% → 59,8222% (T865): lát 1 trả 12,4 ĐIỂM PHẦN TRĂM.**
      Chuỗi đầy đủ: nền 72,3130% → T860 72,2329% → T861 72,2282% → T862
      72,2407% → **lát 1 59,8222%**. Ba task hạ tầng trước đó cộng lại trả
      **0,07 điểm**; lát 1 trả **12,42 điểm** — tức nó là thứ duy nhất tới nay
      thật sự chạm vào vế này.

      ⚠️ **Và nó vẫn còn xa: ngưỡng là 10%.** 59,82% nghĩa là gần ba trong năm
      lượt vẫn là một người **đứng im**. `phanMucDich` chỉ phát mục đích cho
      người **không giữ bóng và không thủ môn**, và `dichTheoMucDich` cho mỗi
      người **một đích**; thứ còn thiếu là **thể lực** (lát 3) và **hành động**
      (lát 4) — người tới đích rồi thì hiện nay đứng lại ở đó.
    */
    expect(dungIm / luot).toBeCloseTo(0.598222, 5)
    /*
      ⚠️ **Dải mờ là một phần của con số, không phải một ghi chú.** Khối mỏng
      **không có cột tốc độ**, nên tốc độ suy từ hai mốc và mang `LE_TOC` =
      0,04 m/s — **13,3%** của ngưỡng 0,3. Số lượt nằm trong dải ấy nay là
      **26.061 / 1.279.368 = 2,04%** (T865; trước lát 1: 11.275 = 0,88%): vẫn
      nhỏ hơn khoảng cách từ 59,82% tới 10% **hai mươi bốn lần**, nên phép làm
      tròn của tệp **không** là thứ quyết định kết luận.

      📌 **Dải mờ dày lên gấp 2,3 lần là một hệ quả đọc được, không một tình
      cờ:** lát 1 cho nhiều người **đang khởi động hoặc đang dừng** hơn, tức
      nhiều người ở quanh ngưỡng `0,3` m/s hơn. Nó đi cùng chiều với việc
      `dungIm` giảm, và cả hai nói cùng một điều.
    */
    expect(moHo / luot).toBeLessThan(0.03)
    expect(moHo).toBe(26061)
  })

  /*
    ====================================================================
    HAI CON SỐ NỀN CỦA T830 — AC-41.4 VÀ AC-41.7, ĐO TRÊN 10 MÃ.
    ====================================================================

    ❗❗ **Một vế ĐẠT và một vế thiếu 6,5 điểm — và cả hai đi từ chỗ gần như
    không thể tệ hơn.**

    | AC | nền `spec.md` | sau lát 1 | ngưỡng | |
    |---|---|---|---|---|
    | AC-41.4 hai nhóm hướng | **0%** | **63,50%** | ≥ 70% | ❌ thiếu **6,5 điểm** |
    | AC-41.7 vượt hàng thủ | **99,6%** | **16,37%** | < 20% | ✅ **ĐẠT** |

    ⚠️ **Hai con số nền KHÔNG do bộ đo này đo, nên phép so là phép so giữa hai
    thước.** `0%` và `99,6%` được `T815`/`T818` đo trước khi spec 009 tồn tại,
    bằng mã đo dùng một lần. Thước ở đây là thước **đầu tiên** của hai vế này
    được ghim lại, nên mọi con số về sau so với **dòng dưới**, không dòng trên.
    Điều nền nói chắc chắn là **chiều** và **bậc độ lớn**: 22 vectơ **song song
    tuyệt đối** cho đúng `0%` theo định nghĩa nào cũng vậy, và một tiền đạo
    đứng việt vị **99,6%** thời lượng thì không phép đo nào kéo về 16%.

    📌 **AC-41.7 là AC ĐẦU TIÊN của spec 009 được ĐẠT.** `kepSauHangThu` (T826)
    là thứ trả nó: mục đích `chay-cho` kẹp người tấn công về sau đường việt vị
    thay vì để anh ta đứng mắc ở đó. Vượt trung vị cũng xuống: **10,3 m → 4,25 m**
    (từng mã: 3,75–5,25 m), và lề tới ngưỡng còn **3,6 điểm**.
  */
  it('AC-41.4 và AC-41.7 — một vế ĐẠT, một vế thiếu 6,5 điểm', () => {
    let capMoc = 0
    let capHaiNhom = 0
    let capMoHoGoc = 0
    let tongGocMax = 0
    let tongVectoDai = 0
    let tongCungChiem = 0
    let capHaiCung = 0
    let mocTanCong = 0
    let mocVuot = 0
    let mocMoHoVuot = 0
    let tongVuot = 0
    let vuotLonNhat = 0
    const trungVis: number[] = []
    for (const ma of MA_TRAN_CO_DINH) {
      const kq = doMucDich(dungTepXuat(cauHinhMau(ma)))
      const c = kq.soMau['AC-41.4'] ?? 0
      capMoc += c
      capHaiNhom += kq.soDo['AC-41.4:capCoHaiNhom'] ?? 0
      capMoHoGoc += kq.soDo['AC-41.4:capMoHoGoc'] ?? 0
      tongGocMax += (kq.soDo['AC-41.4:gocMaxTrungBinh'] ?? 0) * c
      tongVectoDai += (kq.soDo['AC-41.4:soVectoDaiTrungBinh'] ?? 0) * c
      tongCungChiem += (kq.soDo['AC-41.4:soCungChiem'] ?? 0) * c
      capHaiCung += (kq.soDo['AC-41.4:tiLeCoHaiCung'] ?? 0) * c
      const m = kq.soMau['AC-41.7'] ?? 0
      mocTanCong += m
      const v = kq.soDo['AC-41.7:mocVuot'] ?? 0
      mocVuot += v
      mocMoHoVuot += kq.soDo['AC-41.7:mocMoHoVuot'] ?? 0
      tongVuot += (kq.soDo['AC-41.7:vuotTrungBinh'] ?? 0) * v
      vuotLonNhat = Math.max(vuotLonNhat, kq.soDo['AC-41.7:vuotLonNhat'] ?? 0)
      trungVis.push(kq.soDo['AC-41.7:vuotTrungVi'] ?? 0)
    }

    // ⚠️ CHỐNG RỖNG ở mức bảng: 60.330 cặp mốc và 60.057 mốc có đội tấn công.
    expect(capMoc).toBe(60330)
    expect(mocTanCong).toBe(60057)
    expect(trungVis).toHaveLength(10)

    // ---- AC-41.4 — ❌ nền 0%; đo được **63,50%**, ngưỡng 70% ----
    /*
      ❗ **Thiếu 6,5 điểm, và chỗ thiếu đọc được từ hai con số cạnh nhau.** Góc
      lớn nhất **trung bình** là **108,6°** — tức một cặp mốc *"trung bình"*
      **qua** ngưỡng 90° một quãng rộng. Nên 36,5% cặp không qua **không** phải
      vì cả sân đi gần song song; nó là một **đuôi**: những cặp mà quá ít người
      di chuyển đủ 0,2 m để có hai hướng mà so.

      📌 Trung bình **9,11 / 22** vectơ qua phép lọc `> 0,2 m`. Tức ở một cặp
      mốc trung bình, **13 người** đang đứng gần như im — chính con số mà
      AC-41.6 đang đo ở **59,82%**. **Hai vế là một vế**: thứ nới AC-41.4 lên
      70% là thứ hạ AC-41.6 xuống 10%, và cả hai đợi **thể lực** (lát 3) cùng
      **hành động** (lát 4).
    */
    expect(capHaiNhom / capMoc).toBeLessThan(TI_LE_CAP_MOC_TOI_THIEU)
    expect(capHaiNhom).toBe(38309)
    expect(capHaiNhom / capMoc).toBeCloseTo(0.63499088, 7)
    expect(tongGocMax / capMoc).toBeCloseTo(108.5866, 3)
    expect(tongVectoDai / capMoc).toBeCloseTo(9.1101, 3)
    /*
      ⚠️ **Dải mờ góc: 1.039 / 60.330 = 1,72%.** Lề hướng của một vectơ dài
      đúng 0,2 m là **±8,09°** (`LE_GOC_CAP`), nên 1,72% số cặp mốc là số cặp
      mà **phép làm tròn tệp** quyết định chúng qua 90° hay không. Khoảng cách
      từ 63,50% tới 70% là **6,5 điểm** — lớn hơn dải mờ **3,8 lần**, nên kết
      luận *"chưa đạt"* không do làm tròn. ❗ Nhưng tỉ số ấy là **3,8**, không
      phải 24 như ở AC-41.6: ngày vế này nhích tới ~68% thì dải mờ **ngang
      bằng** phần còn thiếu, và khi ấy một con số đơn lẻ **không** còn kết luận
      được. Ghi ở đây để lát 3 nhìn thấy trước.
    */
    expect(capMoHoGoc).toBe(1039)
    expect(capMoHoGoc / capMoc).toBeLessThan(0.02)
    /*
      📌 **Cách đọc XẤP XỈ bằng cung 45° cho 71,67% — tức nó ĐẠT.** Hai cách
      đọc **vắt qua** ngưỡng 70%, nên con số nào được ghim là chuyện có hệ quả,
      và đây là lý do con số bị gác là **63,50%**: đếm cung là một **nới**, vì
      hai vectơ ở hai cung liền nhau có thể chỉ lệch nhau 1°. Phép đo gác cái
      **chặt**, và báo cái **lỏng** để người đọc thấy khoảng cách giữa hai cách
      đọc chứ không phải tin một con số.
    */
    expect(capHaiCung / capMoc).toBeCloseTo(0.71670811, 7)
    expect(capHaiCung / capMoc).toBeGreaterThan(TI_LE_CAP_MOC_TOI_THIEU)
    expect(tongCungChiem / capMoc).toBeCloseTo(3.1247, 3)

    // ---- AC-41.7 — ✅ **ĐẠT**: nền 99,6% → **16,37%**, ngưỡng < 20% ----
    /*
      ❗❗ **AC ĐẦU TIÊN của spec 009 ĐẠT, và lề là 3,6 điểm.** Phép khẳng định
      giữ **cả** cổng ngưỡng **và** con số đo được: cổng để ngày nó vỡ thì đỏ ở
      dòng đầu, con số để một thay đổi 1 điểm cũng không trôi im.

      ⚠️ **Lề 3,6 điểm là lề MỎNG, và lát 2 chạm đúng vào nó.** `hinhKhoi`
      (T832) dời tâm dọc của cả khối; đẩy khối phòng ngự lùi là đẩy đường việt
      vị lùi, và mọi mét lùi là mét mà người tấn công *"vượt qua"*. Nên vế này
      đi cùng AC-40.3 vào danh sách **hai vế mà lát 2 có thể làm vỡ**.
    */
    expect(mocVuot / mocTanCong).toBeLessThan(TI_LE_VUOT_TOI_DA)
    expect(mocVuot).toBe(9834)
    expect(mocVuot / mocTanCong).toBeCloseTo(0.16374444, 7)
    /*
      Vượt **trung vị** — cùng đại lượng với nền `10,3 m` của `spec.md`, không
      phải trung bình. Trung bình được báo cạnh nó (**6,50 m**) chỉ để thấy đuôi
      phải: lớn nhất trên cả 10 mã là **27,66 m**.
    */
    expect(Math.min(...trungVis)).toBeCloseTo(3.75, 9)
    expect(Math.max(...trungVis)).toBeCloseTo(5.25, 9)
    expect(tongVuot / mocVuot).toBeCloseTo(6.4961, 3)
    expect(vuotLonNhat).toBeCloseTo(27.66, 2)
    // Dải mờ: **41** mốc trên 60.057 — 0,068%, tức làm tròn không quyết định gì.
    expect(mocMoHoVuot).toBe(41)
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
  /**
   * Đổi chỗ `y` của hai ô `j = 1` và `j = 2` trong **mỗi** khối (T830).
   *
   * ❗ **Vì sao tệp sạch cần nó:** AC-41.4 đòi *"hai nhóm hướng cách nhau trên
   * 90°"*, mà một tệp sạch mọi ô dịch **cùng** `+dich` là một tệp 22 vectơ
   * **song song** — tức tệp *"sạch"* ấy **vỡ** AC-41.4, và khi ấy cả bộ test
   * ngược mất nền.
   *
   * 🧮 **Và phép đổi chỗ này đổi ĐÚNG MỘT đại lượng, chứng minh được:** nó
   * **hoán vị** cột `y` giữa hai ô mà **không** đổi cột `x`, nên **tập** giá trị
   * `y` của khối không đổi ⇒ `min`, `max` và **trung bình** `y` đều y nguyên.
   * Cả bốn vế US-40 chỉ đọc đúng ba đại lượng ấy cộng `min`/`max` của `x`, nên
   * **không** vế nào trong chúng nhận ra phép đổi chỗ. AC-41.7 cũng chỉ đọc
   * `x`. Vế duy nhất thấy nó là AC-41.4 — đúng vế nó được thêm cho.
   *
   * 📌 Nó phải **bật tắt xen kẽ** giữa các mốc: bật ở **mọi** mốc thì hai ô ấy
   * lại đứng yên tương đối với nhau và 22 vectơ song song trở lại.
   */
  readonly doiCho: boolean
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
    // Hoán vị `y` của `j = 1` và `j = 2` — xem chú thích của `doiCho`.
    const jy = ts.doiCho ? (j === 1 ? 2 : j === 2 ? 1 : j) : j
    /*
      Tâm ngang của khối = `34 + dich` **bất kể dải rộng bao nhiêu**, vì các ô
      đặt đối xứng quanh tâm. Nhờ thế một ca ngược bóp dải **không** đồng thời
      làm lệch tâm, tức nó bơm **đúng một** đại lượng.
    */
    const y = 34 + ts.dich + (jy - 4.5) * (rong / 9)
    const xGoc = laNha ? 10 : 60
    const x = xGoc + (j % 2 === 0 ? 0 : ts.doc) + ts.dich
    hang.push(x, y, 0)
  }
  // Ba trọng tài: ngoài mọi mẫu của bộ đo này, nhưng cột vẫn phải có.
  for (let i = SO_O_NGUOI; i < SO_O; i += 1) hang.push(52.5, 34, 0)
  return hang
}

const MOC_SACH: readonly ThamSoMoc[] = [
  { dich: 0, giu: 'nha', ngangCo: 41, ngangKhong: 35, doc: 35, doiCho: false },
  { dich: 1, giu: 'nha', ngangCo: 41, ngangKhong: 35, doc: 35, doiCho: true },
  { dich: 2, giu: 'khach', ngangCo: 41, ngangKhong: 35, doc: 35, doiCho: false },
  { dich: 3, giu: 'khach', ngangCo: 41, ngangKhong: 35, doc: 35, doiCho: true },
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
    // Và nó có mẫu cho **cả bảy** vế: một tệp sạch mà rỗng cũng vô nghĩa.
    expect(kq.soMau['AC-40.1']).toBe(4)
    expect(kq.soMau['AC-40.2']).toBe(4)
    expect(kq.soMau['AC-40.3']).toBe(2)
    expect(kq.soMau['AC-40.5']).toBe(2)
    expect(kq.soMau['AC-41.6']).toBe(63)
    // Bốn mốc ⇒ **ba** cặp mốc cho AC-41.4, và cả ba có hai nhóm hướng.
    expect(kq.soMau['AC-41.4']).toBe(3)
    expect(kq.soDo['AC-41.4:capCoHaiNhom']).toBe(3)
    // Bốn mốc đều có `nguoi_giu` thật, nên AC-41.7 có đủ bốn.
    expect(kq.soMau['AC-41.7']).toBe(4)
    expect(kq.soDo['AC-41.7:mocVuot']).toBe(0)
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

/**
 * Một tệp **hai mốc** mà 22 ô người dịch theo **đúng** 22 vectơ cho trước (T830).
 *
 * ❗ **Vì sao AC-41.4 cần một tệp riêng chứ không bơm `ThamSoMoc`:** cả ba con
 * số của vế ấy — **90°**, **45°**, **0,2 m** — là mệnh đề về **một vectơ**, còn
 * `ThamSoMoc` chỉ nói được về **vị trí**. Dựng vectơ qua vị trí là để phép làm
 * tròn và cái xen kẽ của `doiCho` chen vào giữa ý định và con số; dựng thẳng
 * vectơ thì `90,000°` là đúng `90,000°`.
 */
function tepHuong(vecto: readonly (readonly [number, number])[]): TepXuat {
  const t = tepSach([MOC_SACH[0]!, MOC_SACH[0]!])
  const goc0 = 1 + t.moc.khoa_bong.length
  const iX = t.moc.khoa_nguoi.indexOf('x')
  const iY = t.moc.khoa_nguoi.indexOf('y')
  const h0 = t.moc.hang[0]!
  const h1 = t.moc.hang[1]!.slice()
  for (let i = 0; i < SO_O_NGUOI; i += 1) {
    const c = goc0 + i * t.moc.khoa_nguoi.length
    const v = vecto[i] ?? vecto[vecto.length - 1]!
    h1[c + iX] = h0[c + iX]! + v[0]
    h1[c + iY] = h0[c + iY]! + v[1]
  }
  return { ...t, moc: { ...t.moc, hang: [h0, h1] } }
}

/** 21 vectơ `(1, 0)` cộng **một** vectơ do ca kiểm đặt — chỗ duy nhất đổi. */
function motKhac(v: readonly [number, number]): TepXuat {
  const ra: (readonly [number, number])[] = []
  for (let i = 0; i < SO_O_NGUOI - 1; i += 1) ra.push([1, 0])
  ra.push(v)
  return tepHuong(ra)
}

describe('bộ test NGƯỢC cho AC-41.4 và AC-41.7 (T830)', () => {
  it('AC-41.4: 22 vectơ SONG SONG — đúng cái hôm nay đo được là 0%', () => {
    /*
      Ca ngược **chính** của vế này, và nó dựng lại đúng phát hiện của `T815`:
      22 vectơ dịch chuyển song song tuyệt đối. Góc lớn nhất là `0°`, nên không
      một nhóm hướng thứ hai nào tồn tại.
    */
    const vp = dungMotCua(tepHuong([[1, 0]]), 'AC-41.4')
    expect(vp.doDuoc).toBe(0)
    expect(vp.nguong).toBe(TI_LE_CAP_MOC_TOI_THIEU)
    expect(vp.ghiChu).toContain('0/1 cặp mốc')
  })

  it('AC-41.4: ĐÚNG 90,000° thì KHÔNG tính — spec viết *trên* 90°', () => {
    /*
      ❗ **Ca này là chỗ duy nhất ràng dấu `>` thay vì `>=`.** Vectơ `(0, 1)`
      cho `atan2` đúng `π/2` **bất kể** `dy` có làm tròn thế nào, vì `dx` bằng
      `0` **chính xác**; 21 vectơ kia cho đúng `0` vì `dy` bằng `0` chính xác.
      Nên hiệu là `π/2` **đúng từng bit**, và `90 > 90` là `false`.
    */
    const kq = doMucDich(motKhac([0, 1]))
    const cua = kq.viPham.filter((v) => v.ve === 'AC-41.4')
    expect(cua).toHaveLength(1)
    expect(kq.soDo['AC-41.4:gocMaxTrungBinh']).toBe(GOC_HAI_NHOM_TOI_THIEU)
    expect(cua[0]!.doDuoc).toBe(0)
    // Và nó nằm trong dải mờ, nên phép đo **khai** rằng nó là một ca sát ngưỡng.
    expect(kq.soDo['AC-41.4:capMoHoGoc']).toBe(1)
  })

  it('AC-41.4: và 91° thì ĐẠT — ngưỡng đúng chỗ, không lệch một bậc', () => {
    const r = (91 * Math.PI) / 180
    const kq = doMucDich(motKhac([Math.cos(r), Math.sin(r)]))
    expect(kq.viPham.filter((v) => v.ve === 'AC-41.4')).toHaveLength(0)
    expect(kq.soDo['AC-41.4:gocMaxTrungBinh']).toBeCloseTo(91, 9)
  })

  it('AC-41.4: một vectơ 0,141 m bị LỌC, nên 174° cũng không cứu được', () => {
    /*
      Ca ngược cho con số **thứ ba** của vế: `0,2 m`. Vectơ `(−0,1; 0,1)` lệch
      **174°** so với 21 vectơ kia — quá đủ hai nhóm — nhưng nó dài `0,1414` m
      nên **không vào mẫu**. Nếu phép lọc bị gỡ thì `it` này **xanh sai**, và
      đó là lý do nó tồn tại.
    */
    expect(Math.hypot(-0.1, 0.1)).toBeLessThan(QUANG_VECTO_TOI_THIEU)
    const kq = doMucDich(motKhac([-0.1, 0.1]))
    const cua = kq.viPham.filter((v) => v.ve === 'AC-41.4')
    expect(cua).toHaveLength(1)
    expect(cua[0]!.doDuoc).toBe(0)
    // 21 vectơ qua lọc, không 22 — con số nói thẳng rằng đúng một cái bị gạt.
    expect(kq.soDo['AC-41.4:soVectoDaiTrungBinh']).toBe(21)
  })

  it('AC-41.7: dời cả khối nhà lên 55 m — hai khối vắt qua nhau', () => {
    /*
      ❗ **Phép bơm này đổi ĐÚNG MỘT đại lượng:** cả 11 ô nhà dời **cùng** +55 m
      ở **mọi** mốc, nên dải dọc, dải ngang, tâm ngang và mọi vectơ dịch chuyển
      **y nguyên** — chỉ **thứ tự dọc giữa hai khối** đổi. Nhà thành 65…100 m,
      khách vẫn 60…95 m, nên cả **hai** chiều đều việt vị: người tiến xa nhất
      của nhà ở `100` vượt hàng thủ khách ở `95`, và người tiến xa nhất của
      khách ở `60` vượt hàng thủ nhà ở `65`. ⇒ `4/4` mốc.
    */
    const t = tepSach()
    const goc0 = 1 + t.moc.khoa_bong.length
    const iX = t.moc.khoa_nguoi.indexOf('x')
    const hang = t.moc.hang.map((r) => {
      const ra = r.slice()
      for (let i = 0; i < 11; i += 1) {
        const c = goc0 + i * t.moc.khoa_nguoi.length + iX
        ra[c] = ra[c]! + 55
      }
      return ra
    })
    const vp = dungMotCua({ ...t, moc: { ...t.moc, hang } }, 'AC-41.7')
    expect(vp.doDuoc).toBe(1)
    expect(vp.nguong).toBe(TI_LE_VUOT_TOI_DA)
  })

  it('AC-41.7: và dời 50 m — đứng NGANG hàng — thì KHÔNG vượt', () => {
    /*
      Ca ngược của chữ *"vượt qua"*: ở `+50` m hai khối **trùng khít** theo trục
      dọc (cả hai 60…95 m), nên hiệu bằng **0** và `0 > 0` là `false`. Phép đo
      khai cả bốn mốc là **sát ngưỡng** qua `mocMoHoVuot`, nên nó không im lặng
      coi một ca biên là một ca an toàn.
    */
    const t = tepSach()
    const goc0 = 1 + t.moc.khoa_bong.length
    const iX = t.moc.khoa_nguoi.indexOf('x')
    const hang = t.moc.hang.map((r) => {
      const ra = r.slice()
      for (let i = 0; i < 11; i += 1) {
        const c = goc0 + i * t.moc.khoa_nguoi.length + iX
        ra[c] = ra[c]! + 50
      }
      return ra
    })
    const kq = doMucDich({ ...t, moc: { ...t.moc, hang } })
    expect(kq.viPham.filter((v) => v.ve === 'AC-41.7')).toHaveLength(0)
    expect(kq.soDo['AC-41.7:mocVuot']).toBe(0)
    expect(kq.soDo['AC-41.7:mocMoHoVuot']).toBe(4)
  })

  it('lề góc ±8,09° là DẪN XUẤT từ 0,2 m, không phải một con số chọn', () => {
    /*
      `LE_GOC_CAP` là lề hướng của vectơ **ngắn nhất còn vào mẫu**, nhân hai vì
      một góc có hai vectơ. Dựng lại nó ở đây từ chính hai hằng của AC, để ngày
      ai đổi `QUANG_VECTO_TOI_THIEU` thì lề **tự** đổi theo chứ không lệch âm
      thầm khỏi con số nó đang khai.
    */
    const laiTay =
      (2 * 180 * Math.atan((2 * 0.005 * Math.SQRT2) / QUANG_VECTO_TOI_THIEU)) /
      Math.PI
    expect(LE_GOC_CAP).toBeCloseTo(laiTay, 12)
    expect(LE_GOC_CAP).toBeCloseTo(8.0894, 3)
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
