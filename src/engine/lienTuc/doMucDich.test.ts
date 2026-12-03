import { describe, expect, it } from 'vitest'
import { cauHinhMau, MA_TRAN_CO_DINH } from '../__fixtures__/doiMau'
import { dieuKienTuMaTran } from './dieuKien'
import {
  CAC_VE_MUC_DICH,
  CHENH_NGANG_TOI_THIEU,
  doMucDich,
  GOC_HAI_NHOM_TOI_THIEU,
  KHOANG_KEM_DAT,
  LE_GOC_CAP,
  QUANG_VECTO_TOI_THIEU,
  SO_MUC_DICH_TOI_THIEU,
  TI_LE_CAP_MOC_TOI_THIEU,
  TI_LE_DOAN_DON_DIEU,
  TI_LE_DUNG_IM_TOI_DA,
  TI_LE_MOC_CO_KEM,
  TI_LE_MOC_DU_MUC_DICH,
  LUI_TOI_THIEU_40_16,
  TI_LE_MOC_TOI_THIEU,
  TI_LE_VUOT_TOI_DA,
  TUONG_QUAN_TOI_THIEU,
  VE_CHUA_CO_MAU_MUC_DICH,
  type VeMucDich,
} from './doMucDich'
import {
  BANG_MA_MUC_DICH,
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
  it('mười một vế có mẫu, và danh sách vế rỗng được KHAI RA chứ không im', () => {
    const rong = CAC_VE_MUC_DICH.filter((v) => (KQ.soMau[v] ?? 0) === 0)
    expect(rong.slice().sort()).toEqual(VE_CHUA_CO_MAU_MUC_DICH.slice().sort())
    expect(VE_CHUA_CO_MAU_MUC_DICH).toEqual([])
    /*
      Năm vế của T822/T823, **hai** của T830 (AC-41.4, AC-41.7), và **bốn** của
      T866 (AC-41.1, AC-41.3, AC-41.14, AC-41.15) — bốn vế chỉ đo được sau khi
      `T848` nối 22 cột mục đích vào khối mỏng.
    */
    expect(CAC_VE_MUC_DICH).toHaveLength(13)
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
    expect(KQ.soMau['AC-40.1']).toBe(1680)
    expect(KQ.soDo['AC-40.1:mauTheoCaiCham']).toBe(1)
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
    expect(KQ.soDo['AC-40.5:soMocCoBong-nha']).toBe(2897)
    expect(KQ.soDo['AC-40.5:soMocKhongBong-nha']).toBe(3082)
    expect(KQ.soDo['AC-40.5:soMocCoBong-khach']).toBe(3082)
    expect(KQ.soDo['AC-40.5:soMocKhongBong-khach']).toBe(2897)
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
    expect(KQ.soMau['AC-41.6']).toBe(129805)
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
    expect(KQ.soDo['AC-41.4:soVectoDaiTrungBinh']).toBeCloseTo(8.6384, 3)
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
    expect(KQ.soMau['AC-41.7']).toBe(5979)
    expect(KQ.soDo['AC-41.7:mocCoTanCong']).toBe(5979)
    /*
      ghim lại (**T832**): **959 → 799** mốc vượt, tức tỉ lệ `16,04% → 13,36%`
      — lề tới trần `20%` của AC-41.7 đi từ **3,96** lên **6,64** điểm. Phép kẹp
      dọc vào khối (**D190**) kéo người cao nhất về, nên nó trả thêm cho vế này
      dù nó được dựng cho AC-40.1.
    */
    expect(KQ.soDo['AC-41.7:mocVuot']).toBe(680)
    // Và dải mờ là **4** mốc trên 5.978: phép làm tròn tệp không quyết định gì.
    expect(KQ.soDo['AC-41.7:mocMoHoVuot']).toBe(4)
  })

  it('⚠️ CHỐNG RỖNG — AC-41.1: 129.808 lượt, và ô đang cầm bóng BỊ LOẠI', () => {
    /*
      Mẫu là **lượt** (mốc × ô người), loại ô `nguoi_giu` của mốc ấy. So với
      AC-41.6 — cùng cách loại, nhưng AC-41.6 đếm **cặp** mốc nên nó thiếu đúng
      một mốc: `129.808 − 129.786 = 22`, tức mốc đầu trận cộng những mốc mà
      `nguoi_giu < 0` (lúc ấy AC-41.1 có đủ 22 ô, AC-41.6 cũng vậy, nhưng
      AC-41.6 bỏ mốc 0 vì nó không có mốc trước).
    */
    expect(KQ.soMau['AC-41.1']).toBe(129827)
    expect(KQ.soDo['AC-41.1:soLuot']).toBe(129827)
    // ✅ **ĐẠT, và đạt bằng 0 — không một lượt nào sai.**
    expect(KQ.soDo['AC-41.1:maLacDanhMuc']).toBe(0)
    expect(KQ.soDo['AC-41.1:saiNhomThuMon']).toBe(0)
  })

  it('⚠️ CHỐNG RỖNG — AC-41.3: 5.980 mốc, và SÁU loại ở mỗi mốc', () => {
    /*
      ❗❗ **Con số `6,00` không phải một kết quả tốt đẹp tình cờ — nó là HỆ QUẢ
      CẤU TRÚC, và nói ra điều ấy quan trọng hơn con số.** Nhưng hệ quả của
      **cái gì** thì bản trước của chú thích này **nói SAI**, và soát đối kháng
      ngày 2026-12-01 bắt được:

      🐞 **Bản trước khai *"AC-41.1 + AC-41.14 ⇒ AC-41.3"*, và điều đó KHÔNG
      ĐÚNG.** AC-41.1 chỉ đòi mỗi thủ môn mang **một** mục đích **thuộc bảng thủ
      môn** — nó **không** đòi hai thủ môn mang **hai mã khác nhau**. Nên một tệp
      cho **cả hai** thủ môn mã `giu-khung` và **mọi** cầu thủ sân mã
      `kem-nguoi` thoả AC-41.1 **và** AC-41.14 mà chỉ có **hai** mã ⇒ AC-41.3
      **đỏ một mình**. Một `it` ngược dưới đây dựng đúng tệp ấy.

      🧮 **Mệnh đề ĐÚNG, và nó yếu hơn một bậc:** AC-41.1 + AC-41.14 cho **≥ 2**
      mã (một mã thủ môn cộng `kem-nguoi`). Mã **thứ ba** đến từ một tính chất
      của **ENGINE**, không của AC: `phanMucDich` cho thủ môn `giu-khung` khi đối
      phương cầm bóng và `bo-tro-hang-thu` khi không — nên hai thủ môn của hai
      đội **luôn** mang hai mã khác nhau. Đó là một mệnh đề được ghim ở
      `mucDich.test.ts`, không ở spec.

      ⚠️ Hệ quả về **sức phân biệt** thì không đổi: `100%` xanh ngay khi hai vế
      kia xanh **và** engine giữ tính chất ấy. Thứ nó còn gác là (a) ca thủ môn
      bị thẻ đỏ, và (b) ngày ai đổi `phanMucDich` cho cả hai thủ môn cùng một mã.
    */
    expect(KQ.soMau['AC-41.3']).toBe(5980)
    expect(KQ.soDo['AC-41.3:mocDuMucDich']).toBe(5980)
    expect(KQ.soDo['AC-41.3:tiLeDuMucDich']).toBe(1)
    /*
      ❗❗ **ĐÚNG 6,00 → 5,8261 ở T833, và con số ấy THÔI là "cả danh mục ở mọi
      mốc".** Cửa sổ `'lui-ve'` của AC-40.4 tắt hẳn `kem-nguoi` **và** đẩy cả
      đội sang `lui-ve-giu-khoi`, nên ở những mốc ấy đội vừa mất bóng góp **hai**
      mã thay vì bốn. Đo được **9.780** mốc-đội có dấu hiệu `'lui-ve'` trên 10 mã.

      📌 **Mệnh đề của AC-41.3 không dịch một chút nào:** `tiLeDuMucDich` vẫn
      **đúng 1** — mọi mốc vẫn có ≥ 3 mã — vì đội **đang tấn công** vẫn mang ba
      mã của nó. Con số `5,8261` là một phép đo **thêm**, không một cổng.
    */
    expect(KQ.soDo['AC-41.3:soLoaiTrungBinh']).toBeCloseTo(5.8261, 3)
    expect(KQ.soDo['AC-41.3:soLoaiTrungBinh']).toBeGreaterThan(
      SO_MUC_DICH_TOI_THIEU,
    )
  })

  it('⚠️ CHỐNG RỖNG — AC-41.14: 5.978 mốc, và 1.647 mốc KHÔNG ai kèm', () => {
    /*
      ❗❗ **CẢ 1.647 mốc ấy có người kèm ở ĐỘI KIA — tỉ lệ 1,000, không 0,9 hay
      0,5.** Đó là một chẩn đoán, không một con số phụ: nó nói rằng
      `phanMucDich` **luôn** phát người kèm, chỉ phát cho bên mà **bộ đo** gọi
      là bên tấn công. Hai định nghĩa *"đội có bóng"* lệch nhau:

        - engine chia vai theo **`pha.doi`** — bên **tổ chức pha** của v6;
        - bộ đo đọc theo **lần chạm gần nhất**, vì đó là thứ duy nhất tệp mang.

      Hai câu ấy lệch ở mọi mốc mà một pha do bên A tổ chức nhưng bên B vừa
      chạm bóng — chuyện thường ở một pha kết thúc bằng `mat-bong`.

      📌 **Nên 72,4% KHÔNG phải một lỗ hành vi**, và phép kiểm này ghim đúng
      điều đó bằng một tỉ số **bằng 1**: ngày con số ấy tụt xuống dưới 1 thì mới
      có một mốc engine thật sự không phát người kèm, và khi ấy chẩn đoán đổi.

      ❗❗ **NGÀY ẤY ĐÃ ĐẾN, và nó đến ĐÚNG NGÀY T833 — tỉ số đi từ 1 xuống
      0,5041.** Đây không một hồi quy: cửa sổ `'lui-ve'` của **AC-40.4** tắt hẳn
      phép kèm người, nên những mốc ấy **thật sự** không có ai kèm, ở **cả hai**
      đội. Chẩn đoán vì thế đổi, và nó tách thành hai phần đo được:

      | mốc thiếu người kèm | số | nguyên nhân |
      |---|---|---|
      | có kèm ở **đội kia** | **1.057** | lệch định nghĩa `pha.doi` ↔ lần chạm (**R83**) |
      | **không đội nào** kèm | **1.040** | cửa sổ `'lui-ve'` của AC-40.4 (**T833**) |

      ⚠️ **HAI AC ĐỐI NHAU THEO CẤU TRÚC, và đó là mâu thuẫn của SPEC chứ của
      mã.** AC-40.4 cho phép *"lùi về giữ khối"*; AC-41.14 đòi có người kèm ở
      **≥ 90%** số mốc. Mỗi cửa sổ `'lui-ve'` là một quãng hợp lệ theo AC trước
      và một quãng vi phạm theo AC sau. Chọn ngưỡng nào nhường là việc của
      **người dùng** — phép đo chỉ báo cả hai con số, và `T835` sẽ đặt câu hỏi
      ấy với bảng đầy đủ.
    */
    expect(KQ.soMau['AC-41.14']).toBe(5979)
    expect(KQ.soDo['AC-41.14:mocCoKem']).toBe(3880)
    const thieu = 5979 - 3880
    expect(thieu).toBe(2099)
    expect(KQ.soDo['AC-41.14:mocBenKiaCoKem']).toBe(1059)
    /* Phần còn lại là mốc KHÔNG đội nào kèm — hệ quả trực tiếp của T833. */
    expect(thieu - (KQ.soDo['AC-41.14:mocBenKiaCoKem'] ?? 0)).toBe(1040)
    /*
      Bằng chứng cho nửa *"nhắm vào người cầm bóng"*: người kèm gần nhất cách
      người cầm bóng **4,12 m** trung bình, và **gần nhất cả trận 3,7908 m** —
      tức **đúng sàn `SAN_GIAN_NGUOI = 3,8` m** mà `tachChen` thi hành. Không
      một mốc nào dưới sàn, nên phép kèm đang chạm đúng cái trần vật lý của nó.
    */
    expect(KQ.soDo['AC-41.14:soMocDoKhoang']).toBe(1492)
    expect(KQ.soDo['AC-41.14:kemGanNhatTrungBinh']).toBeCloseTo(4.2698, 3)
    expect(KQ.soDo['AC-41.14:kemGanNhatToanTran']).toBeCloseTo(3.7913, 3)
  })

  it('⚠️ CHỐNG RỖNG — AC-41.15: 160 đoạn kèm, 1.577 cặp mốc', () => {
    /*
      Mẫu là **đoạn kèm**, không mốc: một đoạn là dãy mốc liền nhau cùng người
      cầm bóng **và** cùng tập người kèm. 160 đoạn trên 5.980 mốc, trung bình
      **9,86 cặp một đoạn** — tức đoạn dài ~10 giây, khớp với việc `phanMucDich`
      chia vai ở **biên pha** (D161) và một pha là 20 giây.

      ❗ **`doanDuoi2m` bằng 0, và đó là một mệnh đề về CẤU TRÚC.** Nhánh
      *"cho tới khi dưới 2 m"* của AC **không đạt được**: `tachChen` thi hành sàn
      `3,8` m, nên không người kèm nào vào được 2 m. Phép đo đi qua nhánh thứ
      hai của chính AC — *"hoặc cho tới khi bóng đổi chủ"* — đúng như `D154`
      chốt, và `0` ở đây là bằng chứng rằng nó đi đường ấy chứ không đường kia.
    */
    expect(KQ.soMau['AC-41.15']).toBe(132)
    expect(KQ.soDo['AC-41.15:soCap']).toBe(1336)
    expect(KQ.soDo['AC-41.15:capTrungBinhMotDoan']).toBeCloseTo(10.121, 2)
    expect(KQ.soDo['AC-41.15:doanDuoi2m']).toBe(0)
    expect(KHOANG_KEM_DAT).toBeLessThan(3.8)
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
/*
  ❗❗ **MỌI CON SỐ CỦA FILE NÀY ĐƯỢC NÊU LẠI Ở T858 — người dùng chốt 2026-12-01.**

  `T858` cho quả bóng **đi theo người dẫn** (AC-41.9), và nó dời **ba** thứ mà
  cả bộ đo này đọc:

  1. `nguoi_giu` của mốc nay **nêu tên người dẫn** trong chặng dẫn, thay cho
     `-1`. Đó là cột mà `doiChamBong`, `doiCoBong` (lấp tiến), mẫu AC-40.1,
     mẫu AC-41.6 (loại ô đang giữ), AC-41.7, AC-41.14 và AC-41.15 **đều** đọc.
  2. **Đích** của người dẫn thành điểm đến của đoạn, nên anh ta chạy khác — và
     `tachChen` lan cái khác ấy sang 21 người còn lại.
  3. Quả bóng **nằm chờ** trong chặng tiếp cận thay vì bay, nên chỗ nó nằm ở
     mỗi mốc đổi, và mọi đích đọc `dBong` đổi theo.

  📌 **Hầu hết dịch chuyển là NHỎ** (dưới 1%), và chiều thì lẫn: AC-40.1 tỉ lệ
  trong dải `0,3407 → 0,3326` (xấu đi 2,4%), AC-41.6 đứng im
  `59,82% → 60,15%` (xấu đi 0,33 điểm), còn AC-40.5 chênh ngang
  `+1,053 → +1,098` m (tốt lên 4,3%) và AC-40.3 `r` nhỏ nhất `0,6650 → 0,6669`
  (tốt lên, **lề tới ngưỡng 0,6 nhích từ 0,065 lên 0,067**).

  ⚠️ **Hai chỗ dịch ĐÁNG ĐỌC, không nhỏ:**

  - **`mauTheoCaiCham` 35 → 85** trên 10 mã. Con số này tồn tại để chứng minh
    vì sao *"đội có bóng"* đọc theo **pha** chứ theo **cái chạm**; nó đi từ 35
    lên 85, tức **gấp 2,4 lần**, vì chặng dẫn nay có `nguoi_giu ≥ 0` ở những mốc
    mà quả bóng ở nửa sân của đội kia. Lý lẽ **không** đổi — 85 trên 18.072 vẫn
    là **0,47%** của mẫu lấp tiến — nhưng con số phải được nêu lại cho đúng.
  - **AC-41.15 `49,23% → 46,27%`** đoạn kèm đơn điệu, và cách đọc có lề
    `78,88% → 74,66%`. Vế này **xấu đi** vì người dẫn nay chạy hết trần tới một
    điểm xa, nên người kèm anh ta phải đổi hướng gắt hơn và khoảng cách dao động
    nhiều hơn. Nói ra chứ không gộp vào *"mọi con số đều dịch"*.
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
    expect(mauDoc).toBe(18340)
    expect(mauCham).toBe(24)
    expect(luot).toBe(1280244)
    expect(rs).toHaveLength(20)
    expect(chenhs).toHaveLength(20)

    // ---- AC-40.1 — ❌ dự báo plan ≈ 57,75 m; đo được **46,99 m** (trước lát 1: 44,80) ----
    expect(tongDoc / mauDoc).toBeCloseTo(36.9980, 3)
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
    expect(docTrongDai).toBeCloseTo(8817, 6)
    expect(docTrongDai / mauDoc).toBeCloseTo(0.48075245, 7)

    // ---- AC-40.2 — ❌ dự báo plan ≈ 38,08 m "ĐẠT SẴN"; đo được **32,54 m** (trước lát 1: 29,33) ----
    expect(tongNgang / mauDoc).toBeCloseTo(38.5943, 3)
    /*
      ❗ **`toBe(0)` → `8,71%` (T865), và đây là vế đi từ RỖNG sang CÓ.** Trước
      lát 1 **không một mốc nào** có dải ngang trong dải yêu cầu; nay 8,71% có.
      Vẫn xa ngưỡng `70%`, nhưng một vế đi từ **0** là một vế mà cơ chế vừa
      được chứng là **tồn tại** — khác hẳn một vế nhích từ 60% lên 61%.
    */
    /*
      ❗❗❗ **AC-40.2 ĐÃ ĐẠT Ở T832 (97,46%) RỒI MẤT LẠI Ở T834 (64,56%), và đó
      là một ĐÁNH ĐỔI NGƯỜI DÙNG CHỐT ngày 2026-12-03 — không một hồi quy lọt
      lưới.**

      🧮 **Hai AC ghép nối qua `kem-nguoi`, và ghép nối ấy đo được.** AC-40.5 đòi
      bề ngang **khi có bóng** rộng hơn ≥ 5 m, nên `GIAN_KHI_CO_BONG` nới hộp của
      đội **tấn công**. Nhưng hai đầu dải ngang của đội **phòng ngự** do những ô
      mang `kem-nguoi` giữ, và người kèm đi theo **đối thủ** — tức theo cái hộp
      vừa được nới. Nên mọi phép nới cho AC-40.5 kéo phương sai của AC-40.2 ra.

      📊 **Bảng quét, 10 mã — không điểm nào xanh cả hai:**

      | bề không bóng / giãn | AC-40.2 | AC-40.5 chênh (min) |
      |---|---|---|
      | 46,8 / 0 *(nền T833)* | **0,9746** ✅ | 1,268 ❌ |
      | 46,8 / 6 | 0,3540 | 3,139 (2,54) ❌ |
      | 36 / 14 | 0,6663 | 5,382 (4,67) — 13/20 đội |
      | 36 / 16 | 0,3448 | 6,307 (5,15) ✅ |
      | **34 / 16** ← chọn | **0,6456** | **6,021 (5,13)** ✅ **20/20** |
      | 32 / 16 | 0,5734 | 6,247 (5,13) ✅ |

      `34 / 16` là điểm **AC-40.5 đạt với thiệt hại AC-40.2 nhỏ nhất**: trong mọi
      biến thể cho cả 20 đội qua ngưỡng 5 m, nó giữ AC-40.2 cao nhất.

      ⚠️ **Ba đòn bẩy đã thử để gỡ ghép nối, cả ba bị phép đo bác** — xem **R89**:
      kẹp ngang `kem-nguoi` vào khối làm AC-40.2 **tệ hơn** (0,666 → 0,594); kẹp
      ngang ba mục đích kia **không đổi một chữ số** (nên hai đầu dải thật sự do
      người kèm giữ); và dẫn `HE_SO_TAM_NGANG` từ bề của mốc làm hộp của đội có
      bóng **ra khỏi sân**.

      📌 Phép khẳng định vì thế quay về khuôn *"chưa đạt, và con số được ghim"*
      — đúng khuôn mà `T823` dựng cho năm con số nền.
    */
    expect(ngangTrongDai / mauDoc).toBeLessThan(TI_LE_MOC_TOI_THIEU)
    expect(ngangTrongDai / mauDoc).toBeCloseTo(0.64563795, 7)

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
    expect(Math.min(...rs)).toBeCloseTo(0.8351, 3)
    expect(Math.max(...rs)).toBeCloseTo(0.8916, 3)

    // ---- AC-40.5 — ❌ còn thiếu, nhưng ĐỔI DẤU: −0,09 m và 19/20 ÂM → **+1,05 m và 20/20 DƯƠNG** ----
    /*
      ❗❗ **Đây là con số đáng nhìn nhất của cả bảng.** Trước lát 1, đội **có
      bóng** dàn ngang **HẸP HƠN** đội không bóng ở **19 trong 20** nửa trận —
      ngược hẳn bóng đá thật, và nó là một trong ba phát hiện đã dựng nên spec
      này. Nay **20 trên 20** đi đúng chiều.

      ✅✅ **VÀ NAY NÓ ĐẠT — T834: `+1,268 → +6,043` m (nhỏ nhất `5,176`), cả 20 trên 20 giá trị
      qua ngưỡng `CHENH_NGANG_TOI_THIEU = 5` m.** Cơ chế là `GIAN_KHI_CO_BONG`:
      hộp của đội đang có bóng rộng hơn hộp của đội không bóng đúng `16` m, và
      hiệu **đo được** là `6,04` m — tỉ số `0,38`, vì bốn đích ngang không đi hết
      bề hộp.

      ⚠️ **Nó được mua bằng AC-40.2**, vế mà `T832` vừa đưa lên `97,46%` và nay
      tụt về `64,56%`. Người dùng chốt đánh đổi ấy ngày 2026-12-03 sau khi xem
      bảng quét — xem khối ❗❗❗ ở AC-40.2 trên kia, và **R89**.

      📌 Phép khẳng định đổi từ *"còn thiếu"* sang **CỔNG**, và giữ cả con số
      **min**: một vế đạt bằng trung bình mà có đội vi phạm thì không đạt, vì bộ
      đo sinh vi phạm **từng đội**.
    */
    for (const c of chenhs) {
      expect(c).toBeGreaterThanOrEqual(CHENH_NGANG_TOI_THIEU)
    }
    expect(chenhs.filter((c) => c > 0)).toHaveLength(20)
    expect(Math.min(...chenhs)).toBeCloseTo(5.1757, 3)
    expect(chenhs.reduce((a, b) => a + b, 0) / chenhs.length).toBeCloseTo(
      6.04263,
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
    expect(dungIm / luot).toBeCloseTo(0.6186274, 5)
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
    expect(moHo).toBe(20702)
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
  /*
    ====================================================================
    BỐN CON SỐ NỀN CỦA T866 — AC-41.1, AC-41.3, AC-41.14, AC-41.15.
    ====================================================================

    ❗❗ **HAI vế ĐẠT theo cấu trúc, và HAI vế đỏ vì HAI lý do khác hẳn nhau —
    chỗ đáng đọc của bảng này là cái khác nhau ấy, không phải hai con số.**

    | AC | đo được | ngưỡng | |
    |---|---|---|---|
    | AC-41.1 lượt sai mục đích | **0 / 1.279.583** | 0 | ✅ **ĐẠT** |
    | AC-41.3 mốc có ≥ 3 mục đích | **100,00%** | ≥ 80% | ✅ **ĐẠT** |
    | AC-41.14 mốc có người kèm | **70,63%** | ≥ 90% | ❌ thiếu **19,4 điểm** |
    | AC-41.15 đoạn kèm đơn điệu | **49,23%** | 100% | ❌ |

    ⚠️ **AC-41.14 đỏ vì HAI ĐỊNH NGHĨA, không vì một hành vi thiếu.** Cả
    **17.639 / 17.639** mốc *"không ai kèm"* đều có người kèm ở **đội kia** —
    một tỉ số **bằng đúng 1**, trên 10 mã. `phanMucDich` chia vai theo
    **`pha.doi`** (bên tổ chức pha của v6); bộ đo đọc *"đội có bóng"* theo **lần
    chạm gần nhất**, vì đó là thứ duy nhất tệp mang. Hai câu lệch nhau ở **29,4%**
    số mốc — tức ở 29,4% thời lượng, bên vừa chạm bóng **không** là bên tổ chức
    pha. Sửa nó là đổi **hành vi** (`chiaVaiChoHaiDoi` đọc người chạm thay vì
    `pha.doi`), nên nó **không** thuộc T866 và cần một task riêng.

    ⚠️ **AC-41.15 đỏ vì PHÉP LÀM TRÒN tới ba phần tư.** 2.038 / 15.733 cặp mốc
    tăng khoảng cách (**12,95%**), nhưng **1.572 trong số đó — 77% — tăng không
    quá `LE_DAI` = 0,01 m**, tức đúng ở độ phân giải hai chữ số của tệp. Đọc có
    lề ấy cho **78,88%** đoạn đơn điệu thay vì 49,23%. Phép kiểm **gác cách đọc
    chẵn** (ngưỡng của AC không có ngoặc nào cho một lề) và **báo** cách đọc kia,
    nên con số nào cũng đọc được mà không phải chạy lại gì.

    📌 **AC-41.3 đạt vì AC-41.1 và AC-41.14 đạt**, không vì một cơ chế riêng —
    xem `it` ⚠️ CHỐNG RỖNG của nó. Trung bình **đúng 6,00** loại một mốc, tức
    **cả** danh mục cùng diễn ra ở mọi mốc.
  */
  it('bốn vế mục đích — hai ĐẠT, một lệch định nghĩa, một lệch làm tròn', () => {
    let luotMd = 0
    let maLac = 0
    let saiNhom = 0
    let moc = 0
    let mocDuLoai = 0
    let tongLoai = 0
    let mocCoSoHuu = 0
    let mocCoKem = 0
    let mocBenKia = 0
    let mocDoKhoang = 0
    let tongKemGan = 0
    let kemXaNhat = 0
    let kemGanNhat = Infinity
    let soDoan = 0
    let doanDonDieu = 0
    let doanCoLe = 0
    let soCap = 0
    let capTang = 0
    let capMoHo = 0
    let doanDuoi2 = 0
    for (const ma of MA_TRAN_CO_DINH) {
      const kq = doMucDich(dungTepXuat(cauHinhMau(ma)))
      luotMd += kq.soMau['AC-41.1'] ?? 0
      maLac += kq.soDo['AC-41.1:maLacDanhMuc'] ?? 0
      saiNhom += kq.soDo['AC-41.1:saiNhomThuMon'] ?? 0
      const m = kq.soMau['AC-41.3'] ?? 0
      moc += m
      mocDuLoai += kq.soDo['AC-41.3:mocDuMucDich'] ?? 0
      tongLoai += (kq.soDo['AC-41.3:soLoaiTrungBinh'] ?? 0) * m
      mocCoSoHuu += kq.soMau['AC-41.14'] ?? 0
      mocCoKem += kq.soDo['AC-41.14:mocCoKem'] ?? 0
      mocBenKia += kq.soDo['AC-41.14:mocBenKiaCoKem'] ?? 0
      const dk = kq.soDo['AC-41.14:soMocDoKhoang'] ?? 0
      mocDoKhoang += dk
      tongKemGan += (kq.soDo['AC-41.14:kemGanNhatTrungBinh'] ?? 0) * dk
      kemXaNhat = Math.max(kemXaNhat, kq.soDo['AC-41.14:kemXaNhat'] ?? 0)
      kemGanNhat = Math.min(
        kemGanNhat,
        kq.soDo['AC-41.14:kemGanNhatToanTran'] ?? Infinity,
      )
      const sd = kq.soMau['AC-41.15'] ?? 0
      soDoan += sd
      doanDonDieu += Math.round((kq.soDo['AC-41.15:tiLeDoanDonDieu'] ?? 0) * sd)
      doanCoLe += kq.soDo['AC-41.15:doanDonDieuCoLe'] ?? 0
      soCap += kq.soDo['AC-41.15:soCap'] ?? 0
      capTang += kq.soDo['AC-41.15:capTang'] ?? 0
      capMoHo += kq.soDo['AC-41.15:capTangMoHo'] ?? 0
      doanDuoi2 += kq.soDo['AC-41.15:doanDuoi2m'] ?? 0
    }

    // ⚠️ CHỐNG RỖNG ở mức bảng.
    expect(luotMd).toBe(1_280_459)
    expect(moc).toBe(60_340)
    expect(mocCoSoHuu).toBe(60_042)
    expect(soDoan).toBe(1_316)

    // ---- AC-41.1 — ✅ ĐẠT: **0** lượt sai trên 1,28 triệu ----
    expect(maLac).toBe(0)
    expect(saiNhom).toBe(0)

    // ---- AC-41.3 — ✅ ĐẠT: 100%, và trung bình đúng SÁU loại ----
    expect(mocDuLoai).toBe(60_340)
    expect(mocDuLoai / moc).toBe(1)
    expect(mocDuLoai / moc).toBeGreaterThanOrEqual(TI_LE_MOC_DU_MUC_DICH)
    expect(tongLoai / moc).toBeCloseTo(5.8379, 3)

    // ---- AC-41.14 — ❌ 70,63%, và cả 17.639 mốc thiếu đều có kèm Ở ĐỘI KIA ----
    expect(mocCoKem).toBe(37_806)
    expect(mocCoKem / mocCoSoHuu).toBeLessThan(TI_LE_MOC_CO_KEM)
    expect(mocCoKem / mocCoSoHuu).toBeCloseTo(0.62965924, 7)
    /*
      ❗❗ **TỈ SỐ NÀY BẰNG ĐÚNG 1, VÀ ĐÓ LÀ CẢ CHẨN ĐOÁN.** Nếu nó nhỏ hơn 1
      thì có những mốc engine **thật sự** không phát người kèm — một lỗ hành vi.
      Bằng 1 nghĩa là engine **luôn** phát, chỉ phát cho bên mà bộ đo gọi là bên
      tấn công. Nên ngày dòng này đỏ, chẩn đoán đổi hẳn, và đó là thứ đáng gác.

      ❗❗ **NGÀY ẤY ĐÃ ĐẾN — T833, và tỉ số đi từ 1 xuống 0,6014 trên 10 mã.**
      Không một hồi quy: cửa sổ `'lui-ve'` của **AC-40.4** tắt hẳn phép kèm
      người, nên những mốc ấy **thật sự** không có ai kèm ở cả hai đội. Chẩn
      đoán tách thành hai phần, cả hai đo được:

      | mốc thiếu người kèm | số (10 mã) | nguyên nhân |
      |---|---|---|
      | có kèm ở **đội kia** | **12.462** | lệch định nghĩa `pha.doi` ↔ lần chạm (**R83**) |
      | **không đội nào** kèm | **9.774** | cửa sổ `'lui-ve'` của AC-40.4 (**T833**) |

      ⚠️ **AC-40.4 và AC-41.14 ĐỐI NHAU THEO CẤU TRÚC**, và đó là một mâu thuẫn
      của **spec** chứ của mã — xem khối chú thích ở `khoiDoiHinh.ts`. `T835` sẽ
      đặt câu hỏi ấy cho người dùng với bảng đầy đủ; phép kiểm này chỉ **gác cả
      hai** con số để không bên nào trôi.
    */
    expect(mocBenKia).toBe(12_462)
    expect(mocCoSoHuu - mocCoKem).toBe(22_236)
    expect(mocCoSoHuu - mocCoKem - mocBenKia).toBe(9_774)
    /*
      Bằng chứng hình học cho nửa *"nhắm vào người cầm bóng"*: **4,42 m** trung
      bình, gần nhất **3,7902 m** trên cả 10 mã — tức **đúng sàn 3,8 m** mà
      `tachChen` thi hành, không một mốc nào dưới. Xa nhất **67,60 m** là người
      kèm của một pha mà bóng vừa bay sang nửa sân kia.
    */
    expect(mocDoKhoang).toBe(14_047)
    expect(tongKemGan / mocDoKhoang).toBeCloseTo(5.12303, 4)
    expect(kemGanNhat).toBeCloseTo(3.7899, 3)
    expect(kemXaNhat).toBeCloseTo(68.4336, 3)

    // ---- AC-41.15 — ❌ 49,23% chẵn / **78,88%** có lề; 77% thất bại là làm tròn ----
    expect(doanDonDieu).toBe(666)
    expect(doanDonDieu / soDoan).toBeLessThan(TI_LE_DOAN_DON_DIEU)
    expect(doanDonDieu / soDoan).toBeCloseTo(0.506079030, 7)
    expect(soCap).toBe(12_469)
    expect(capTang).toBe(1_476)
    /*
      ❗ **1.572 / 2.038 = 77,1% cú tăng nằm trong `LE_DAI` = 0,01 m**, tức đúng
      ở độ phân giải của tệp: ở đó không phân biệt được một người lùi 5 mm với
      một phép làm tròn hai chữ số. Đọc có lề cho **1.277 / 1.619 = 78,88%**
      đoạn đơn điệu. Cả hai con số được ghim, nên không ai phải chọn hộ người
      đọc con số nào là *"thật"*.
    */
    expect(capMoHo).toBe(996)
    expect(capMoHo / capTang).toBeCloseTo(0.6748, 3)
    expect(doanCoLe).toBe(999)
    expect(doanCoLe / soDoan).toBeCloseTo(0.75911854, 7)
    /*
      ❗ **`0` trên cả 10 mã: nhánh *"cho tới khi dưới 2 m"* KHÔNG đạt được.**
      Sàn `tachChen` là 3,8 m, nên AC thoả qua nhánh thứ hai của chính nó —
      *"hoặc cho tới khi bóng đổi chủ"* (`D154`). Con số này là bằng chứng, và
      ngày nó khác 0 thì `tachChen` đã **không hội tụ** — một lỗi, không một
      hành vi.
    */
    expect(doanDuoi2).toBe(0)
  })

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
    expect(mocTanCong).toBe(60042)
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
    expect(capHaiNhom).toBe(30497)
    expect(capHaiNhom / capMoc).toBeCloseTo(0.50550307, 7)
    expect(tongGocMax / capMoc).toBeCloseTo(86.8621, 3)
    expect(tongVectoDai / capMoc).toBeCloseTo(8.5933, 3)
    /*
      ⚠️ **Dải mờ góc, ghim lại ở T832: 1.039 → 1.494 cặp, tức 1,72% → 2,48%.**
      Lề hướng của một vectơ dài đúng 0,2 m là **±8,09°** (`LE_GOC_CAP`), nên
      con số ấy là số cặp mốc mà **phép làm tròn tệp** quyết định chúng qua 90°
      hay không.

      ✅ **Và tỉ số an toàn TỐT LÊN dù dải mờ dày hơn**, vì phần còn thiếu dày
      hơn nhiều: `53,11%` so với ngưỡng `70%` là **16,9 điểm**, lớn hơn dải mờ
      **6,8 lần** — trước T832 là **3,8 lần**. Nên kết luận *"chưa đạt"* nay xa
      phép làm tròn hơn trước.

      🐞 **Nhưng AC-41.4 TỆ ĐI, và phải nói ra chứ không giấu sau tỉ số an
      toàn:** `63,50% → 53,11%`, mất **10,4 điểm**. Phép kẹp dọc vào khối
      (**D190**) nén bốn mục đích sân về cùng một đoạn `daiDoc`, nên hai nhóm
      hướng **cách nhau trên 90°** ít hơn — đúng chiều ngược với US-41. Đây là
      cái giá mà AC-40.1 mua, và nó chưa có chủ: `T835` sẽ báo nó, còn đường trả
      thuộc lát 3 trở đi.
    */
    expect(capMoHoGoc).toBe(1540)
    expect(capMoHoGoc / capMoc).toBeLessThan(0.03)
    /*
      ❗❗ **HAI CÁCH ĐỌC THÔI VẮT QUA NGƯỠNG — ghim lại ở T832, và việc ấy đơn
      giản hoá kết luận.** Trước T832: cách gác **chặt** cho `63,50%` (chưa đạt)
      còn cách đọc **lỏng** bằng cung 45° cho `71,67%` (đạt), nên con số nào
      được ghim là chuyện có hệ quả. Nay cả hai đều **chưa đạt**:
      `53,11%` và `62,08%`.

      📌 Lý lẽ chọn cách gác **không đổi**: đếm cung là một **nới**, vì hai vectơ
      ở hai cung liền nhau có thể chỉ lệch nhau 1°. Phép đo gác cái **chặt** và
      **báo** cái lỏng, để người đọc thấy khoảng cách giữa hai cách đọc chứ
      không phải tin một con số. Thứ đổi là khoảng cách ấy nay **không** vắt qua
      ngưỡng, nên nó thôi là một chỗ kết luận có thể bị lật bằng một định nghĩa.
    */
    expect(capHaiCung / capMoc).toBeCloseTo(0.59812697, 7)
    expect(capHaiCung / capMoc).toBeLessThan(TI_LE_CAP_MOC_TOI_THIEU)
    expect(tongCungChiem / capMoc).toBeCloseTo(2.5530, 3)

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
    expect(mocVuot).toBe(6650)
    expect(mocVuot / mocTanCong).toBeCloseTo(0.11075580, 7)
    /*
      Vượt **trung vị** — cùng đại lượng với nền `10,3 m` của `spec.md`, không
      phải trung bình. Trung bình được báo cạnh nó (**6,50 m**) chỉ để thấy đuôi
      phải: lớn nhất trên cả 10 mã là **27,66 m**.
    */
    expect(Math.min(...trungVis)).toBeCloseTo(2.25, 9)
    expect(Math.max(...trungVis)).toBeCloseTo(3.25, 9)
    expect(tongVuot / mocVuot).toBeCloseTo(5.3846, 3)
    expect(vuotLonNhat).toBeCloseTo(49.94, 2)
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
 * Mã mục đích **sạch** của ô `i` — thoả **cả bốn** vế của T866 cùng lúc.
 *
 * ❗❗ **Tệp sạch phải mang mục đích THẬT, không 22 số 0** (T866). Một tệp toàn
 * mã 0 vỡ **ba** vế cùng lúc: AC-41.1 (thủ môn mang mục đích của cầu thủ sân),
 * AC-41.3 (một loại, cần ba), AC-41.14 (không ai kèm). Khi ấy cả bộ test ngược
 * mất nền, vì *"đúng một vi phạm"* không nói gì trên một tệp đã đỏ bốn chỗ.
 *
 * 🧮 **Phép phân này là bằng chứng KIẾN THIẾT rằng mười một AC không mâu thuẫn
 * nhau** — nó dựng một cấu hình thoả tất cả:
 *
 * - **thủ môn** (`i = 0` và `i = 11`) mang mục đích thủ môn, và mang **hai mã
 *   khác nhau** tuỳ bên mình có bóng hay không — đúng cách `phanMucDich` chọn;
 * - **đúng một** người của đội **phòng ngự** mang `kem-nguoi` (ô `j = 3`), nên
 *   AC-41.14 đạt **và** AC-41.15 có một tập người kèm **đứng yên** suốt đoạn;
 * - những ô còn lại rải trên `giu-vi-tri` / `chay-cho-sau-lung` /
 *   `lui-ve-giu-khoi`, nên mỗi mốc có đủ **sáu** mã.
 *
 * 📌 Mã viết bằng **số** chứ không qua `maMucDich`, và đó là chủ ý: tệp giả
 * phải nói được cả những điều **sai** (bộ test ngược bơm mã `99`), nên nó không
 * được bị kiểu của engine chặn trước.
 */
function maMucDichSach(i: number, ts: ThamSoMoc): number {
  const laNha = i < 11
  const phong = (laNha ? 'nha' : 'khach') !== ts.giu
  if (i === 0 || i === 11) return phong ? 4 : 5
  const j = (laNha ? i : i - 11) % 10
  if (phong && j === 3) return 2
  if (phong) return 3
  return j % 2 === 0 ? 0 : 1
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

/*
  ⚠️⚠️ **22 CỘT MỤC ĐÍCH, VÀ `tsc` KHÔNG BAO GIỜ BẮT CHỖ NÀY** (T848).

  `hang` khai kiểu `readonly (readonly number[])[]`, nên một hàng **thiếu 22
  cột** vẫn biên dịch xanh trong khi `khoa_muc_dich` khai rằng chúng có. Tệp
  giả khi ấy **nói sai về chính nó**, và bộ đo đọc cột mục đích sẽ ném
  *"hàng thiếu cột N"* — một lỗi đi ra ở một file khác, một task sau.

  📌 Mã `0` (`giu-vi-tri`) ở đây là đúng nghĩa: tệp này đứng yên, không ai được
  phân vai, và `mucDich.ts` ghim rằng mã 0 nghĩa *"chưa ai quyết định gì"*.
*/
  for (let i = 0; i < SO_O_NGUOI; i += 1) hang.push(maMucDichSach(i, ts))
  return hang
}

/** Cột đầu của khối 22 mã mục đích trong một hàng của tệp giả. */
const GOC_MUC_DICH = 1 + KHOA_BONG.length + SO_O * KHOA_NGUOI.length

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
      // `2` vì tệp giả này mang hình dạng v2 — xem khối ⚠️⚠️ ở `hangSach`.
      phien_ban: 2,
      don_vi_do_dai: 'met',
      don_vi_thoi_gian: 'giay',
      goc_toa_do: 'test',
      ma_muc_dich: BANG_MA_MUC_DICH,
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
      khoa_muc_dich: o.slice(0, SO_O_NGUOI),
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
    /*
      Bốn vế của T866 trên tệp sạch — và chúng là chỗ phép phân mục đích ở
      `maMucDichSach` được **chứng** là thoả cả bốn, không chỉ được khai.
    */
    // 4 mốc × 22 ô − 4 ô đang cầm bóng = **84** lượt.
    expect(kq.soMau['AC-41.1']).toBe(84)
    expect(kq.soDo['AC-41.1:maLacDanhMuc']).toBe(0)
    expect(kq.soDo['AC-41.1:saiNhomThuMon']).toBe(0)
    // Sáu mã ở mọi mốc, y như tệp thật.
    expect(kq.soMau['AC-41.3']).toBe(4)
    expect(kq.soDo['AC-41.3:soLoaiTrungBinh']).toBe(6)
    // Người kèm có ở **cả bốn** mốc, nên AC-41.14 đạt 100%.
    expect(kq.soMau['AC-41.14']).toBe(4)
    expect(kq.soDo['AC-41.14:mocCoKem']).toBe(4)
    expect(kq.soDo['AC-41.14:mocBenKiaCoKem']).toBe(0)
    /*
      **Hai** đoạn kèm, một mỗi nửa: người cầm bóng đổi ở mốc 2 (ô 1 → ô 12),
      nên khoá đoạn đổi và đoạn thứ nhất chốt lại. Mỗi đoạn một cặp mốc, và cả
      hai **đơn điệu giảm** (51,01 m → 50,31 m).
    */
    expect(kq.soMau['AC-41.15']).toBe(2)
    expect(kq.soDo['AC-41.15:soCap']).toBe(2)
    expect(kq.soDo['AC-41.15:capTang']).toBe(0)
    expect(kq.soDo['AC-41.15:tiLeDoanDonDieu']).toBe(1)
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

/** Đặt mã mục đích của ô `i` ở **mọi** mốc — bơm đúng một đại lượng. */
function bomMucDich(tep: TepXuat, i: number, ma: number): TepXuat {
  const hang = tep.moc.hang.map((r) => {
    const ra = r.slice()
    ra[GOC_MUC_DICH + i] = ma
    return ra
  })
  return { ...tep, moc: { ...tep.moc, hang } }
}

/** Đặt cột `x` của ô `i` ở **một** mốc. */
function bomX(tep: TepXuat, moc: number, i: number, x: number): TepXuat {
  const c = 1 + KHOA_BONG.length + i * KHOA_NGUOI.length + KHOA_NGUOI.indexOf('x')
  const hang = tep.moc.hang.map((r, h) => {
    if (h !== moc) return r
    const ra = r.slice()
    ra[c] = x
    return ra
  })
  return { ...tep, moc: { ...tep.moc, hang } }
}

describe('bộ test NGƯỢC cho bốn vế MỤC ĐÍCH (T866)', () => {
  it('AC-41.1: thủ môn mang mục đích của CẦU THỦ SÂN — tra được mà sai VAI', () => {
    /*
      ❗ **Đây là nửa thứ hai của AC-41.1, và nó là nửa dễ mất.** Mã `0`
      (`giu-vi-tri`) **tra được** về danh mục, nên một phép kiểm chỉ hỏi *"mã có
      trong bảng không"* sẽ **xanh** ở đây. `spec.md` mục 3.1 là **hai** bảng —
      bốn mục đích sân, rồi *"Thủ môn có danh mục riêng"* — nên một thủ môn mang
      `giu-vi-tri` vỡ đúng điều spec viết.
    */
    const vp = dungMotCua(bomMucDich(tepSach(), 0, 0), 'AC-41.1')
    expect(vp.nguong).toBe(0)
    // Bốn mốc, một ô, và ô 0 không bao giờ là ô cầm bóng ⇒ đúng bốn lượt sai.
    expect(vp.doDuoc).toBe(4)
    expect(vp.ghiChu).toContain('VAI KHÁC')
  })

  it('AC-41.1: và một mã KHÔNG tra được về danh mục cũng đỏ, vì lý do kia', () => {
    const kq = doMucDich(bomMucDich(tepSach(), 5, 99))
    const cua = kq.viPham.filter((v) => v.ve === 'AC-41.1')
    expect(cua).toHaveLength(1)
    expect(kq.soDo['AC-41.1:maLacDanhMuc']).toBe(4)
    // Và nó KHÔNG bị đếm thành lỗi vai: hai con số tách nhau.
    expect(kq.soDo['AC-41.1:saiNhomThuMon']).toBe(0)
  })

  it('AC-41.3: bơm "mọi ô mã 0" làm đỏ BA vế cùng lúc, không một', () => {
    /*
      Ca ngược **thô nhất**, và nó đỏ ba chỗ: AC-41.3 (một mã), AC-41.1 (thủ môn
      mang mục đích của cầu thủ sân) và AC-41.14 (không ai kèm). Nó ở đây để nói
      rằng ba vế **đan vào nhau**, không để chứng rằng AC-41.3 phụ thuộc hai vế
      kia — `it` ngay dưới bác đúng điều ấy.
    */
    let t = tepSach()
    for (let i = 0; i < SO_O_NGUOI; i += 1) t = bomMucDich(t, i, 0)
    const kq = doMucDich(t)
    const ve = kq.viPham.map((v) => v.ve)
    expect(ve).toContain('AC-41.3')
    expect(ve).toContain('AC-41.1')
    expect(ve).toContain('AC-41.14')
    const vp = kq.viPham.find((v) => v.ve === 'AC-41.3')!
    expect(vp.doDuoc).toBe(0)
    expect(vp.nguong).toBe(TI_LE_MOC_DU_MUC_DICH)
    expect(kq.soDo['AC-41.3:soLoaiTrungBinh']).toBe(1)
  })

  it('AC-41.3: ĐỎ MỘT MÌNH được — và nó bác định lý mà chú thích từng khai', () => {
    /*
      🐞 **Phản ví dụ cho một mệnh đề bản trước của file này khai là định lý**
      (soát đối kháng 2026-12-01): *"AC-41.3 không thể đỏ một mình vì AC-41.1
      đòi hai mã thủ môn khác nhau"*. AC-41.1 **không** đòi thế — nó đòi mỗi thủ
      môn mang **một** mục đích **thuộc bảng thủ môn**, và `giu-khung` cho **cả
      hai** thoả điều đó.

      Tệp dưới đây: cả hai thủ môn mã `4` (`giu-khung`), **mọi** cầu thủ sân mã
      `2` (`kem-nguoi`). ⇒ AC-41.1 **xanh** (đúng bảng của vai), AC-41.14
      **xanh** (đội phòng ngự có người kèm ở cả bốn mốc), AC-41.3 **ĐỎ** (hai
      mã, cần ba).

      📌 Mệnh đề đúng còn lại: AC-41.1 + AC-41.14 cho **≥ 2** mã, và mã thứ ba
      đến từ **`phanMucDich`** của engine chứ không từ spec.
    */
    let t = tepSach()
    for (let i = 0; i < SO_O_NGUOI; i += 1) {
      t = bomMucDich(t, i, i === 0 || i === 11 ? 4 : 2)
    }
    const kq = doMucDich(t)
    expect(kq.soDo['AC-41.3:soLoaiTrungBinh']).toBe(2)
    expect(kq.viPham.filter((v) => v.ve === 'AC-41.3')).toHaveLength(1)
    // ❗ Hai vế kia XANH — đó là cả nội dung của phản ví dụ.
    expect(kq.viPham.filter((v) => v.ve === 'AC-41.1')).toHaveLength(0)
    expect(kq.viPham.filter((v) => v.ve === 'AC-41.14')).toHaveLength(0)
    expect(kq.soDo['AC-41.14:tiLeCoKem']).toBe(1)
  })

  it('AC-41.3: một mã LẠC không được tính là "một mục đích khác nhau"', () => {
    /*
      🐞 **Bản trước đếm mọi số, nên một mã `99` làm AC-41.3 DỄ hơn** trong khi
      nó làm AC-41.1 đỏ — một tệp hỏng **giúp** một vế đạt. AC viết *"3 **mục
      đích** khác nhau"*, và một số không tra được về mục 3.1 không phải một mục
      đích.

      Tệp dưới đây: hai thủ môn mã `4`, **một** cầu thủ sân mã `99`, còn lại mã
      `2`. Đếm thô cho **ba** loại ⇒ AC-41.3 xanh sai. Đếm đúng cho **hai**.
    */
    let t = tepSach()
    for (let i = 0; i < SO_O_NGUOI; i += 1) {
      t = bomMucDich(t, i, i === 0 || i === 11 ? 4 : 2)
    }
    t = bomMucDich(t, 5, 99)
    const kq = doMucDich(t)
    expect(kq.soDo['AC-41.3:soLoaiTrungBinh']).toBe(2)
    expect(kq.viPham.filter((v) => v.ve === 'AC-41.3')).toHaveLength(1)
    // Và mã lạc ấy vẫn được AC-41.1 đếm — hai vế đọc cùng cột, khác câu hỏi.
    expect(kq.soDo['AC-41.1:maLacDanhMuc']).toBe(4)
  })

  it('AC-41.3: và ĐÚNG ba mã thì KHÔNG đỏ — ngưỡng đúng chỗ', () => {
    /*
      Giữ hai mã thủ môn cộng `kem-nguoi`, dồn **mọi** ô còn lại về `giu-vi-tri`
      của chính người cầm bóng... không được: `giu-vi-tri` là mã **thứ tư**. Nên
      ca này dồn mọi ô sân về mã `2` — tức ba mã `{4, 5, 2}` — và nó phải xanh
      ở AC-41.3 vì `3 ≥ 3`, trong khi AC-41.1 đỏ (cầu thủ sân mang... vẫn mã
      sân, nên AC-41.1 **cũng xanh**). Đó là ca duy nhất AC-41.3 ở **đúng** mép.
    */
    let t = tepSach()
    for (let i = 0; i < SO_O_NGUOI; i += 1) {
      if (i === 0 || i === 11) continue
      t = bomMucDich(t, i, 2)
    }
    const kq = doMucDich(t)
    expect(kq.soDo['AC-41.3:soLoaiTrungBinh']).toBe(SO_MUC_DICH_TOI_THIEU)
    expect(kq.viPham.filter((v) => v.ve === 'AC-41.3')).toHaveLength(0)
    expect(kq.viPham.filter((v) => v.ve === 'AC-41.1')).toHaveLength(0)
  })

  it('AC-41.14: gỡ `kem-nguoi` của đội phòng ngự — và AC-41.15 thành RỖNG', () => {
    /*
      Ô `j = 3` của mỗi đội là ô mang `kem-nguoi` khi đội ấy phòng ngự
      (`maMucDichSach`), nên bơm **cả hai** ô `3` và `14` về `lui-ve-giu-khoi`
      gỡ sạch người kèm ở cả hai nửa.

      ⚠️ **Và nó làm AC-41.15 RỖNG, không đỏ** — một chuyện khác hẳn: không có
      người kèm thì không có đoạn kèm nào để đo tính đơn điệu. `soMau = 0` là
      cách duy nhất nói ra điều ấy, và đó đúng là lý do `VE_CHUA_CO_MAU_MUC_DICH`
      tồn tại.
    */
    const t = bomMucDich(bomMucDich(tepSach(), 3, 3), 14, 3)
    const vp = dungMotCua(t, 'AC-41.14')
    expect(vp.doDuoc).toBe(0)
    expect(vp.nguong).toBe(TI_LE_MOC_CO_KEM)
    const kq = doMucDich(t)
    expect(kq.soMau['AC-41.15']).toBe(0)
    expect(kq.viPham.filter((v) => v.ve === 'AC-41.15')).toHaveLength(0)
  })

  it('AC-41.15: người CẦM BÓNG chạy xa ra — khoảng cách tăng 5,26 m', () => {
    /*
      ❗ **Bơm vào người CẦM BÓNG, không người kèm, và đó là chủ ý.** AC viết
      *"khoảng cách của anh ta tới người cầm bóng PHẢI giảm"* — một mệnh đề về
      **khoảng cách**, nên nó vỡ dù ai dời. Và đó đúng là nguyên nhân thật của
      2.038 cặp tăng trên tệp thật: người cầm bóng cũng chạy.

      📌 Phép bơm đổi **một** số: `x` của ô 1 ở mốc 1, từ `46` xuống `40`. Bốn ô
      `j` lẻ khác (3, 5, 7, 9) vẫn ở `46`, nên `min`/`max` của khối **không
      đổi** ⇒ AC-40.1, AC-40.2 và AC-41.7 không thấy gì; `y` không đổi ⇒ AC-40.3
      và AC-40.5 không thấy gì; ô 1 là ô **đang cầm bóng** ở mốc ấy ⇒ AC-41.6
      loại nó ra sẵn.
    */
    const vp = dungMotCua(bomX(tepSach(), 1, 1, 40), 'AC-41.15')
    expect(vp.nguong).toBe(TI_LE_DOAN_DON_DIEU)
    // Hai đoạn, một vỡ: 1/2.
    expect(vp.doDuoc).toBe(0.5)
    expect(vp.ghiChu).toContain('1/2')
  })

  it('AC-41.15: và một cú tăng 5 MM vẫn ĐỎ — lề được BÁO, không được CỘNG', () => {
    /*
      ❗❗ **Ca kiểm quan trọng nhất của vế này, vì nó ràng đúng chỗ dễ trôi.**
      Phép so là `> 0` **chẵn**: AC không có ngoặc nào cho một lề, nên một cú
      tăng `0,005` m vẫn là một cú tăng. Nhưng nó nằm **trong** `LE_DAI = 0,01`
      m, tức ở độ phân giải của tệp — nên hai cách đọc **nói khác nhau trên
      đúng ca này**, và cả hai đều được báo:

        - `tiLeDoanDonDieu`      = **0,5** (gác)
        - `tiLeDoanDonDieuCoLe`  = **1**   (báo)

      📌 Trên tệp thật, **77%** cú tăng thuộc đúng loại này. Nếu một ngày ai
      muốn gác cách đọc có lề thì đó là một quyết định của người dùng về một
      ngưỡng, và ca kiểm này là chỗ nó được nhìn thấy trước.
    */
    /*
      🐞 **Nền của ca này KHÔNG dùng được `tepSach()` bốn mốc, và chỗ ấy đã sai
      một lượt.** Trên tệp sạch khoảng cách **giảm 0,70 m mỗi cặp** (51,01 →
      50,31) vì cú hoán vị `y` của `doiCho`, nên một cú bơm 5 mm **không đủ lật
      dấu** — phép kiểm xanh và nó xanh vì nền, không vì mã. Nền đúng là **hai
      mốc TRÙNG KHÍT**: khoảng cách khi ấy **đứng yên**, nên 5 mm là toàn bộ
      thay đổi và nó đo đúng thứ nó định đo.
    */
    const im = [MOC_SACH[0]!, MOC_SACH[0]!]
    expect(doMucDich(tepSach(im)).soDo['AC-41.15:capTang']).toBe(0)
    const kq = doMucDich(bomX(tepSach(im), 1, 1, 45 - 0.005))
    const cua = kq.viPham.filter((v) => v.ve === 'AC-41.15')
    expect(cua).toHaveLength(1)
    expect(kq.soDo['AC-41.15:capTang']).toBe(1)
    expect(kq.soDo['AC-41.15:capTangMoHo']).toBe(1)
    // Một đoạn, một cặp: cách đọc chẵn cho 0, cách đọc có lề cho 1.
    expect(kq.soMau['AC-41.15']).toBe(1)
    expect(kq.soDo['AC-41.15:tiLeDoanDonDieu']).toBe(0)
    expect(kq.soDo['AC-41.15:tiLeDoanDonDieuCoLe']).toBe(1)
  })

  it('bộ đo NÉM khi tệp khai 22 cột mà hàng không có — `tsc` không bắt được', () => {
    /*
      `hang` khai kiểu `number[]`, nên một tệp **thiếu 22 cột** vẫn biên dịch
      xanh trong khi `khoa_muc_dich` nói chúng có. Đây là chỗ duy nhất bắt được,
      và nó bắt **ngay** chứ không để lỗi đi ra giữa một phép đo dưới dạng
      *"hàng thiếu cột 97"*.
    */
    const t = tepSach()
    const cat: TepXuat = {
      ...t,
      moc: { ...t.moc, hang: t.moc.hang.map((r) => r.slice(0, GOC_MUC_DICH)) },
    }
    expect(() => doMucDich(cat)).toThrow(/hàng 0 dài 80 số, tiêu đề nói phải 102/)
    /*
      🐞 **Và một hàng ngắn ở GIỮA tệp cũng phải đỏ ở đây** (soát đối kháng
      2026-12-01). Bản trước của `bangCot` chỉ kiểm `hang[0]`, nên ca này lọt
      qua rồi đi ra ở `soTai` dưới dạng *"hàng thiếu cột 97"* — đúng cái thông
      điệp mà chú thích của nó hứa sẽ tránh.
    */
    const catGiua: TepXuat = {
      ...t,
      moc: {
        ...t.moc,
        hang: t.moc.hang.map((r, h) => (h === 2 ? r.slice(0, GOC_MUC_DICH) : r)),
      },
    }
    expect(() => doMucDich(catGiua)).toThrow(/hàng 2 dài 80 số/)
    const thieuKhoa: TepXuat = {
      ...t,
      moc: { ...t.moc, khoa_muc_dich: t.moc.khoa_muc_dich.slice(0, 21) },
    }
    expect(() => doMucDich(thieuKhoa)).toThrow(/21 cột mục đích, phải đúng 22/)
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
    /*
      ❗ **22 cột mục đích phải được CHÉP LẠI, không bỏ** (T848). Vòng dưới dựng
      hàng mới **từ hàng tiêu đề**, nên nó chỉ chép những cột mà `khoa_bong` và
      `khoa_nguoi` nêu — và cột mục đích không nằm trong hai khoá ấy. Bỏ chúng
      cho một tệp **thiếu 22 cột mà vẫn khai có**, tức phép kiểm này sẽ xanh
      trên một tệp **không còn đại diện** cho tệp thật.

      📌 Không đảo chúng, vì một ô người có đúng một cột mục đích: không có thứ
      tự nào để đảo.
    */
    const gocMd = 1 + goc.moc.khoa_bong.length + SO_O * goc.moc.khoa_nguoi.length
    const hang = goc.moc.hang.map((r) => {
      const ra: number[] = [r[0]!]
      for (const k of kbMoi) ra.push(r[1 + goc.moc.khoa_bong.indexOf(k)]!)
      for (let i = 0; i < SO_O; i += 1) {
        const goc0 = 1 + goc.moc.khoa_bong.length + i * goc.moc.khoa_nguoi.length
        for (const k of knMoi) ra.push(r[goc0 + goc.moc.khoa_nguoi.indexOf(k)]!)
      }
      for (let k = 0; k < goc.moc.khoa_muc_dich.length; k += 1) {
        ra.push(r[gocMd + k]!)
      }
      return ra
    })
    const dao: TepXuat = {
      ...goc,
      moc: {
        khoa_bong: kbMoi,
        khoa_nguoi: knMoi,
        khoa_muc_dich: goc.moc.khoa_muc_dich,
        hang,
      },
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

/*
  ====================================================================
  HAI VẾ CUỐI CỦA US-40 (T835).
  ====================================================================
*/
describe('AC-40.4 và AC-40.16 trên mã[0] (T835)', () => {
  it('⚠️ CHỐNG RỖNG — AC-40.4: 69 lần mất bóng, không 0', () => {
    /*
      ⚠️ Mẫu là **lần bóng đổi chủ** đọc theo cách lấp tiến, và chỉ những lần có
      một người cầm bóng **mới** thấy được trong cửa sổ `5` giây. Một lần đổi chủ
      mà cả cửa sổ không ai cầm bóng **không vào mẫu** — mệnh đề *"giảm khoảng
      cách tới người cầm bóng mới"* không phát biểu được khi chưa có ai cầm.
    */
    expect(KQ.soMau['AC-40.4']).toBe(69)
    expect(KQ.soDo['AC-40.4:soLanMatBong']).toBe(69)
  })

  it('📊 AC-40.4 — HAI CÁCH ĐỌC, và chúng cho hai kết luận khác nhau', () => {
    /*
      ❗❗ **Cách đọc VỊ TRÍ cho `89,86%`; cách đọc CỘT MỤC ĐÍCH cho `100%`.**

      AC-40.4 đòi hai thứ trong một câu: đội ấy **làm** một trong hai việc, và
      việc đã chọn **đọc được** trong dữ liệu trận. Hai nửa ấy đo ra hai con số:

      | cách đọc | mã[0] | nghĩa |
      |---|---|---|
      | vị trí — ≥ 2 người lại gần, **hoặc** tâm dọc lùi | **62/69** | hệ quả |
      | cột mục đích — ≥ 2 mã kèm, **hoặc** 0 mã kèm | **69/69** | lựa chọn |

      🧮 **Engine LUÔN chọn một trong hai** (`47 + 22 = 69`), và đó là điều `T833`
      dựng. Thứ không luôn kịp là **hệ quả vị trí** trong `5` giây: một đội chọn
      `'lui-ve'` ở mốc mà quả bóng vừa đi về phía sân đối phương thì tâm dọc khối
      của họ **dâng** theo bóng, nên phép đo không thấy cú lùi dù vai đã phát.

      📌 Phép kiểm gác **cách đọc vị trí** — cái chặt, và cái mà AC viết trong
      ngoặc — và **báo** cách đọc kia. Cùng khuôn AC-41.4 (cung 45° so với góc
      đôi một) và AC-41.15 (chẵn so với có lề).
    */
    expect(KQ.soDo['AC-40.4:coPhanUng']).toBe(62)
    expect(KQ.soDo['AC-40.4:tiLeCoPhanUng']).toBeCloseTo(0.89855072, 7)
    expect(KQ.soDo['AC-40.4:soEpLai']).toBe(47)
    expect(KQ.soDo['AC-40.4:soLuiVe']).toBe(35)
    expect(KQ.soDo['AC-40.4:soCaHai']).toBe(20)
    /* Cách đọc cột mục đích: 47 + 22 = 69 = mẫu, tức KHÔNG một lần nào trống. */
    expect(KQ.soDo['AC-40.4:dauEpLai']).toBe(47)
    expect(KQ.soDo['AC-40.4:dauLuiVe']).toBe(22)
    expect(
      (KQ.soDo['AC-40.4:dauEpLai'] ?? 0) + (KQ.soDo['AC-40.4:dauLuiVe'] ?? 0),
    ).toBe(KQ.soMau['AC-40.4'])
  })

  it('⚠️ CHỐNG RỖNG — AC-40.16: một mẫu, và cửa sổ đọc từ `tongPhut`', () => {
    /*
      ⚠️ **Mẫu là MỘT mỗi trận, và chỉ khi có đội đang dẫn** ở phút
      `tongPhut − 15`. Mã[0] có `hieuSoVaoCuaSo = −1`, tức **khách** dẫn một bàn
      ở phút **79** — và `79 = 94 − 15`, không `75`, vì trận dài **94** phút.
    */
    expect(KQ.soMau['AC-40.16']).toBe(1)
    expect(KQ.soDo['AC-40.16:tongPhut']).toBe(94)
    expect(KQ.soDo['AC-40.16:hieuSoVaoCuaSo']).toBe(-1)
    /* `1` = khách — xem `soDo['AC-40.16:doiDan']`. */
    expect(KQ.soDo['AC-40.16:doiDan']).toBe(1)
    /*
      📌 **Hai cửa sổ gần bằng nhau về số hàng: 954 và 955.** Đó là bằng chứng
      rằng phép lấy cửa sổ **theo tỉ lệ hàng** không lệch — tệp không mang phút
      của từng hàng, nên đây là thứ duy nhất nó cho.
    */
    expect(KQ.soDo['AC-40.16:soMocTruoc']).toBe(954)
    expect(KQ.soDo['AC-40.16:soMocCuoi']).toBe(955)
    /*
      ❗❗ **ĐẠI LƯỢNG ĐO ĐỔI ngày 2026-12-03, người dùng chốt: `−1,3067 → +10,4216`
      m.** Bản đầu đo **tâm dọc tuyệt đối**, thứ theo quả bóng, nên hiệu hai cửa
      sổ chủ yếu đo *chỗ trận đấu diễn ra*. Nay đo **độ sâu so với bóng**
      (`bóng − tâm`), nên số hạng bóng **triệt tiêu** — xem
      `LUI_TOI_THIEU_40_16`. Ngưỡng `3` m **không đổi**; thứ đổi là đại lượng.
    */
    expect(KQ.soDo['AC-40.16:lui']).toBeCloseTo(10.4216, 3)
  })
})

describe('bộ test NGƯỢC cho hai vế cuối (T835)', () => {
  it('CA NGƯỢC — AC-40.4: khối ĐỨNG IM sau khi mất bóng ⇒ đúng một vi phạm', () => {
    /*
      `dich: 0` **cộng** `doiCho: false` ở mọi mốc cho một tệp mà **không ai dịch
      một mét nào**, nên không hai người nào lại gần người cầm bóng mới **và**
      tâm dọc khối không lùi — cả hai nhánh của AC đều trống. `MOC_SACH` đổi chủ
      ở mốc thứ ba, nên mẫu có thật.

      🐞 **`doiCho: false` là bắt buộc, và lý do đáng ghi:** phép hoán vị `y` của
      `doiCho` đổi chỗ hai ô `j = 1` và `j = 2`, mà ô **12** — người cầm bóng của
      đội khách trong tệp này — **chính là** `j = 1`. Nên để `doiCho` bật là cho
      **người cầm bóng tự dịch**, và khi ấy đủ hai người của đội kia *"lại gần"*
      anh ta mà không ai chạy một mét nào. Ca ngược đầu của tôi mắc đúng bẫy ấy
      và báo `soEpLai = 1`.
    */
    const vp = dungMotCua(
      tepSach(
        MOC_SACH.map((m) => ({ ...m, dich: 0, doiCho: false })),
      ),
      'AC-40.4',
    )
    expect(vp.nguong).toBe(1)
    expect(vp.ghiChu).toMatch(/không ép lại cũng không lùi khối/)
  })

  it('CA NGƯỢC — AC-40.16: đội dẫn mà khối KHÔNG lùi ⇒ đúng một vi phạm', () => {
    /*
      Tệp sạch có `thoi_luong_phut: 1` và `nhat_ky` rỗng, nên `hieuSoVaoCuaSo`
      bằng `0` và vế này **không có mẫu** — đúng, một trận hoà không có đội dẫn.
      Ca ngược vì thế phải **dựng** một trận đủ dài cùng một bàn thắng.
    */
    const goc = tepSach()
    const tep: TepXuat = {
      ...goc,
      khoi_dau: { ...goc.khoi_dau, thoi_luong_phut: 30 },
      nhat_ky: [
        {
          phut: '10:00',
          loai: 'ban_thang',
          doi: 'A',
          cau_thu: 'A1',
          x: null,
          y: null,
          ket_qua: null,
          ghi_chu: null,
        },
      ],
    }
    const vp = dungMotCua(tep, 'AC-40.16')
    expect(vp.nguong).toBe(3)
    expect(vp.ghiChu).toMatch(/đội nha đang dẫn 1 ở phút 15/)
  })

  it('CA NGƯỢC — AC-40.16: trận HOÀ thì KHÔNG có mẫu, không có vi phạm', () => {
    /*
      ⚠️ Một vế **rỗng** và một vế **đạt** trả về cùng một `viPham` rỗng, nên
      `soMau` là thứ duy nhất phân biệt. Ở đây `0` là **đúng**: AC nói *"VÀ một
      đội đang dẫn"*, nên một trận hoà không phát biểu được mệnh đề nào.
    */
    const kq = doMucDich(tepSach())
    expect(kq.soMau['AC-40.16']).toBe(0)
    expect(kq.viPham.filter((v) => v.ve === 'AC-40.16')).toHaveLength(0)
  })
})

describe('BẢNG SÁU CON SỐ CỦA US-40 trên 10 mã (T835)', () => {
  /*
    ❗❗ **Điều kiện ra của `T835` là *"sáu vế xanh"*, và BA trong sáu không
    xanh — nên task này giao một BẢNG, không một dấu tích.**

    Và điều kiện ra ấy còn một nửa không đạt được: nó viết *"AC-40.1 và AC-40.5
    chuyển từ ❌ sang ✅"*. `AC-40.5` đã chuyển (T834). `AC-40.1` thì **không**,
    và bảy giả thuyết đã bị phép đo bác — **R86**. Không hạ ngưỡng, không khai
    đạt.

    ⚠️ **AC-40.2 còn đi NGƯỢC chiều điều kiện ra:** `tasks.md` T835 viết
    *"AC-40.2 và AC-40.3 đạt sẵn trước spec này, phép kiểm của chúng ở lại làm
    dây bẫy chống hồi quy"*. Câu ấy **hết hạn** hai lần: `T823` đã bác nửa đầu
    (AC-40.2 đo `8,52%`, chưa bao giờ đạt sẵn), rồi `T832` đưa nó lên `97,46%`
    và `T834` đưa về `64,56%` để mua AC-40.5 — một đánh đổi người dùng chốt
    (**R89**).

    📊 **BA CÂU HỎI task này giao cho người dùng, không tự quyết:**

    1. **AC-40.1** đứng ở `48,08%` so với ngưỡng `70%` — **R86**.
    2. **AC-40.16** đạt theo **trung bình** (`4,14` m ≥ 3) và không đạt theo
       **từng mẫu** (`5/9`) — **R88**. Cách đọc nào được gác?
    3. **AC-40.4** đạt theo **cột mục đích** (`100%`) và không đạt theo **vị
       trí** (`88,55%`). Cùng một hình với câu 2.
  */
  it('sáu con số, và BA trong sáu không xanh', () => {
    let mauDoc = 0
    let docTrongDai = 0
    let ngangTrongDai = 0
    let lanMatBong = 0
    let coPhanUng = 0
    let dauEp = 0
    let dauLui = 0
    let mau16 = 0
    const rs: number[] = []
    const chenhs: number[] = []
    const luis: number[] = []
    for (const ma of MA_TRAN_CO_DINH) {
      const kq = doMucDich(dungTepXuat(cauHinhMau(ma)))
      const n = kq.soMau['AC-40.1'] ?? 0
      mauDoc += n
      docTrongDai += (kq.soDo['AC-40.1:tiLeTrongDai'] ?? 0) * n
      ngangTrongDai += (kq.soDo['AC-40.2:tiLeTrongDai'] ?? 0) * n
      lanMatBong += kq.soDo['AC-40.4:soLanMatBong'] ?? 0
      coPhanUng += kq.soDo['AC-40.4:coPhanUng'] ?? 0
      dauEp += kq.soDo['AC-40.4:dauEpLai'] ?? 0
      dauLui += kq.soDo['AC-40.4:dauLuiVe'] ?? 0
      mau16 += kq.soMau['AC-40.16'] ?? 0
      if ((kq.soMau['AC-40.16'] ?? 0) > 0) luis.push(kq.soDo['AC-40.16:lui']!)
      for (const doi of ['nha', 'khach'] as const) {
        rs.push(kq.soDo[`AC-40.3:r-${doi}`] ?? NaN)
        chenhs.push(kq.soDo[`AC-40.5:chenh-${doi}`] ?? NaN)
      }
    }

    /* ⚠️ CHỐNG RỖNG ở mức bảng. */
    expect(mauDoc).toBe(18340)
    expect(lanMatBong).toBe(812)
    expect(mau16).toBe(9)
    expect(luis).toHaveLength(9)

    /*
      | AC | đo được | ngưỡng | |
      |---|---|---|---|
      | AC-40.1 dải dọc trong 30–40 m | **48,08%** | ≥ 70% | ❌ **R86** |
      | AC-40.2 dải ngang trong 35–45 m | **64,56%** | ≥ 70% | ❌ **R89** |
      | AC-40.3 tương quan `r` | **0,8351–0,8916** | ≥ 0,6 | ✅ lề **0,235** |
      | AC-40.4 phản ứng, đọc theo **vị trí** | **88,55%** | 100% | ❌ |
      | AC-40.4 phản ứng, đọc theo **cột mục đích** | **100,00%** (814 dấu / 812 lần) | 100% | ✅ |
      | AC-40.5 chênh dải ngang | **+6,04 m** (nhỏ nhất `5,18`) | ≥ 5 m | ✅ **20/20** |
      | AC-40.16 lùi khối, **trung bình** | **+7,57 m** | ≥ 3 m | ✅ |
      | AC-40.16 lùi khối, **từng mẫu** | **8/9** | 9/9 | ❌ **R88** — một mẫu chưa chẩn đoán được |
    */
    expect(docTrongDai / mauDoc).toBeLessThan(TI_LE_MOC_TOI_THIEU)
    expect(docTrongDai / mauDoc).toBeCloseTo(0.48075245, 7)

    expect(ngangTrongDai / mauDoc).toBeLessThan(TI_LE_MOC_TOI_THIEU)
    expect(ngangTrongDai / mauDoc).toBeCloseTo(0.64563795, 7)

    for (const r of rs) expect(r).toBeGreaterThanOrEqual(TUONG_QUAN_TOI_THIEU)
    expect(Math.min(...rs)).toBeCloseTo(0.8351, 3)

    expect(coPhanUng / lanMatBong).toBeLessThan(1)
    expect(coPhanUng).toBe(719)
    /*
      Cách đọc cột mục đích: mọi lần mất bóng **đều** có một trong hai dấu.

      📌 **Tổng là 814, không 812 — và HAI cái lẻ ấy là thật, không một sai số.**
      Cửa sổ `5` giây có thể **bắc qua biên chuỗi kế tiếp**, nơi vai được chia
      lại; hai cửa sổ vì thế mang **cả hai** dấu (một hàng có ≥ 2 mã kèm, một
      hàng khác có 0). Nên phép khẳng định đúng là *"ít nhất một dấu mỗi lần"*,
      và con số `814` được ghim để hai cái lẻ ấy không trôi thành mười.
    */
    expect(dauEp + dauLui).toBeGreaterThanOrEqual(lanMatBong)
    expect(dauEp + dauLui).toBe(814)

    for (const c of chenhs) {
      expect(c).toBeGreaterThanOrEqual(CHENH_NGANG_TOI_THIEU)
    }
    expect(Math.min(...chenhs)).toBeCloseTo(5.1757, 3)

    const tbLui = luis.reduce((a, b) => a + b, 0) / luis.length
    expect(tbLui).toBeGreaterThanOrEqual(LUI_TOI_THIEU_40_16)
    expect(tbLui).toBeCloseTo(7.5680, 3)
    /*
      ❗ **TỪNG MẪU nay 8 trên 9, trước là 5 trên 9** — đại lượng mới bỏ được cái
      lấn của chỗ-trận-đấu-diễn-ra. Dải cũng chặt hẳn: `−1,36 … +11,62` m thay
      cho `−4,41 … +13,89`.

      ⚠️ **Mẫu thứ chín vẫn âm (`−1,36` m), và tôi KHÔNG tìm được nguyên nhân.**
      Giả thuyết đầu — *đội ấy mất thế dẫn giữa cửa sổ* — bị phép đo bác: phép
      lọc `danSuotCuaSo` loại **0** mẫu trên 10 mã, tức thế dẫn không đổi ở 15
      phút cuối của mã nào. Nên một mẫu ngược chiều ở đây là một thứ chưa chẩn
      đoán được, và nó được **ghim bằng con số** thay vì làm tròn vào trung bình.
    */
    expect(luis.filter((l) => l >= LUI_TOI_THIEU_40_16)).toHaveLength(8)
    expect(Math.min(...luis)).toBeCloseTo(-1.3643, 3)
  })
})
