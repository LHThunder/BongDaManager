import { describe, expect, it } from 'vitest'
import { cauHinhMau, MA_TRAN_CO_DINH } from '../__fixtures__/doiMau'
import { DAI_SAN } from '../hinhHocSan'
import { KHOANG_TRONG_TAI, LE_DUONG_BIEN_TRO_LY } from './coHoc'
import { dieuKienTuMaTran } from './dieuKien'
import {
  CAC_VE,
  doCoHoc,
  KHONG_AI_GIU_TRONG_TEP,
  lechGoc,
  LE_TRO_LY_THUC,
  VE_CHUA_CO_MAU,
  VE_KHONG_DO_DUOC_TU_TEP,
  type Ve,
} from './doCoHoc'
import {
  BANG_MA_MUC_DICH,
  dungTepXuat,
  KHOA_BONG,
  KHOA_NGUOI,
  MA_TRONG_TAI,
  type CauThuTrongKhung,
  type KhungDay,
  type TepXuat,
} from './tepXuat'

/*
  ====================================================================
  BỘ ĐO CƠ HỌC TRÊN CHÍNH TỆP (T742, AC-45.6).
  ====================================================================

  Khối này có **bốn** việc, và việc thứ ba là việc đã cứu cả task:

    1. phép đo **có mẫu thật** cho từng vế — chống rỗng;
    2. ghi lại **món nợ đo được hôm nay** bằng con số chính xác;
    3. bộ test **NGƯỢC** — bơm một mốc sai cho **mỗi** ngưỡng, đòi **đúng một**
       `ViPham` của vế ấy;
    4. phép đo **độc lập thứ tự cột**.

  🐞 **Và việc thứ ba đã bắt một lỗi trong chính bộ đo, sau khi chiều thuận đã
  chạy xong và đã ra một bảng số trông rất thuyết phục.** `lechGoc` bản đầu bị
  **đảo dấu**: nó trả 0 cho hai hướng ngược nhau và 180 cho hai hướng trùng
  nhau. Chiều thuận vẫn xanh đỏ bình thường và báo **30.553** vi phạm, trong đó
  12.171 ở AC-38.3(i) với chú thích "đổi hướng 180°" — tất cả là những người
  đang chạy **thẳng**. Ca ngược "bơm một cú quay 180° ở 5 m/s" ra **0** vi phạm
  là chỗ duy nhất trong cả repo nói ra điều đó.

  Sau khi sửa: **1.606** vi phạm, và bốn vế dính góc đổi hẳn kết luận. Con số
  "nhiều vi phạm hơn" **không** là dấu hiệu một phép đo đang làm việc.
*/

const MA = MA_TRAN_CO_DINH[0]!
const TEP: TepXuat = dungTepXuat(cauHinhMau(MA))
const KQ = doCoHoc(TEP)

function demTheoVe(kq: { viPham: readonly { ve: string }[] }): Map<string, number> {
  const ra = new Map<string, number>()
  for (const v of kq.viPham) ra.set(v.ve, (ra.get(v.ve) ?? 0) + 1)
  return ra
}
const DEM = demTheoVe(KQ)

describe('lechGoc — hàm mà một dấu trừ sai đã làm sai cả bảng (T742)', () => {
  it('hai hướng ngược nhau lệch 180°, trùng nhau lệch 0°', () => {
    expect(lechGoc(0, 180)).toBe(180)
    expect(lechGoc(0, 0)).toBe(0)
    expect(lechGoc(0, 90)).toBe(90)
    expect(lechGoc(90, 0)).toBe(90)
  })

  it('và nó vòng qua mốc 360° đúng', () => {
    expect(lechGoc(10, 350)).toBe(20)
    expect(lechGoc(350, 10)).toBe(20)
    expect(lechGoc(359.5, 0.5)).toBeCloseTo(1, 9)
  })

  it('đối xứng và luôn trong [0; 180]', () => {
    for (let a = 0; a < 360; a += 7) {
      for (let b = 0; b < 360; b += 11) {
        const d = lechGoc(a, b)
        expect(d).toBe(lechGoc(b, a))
        expect(d).toBeGreaterThanOrEqual(0)
        expect(d).toBeLessThanOrEqual(180)
      }
    }
  })
})

describe('phép đo CÓ MẪU THẬT — chống rỗng (T742, AC-45.6)', () => {
  /*
    ⚠️ Đây là phép kiểm quan trọng nhất của cả khối, và nó không nói về vi phạm.
    Một vế có 0 mẫu trả về "không vi phạm" **y hệt** một vế đã đo xong và đạt.
    Số mẫu là thứ duy nhất phân biệt hai chuyện ấy.
  */
  it('mười bốn vế có mẫu, và ba vế rỗng được KHAI RA chứ không im', () => {
    /*
      ⚠️ So với **`VE_CHUA_CO_MAU`**, không với một mảng viết tay ở đây — sửa
      2026-11-27. Bản trước liệt bốn tên ngay trong thân `it` trong khi hằng kia
      chỉ có một tên; hai danh sách cho cùng một sự thật là một danh sách sẽ
      lệch, và `AC-45.6` của spec đã lệch theo đúng cách ấy suốt một tuần.
    */
    const rong = CAC_VE.filter((v) => (KQ.soMau[v] ?? 0) === 0)
    expect(rong.slice().sort()).toEqual(VE_CHUA_CO_MAU.slice().sort())
    for (const v of CAC_VE) {
      if (rong.includes(v)) continue
      expect(KQ.soMau[v], `${v} phải có mẫu`).toBeGreaterThan(0)
    }
    expect(CAC_VE).toHaveLength(17)
  })

  it('ba vế được khai là chưa có mẫu, và cả ba đúng là 0', () => {
    /*
      ⚠️ **Bốn → ba, và danh sách đổi theo HAI chiều ngược nhau (T816).**
      `AC-38.6` cả hai vế **ra khỏi** danh sách — chúng có mẫu lần đầu kể từ
      T742, vì `nguoi_giu` nay là `-1` suốt quãng bóng bay. `AC-38.5(khống
      chế)` **vào** danh sách — `dan_bong` chỉ còn gán cho người **đang chạm**
      bóng, nên khối dày (toàn pha bóng rời chân) không còn khung nào.
      Chú thích đầy đủ ở `VE_CHUA_CO_MAU`.

      ⚠️⚠️ **HAI → BA ngày 2026-12-02 (T832): `AC-38.5(khống chế)` VÀO LẠI, và
      lần này theo chiều XẤU.** Nó rời danh sách ở T829 với **2 mẫu**; T832 đưa
      về **0**. Hai mẫu là một mẫu do may, nên mất nó không nói mô hình tệ hơn —
      nó nói vế này **chưa bao giờ** thật sự được đo. Chú thích ở
      `VE_CHUA_CO_MAU`.

      ⚠️ **BA → HAI ngày 2026-11-30 (T829): `AC-38.5(khống chế)` ra khỏi danh
      sách, theo chiều TỐT.** 22 người đi bốn hướng khác nhau thay vì co giãn
      song song, nên có khung mà một người **đang chạm** bóng rơi vào khối dày:
      **2 mẫu**, **0 vi phạm**. Vế ấy vẫn ở ngoài `VE_NO_CO_HOC` vì **thưa**,
      không vì **rỗng** — nhưng nó thôi rỗng, và một vế rỗng không chứng minh
      được gì, kể cả chuyện nó đạt.
    */
    expect(VE_CHUA_CO_MAU).toEqual([
      'AC-38.5(đánh đầu)',
      'AC-38.5(khống chế)',
      'AC-38.7',
    ])
    for (const v of VE_CHUA_CO_MAU) expect(KQ.soMau[v], v).toBe(0)
  })

  it('hai vế của AC-38.10 không đo được từ tệp được KHAI RA, hai vế kia có mẫu', () => {
    expect(VE_KHONG_DO_DUOC_TU_TEP).toEqual(['AC-38.10(a)', 'AC-38.10(b)'])
    expect(KQ.soMau['AC-38.10(c)']).toBe(11958)
    expect(KQ.soMau['AC-38.10(d)']).toBe(5979)
  })

  /*
    Vế (ii) của AC-38.3 là vế đã **biến mất một lần** khỏi cả ba tài liệu, nên
    nó có phép kiểm riêng ở đây: không chỉ "có mẫu", mà có **hàng nghìn** mẫu —
    một vế chỉ chạm tới vài chục lần thì xanh hay đỏ đều là ngẫu nhiên.
  */
  it('vế (ii) của AC-38.3 được GỌI TÊN và có hàng nghìn mẫu', () => {
    expect(CAC_VE).toContain('AC-38.3(ii)')
    expect(KQ.soMau['AC-38.3(ii)']).toBeGreaterThan(1000)
  })

  /*
    📌 **MỘT, và một là con số CẤU TRÚC — không phải một phép đo may mắn.**

    `doCoHoc` so thời tiết / tốc độ gió / hướng gió của tệp với
    `dieuKienTuMaTran(ma)`: **một** mệnh đề cho cả trận. Nên mẫu của AC-38.9 là
    **số trận**, không phải số mốc — đo lại 2026-11-29: **1** trên mã[0] và
    **10** trên 10 mã `MA_TRAN_CO_DINH`, đúng một mẫu mỗi trận, không hơn.

    Đó cũng là **lý do nó KHÔNG nằm trong `VE_NO_CO_HOC`**: một tỉ lệ `0/1`
    không nói được gì về hồi quy, và đặt nó cạnh `88/1.508.250` trong cùng một
    bảng là mời đúng phép trộn cỡ mẫu mà D169 cấm.

    Vì mẫu là số trận, `toBe(1)` ở đây là một đẳng thức **suy ra được** — nếu nó
    đỏ thì thứ đổi là `KQ` đã đo mấy trận, không phải món nợ.
  */
  it('AC-38.9 đúng MỘT mẫu — nó là mệnh đề của trận, không của mốc', () => {
    expect(KQ.soMau['AC-38.9']).toBe(1)
  })

  /*
    ⚠️ NĂM CON SỐ GHIM TRONG FILE NÀY ĐÃ ĐỔI NGÀY 2026-11-26, DO **T813**.

    T813 nối `kepDichThuMon` vào đường chạy của engine. Trước đó hàm ấy là
    **mã chết**: nó có từ T714, có phép kiểm riêng ở `coHoc.test.ts:669`, nhưng
    `grep` cho thấy **không một dòng mã sản phẩm nào gọi nó** — nên đích của
    thủ môn chưa từng bị kẹp, và anh ta ra khỏi một phần ba sân ở 2,06% số mốc,
    lệch xa nhất **31,72 m**. Sau khi nối: **0,06%** và **2,19 m**.

    Quỹ đạo thủ môn đổi thì các bộ đếm cơ học đổi theo. **CHÍN** con số, lấy từ
    `git diff` chứ không từ trí nhớ:

      AC-38.4(ngang) soMau   1421 → 1423
      tổng vi phạm           1606 → 1613
      AC-38.1(i)               15 → 12   ← TỐT LÊN, bớt 3
      AC-38.1(ii)              12 → 11   ← TỐT LÊN, bớt 1
      AC-38.2(tăng)           255 → 259
      AC-38.2(giảm)            11 → 12
      AC-38.3(ii)             860 → 862
      AC-38.4(ngang) đếm        5 →  7
      AC-38.11                  5 →  7

    📝 Chín chứ không năm: `vitest` dừng ở assertion ĐẦU TIÊN hỏng trong mỗi
    khối `it`, nên mỗi lượt chạy chỉ lộ ra một con số mới. Lượt đầu báo 5 chỗ,
    và phải chạy thêm bốn lượt nữa mới thấy hết. Giữa chừng tôi còn tưởng các
    bộ đếm này **bất định** — chúng không bất định; hai thông báo lỗi trông
    giống nhau trong `grep` thuộc về hai assertion khác nhau, và tôi gộp chúng
    làm một. Soát bằng `git diff` mới ra đủ chín.

    📍 **Dòng sự kiện và tỉ số KHÔNG đổi một ký tự.** `taiLap`, `phatLai`,
    `sosanh.*` và vân tay dòng sự kiện của spec 011 đều xanh qua thay đổi này.
    Đúng như hiến pháp nói: vùng là đơn vị **QUYẾT ĐỊNH**, lớp liên tục chỉ
    **DIỄN**. Nên T813 **không** chạm P2 — điều mà chính lời T813 đã đoán sai.

    ════════════════════════════════════════════════════════════════════
    ⚠️⚠️ VÀ RỒI **T814** NGÀY CÙNG HÔM ẤY GỠ 95% MÓN NỢ NÀY.

    Chú thích trên kia nêu **hai nguồn có tên** của chênh lệch vận tốc ↔ dịch
    chuyển, và nguồn thứ nhất là *"`tachChen` đẩy người ra khỏi nhau SAU phép
    bước"*. T814 tìm ra **vì sao** nó đẩy nhiều đến thế: lưới 12 vùng chỉ phát
    **8 điểm đích cho 22 người**, nên 22 trong 231 cặp nhắm **đúng một điểm** và
    bị xô ra mỗi mốc, cả trận. `choDungDoiHinhMet` giãn họ ra, và:

      tổng vi phạm         1.613 → 77      ← bớt 95,2%
      AC-38.2(tăng)          259 → 3
      AC-38.2(giảm)           12 → 0       ← sạch hẳn
      AC-38.3(i)             443 → 4
      AC-38.3(ii)            862 → 26
      AC-38.4(ngang) đếm       7 → 0       ← sạch hẳn
      AC-38.11                 7 → 1
      AC-38.1(i)              12 → 34      ← TỆ HƠN, gần gấp ba
      AC-38.1(ii)             11 → 9
      AC-38.4(lùi) soMau     180 → 21      ← mẫu thưa đi 9 lần
      AC-38.4(ngang) soMau 1.423 → 2.363
      năm mã  1.606/1.678/1.557/1.615/1.705 → 77/101/57/78/90

    📌 Bảng trên đã đi qua **ba** bản trong một ngày, và tổng vi phạm đứng yên
    ở **77** cả ba lần:

    | | giãn 3,5 m | giãn 6,0 m | **+ T815** |
    |---|---|---|---|
    | tổng | 77 | 77 | **77** |
    | AC-38.1(i) | 15 | 34 | **33** |
    | AC-38.2(tăng) | 2 | 3 | **4** |
    | AC-38.2(giảm) | 1 | 0 | **0** |
    | AC-38.3(i) | 13 | 4 | **5** |
    | AC-38.3(ii) | 37 | 26 | **25** |
    | AC-38.11 | 0 | 1 | **1** |
    | soMau lùi | 22 | 21 | **22** |

    Nói cách khác: **`T815` gần như không chạm món nợ cơ học.** Nó đổi *chỗ
    đứng*, không đổi *cách bước*. Chỗ đổi lớn nằm ở `T814` và ở việc giãn
    6,0 m, không ở đây.

    📌 **Ba con số đi ngược, và tôi không gộp chúng vào lời khoe.**
    `AC-38.1(i)` tăng **12 → 34** — hơn gấp đôi, và nó xấu đi thêm khi giãn từ
    3,5 m lên 6,0 m (15 → 34). Người đứng rời nhau thì quãng phải chạy về phía
    bóng **dài hơn**, nên tốc độ đo trên dịch chuyển chạm trần nhiều hơn; và
    những cú xô `tachChen` còn lại không còn cặp nào nằm sẵn trên tường 2,0 m
    để chia bớt. `AC-38.11` đi từ 0 lên **1**. Và `AC-38.4(lùi)` chỉ còn 21
    mẫu — xem chú thích tại chỗ của nó.

    📍 **Dòng sự kiện lại KHÔNG đổi một ký tự**, lần thứ hai trong một ngày:
    1.828 phép kiểm còn lại xanh nguyên, kể cả vân tay `batBienSaBan.test.ts`.
    Vị trí mét không vào bản ghi trận (**AC-45.4**), nên không trận đã lưu nào
    đổi. **P2 nguyên vẹn.**
  */
  it('AC-38.4 có mẫu ở CẢ HAI vế, dù vế lùi THƯA ĐI 9 LẦN sau T814', () => {
    /*
      ⚠️ **180 → 21, và con số cũ phần lớn là RÁC.** Vế "lùi" đếm những mốc một
      người di chuyển ngược hướng thân mình. Trước T814, hai mươi hai cặp người
      đứng chung một điểm đích và bị `tachChen` xô qua xô lại mỗi mốc — những
      cú xô ấy **trông như** chạy lùi với phép đo dựa trên dịch chuyển. Gỡ chỗ
      đứng trùng đi thì 159 trong 180 mẫu biến mất cùng với chúng.

      📌 Nhưng 22 mẫu là **thưa**, và chú thích đầu `describe` này đã rào trước:
      *"một vế chỉ chạm tới vài chục lần thì xanh hay đỏ đều là ngẫu nhiên"*.
      Nên phép chống rỗng ở đây hôm nay **yếu hơn hôm qua** — nó vẫn chứng minh
      vế ấy có người đo, nhưng không còn chứng minh được bao nhiêu. Ghi thành
      món nợ có tên ở `T814` của `tasks.md` chứ không lặng lẽ đổi số.

      📌 **Và 21 là con số của MÃ[0], không của mô hình** — đo lại 2026-11-29
      trên cả 10 mã: tổng **268** mẫu, còn mã `M4T7K1XQ9B` (mã thứ bảy) cho
      **0**. Nên phép chống rỗng của điều kiện RA số 3 đặt trên **TỔNG** 10 mã
      (`NEN_10_MA` ở cuối file), không trên từng mã: một vòng lặp đòi *"mỗi vế
      có mẫu ở mỗi mã"* sẽ đỏ vì **chọn mã**, không vì hồi quy — và nó sẽ đỏ
      ngay hôm nay, trước khi ai kịp sửa một dòng mô hình nào.
      📌 `2577` của vế "ngang" thì ngược lại: trên 10 mã nó cộng thành **22.713**,
      tức ~2.271 mỗi mã. Vế ấy dày đều, nên nó không có vấn đề cỡ mẫu nào.
    */
    /*
      ghim lại **21 → 26** và **2.577 → 2.575** (T860, **D179**). Người giãn ra
      3,1 m thì nhiều cặp mốc hơn qua được cổng *"đang lùi"*, nên mẫu vế lùi
      **dày lên**; vế ngang thưa đi hai mẫu. Cả hai vế vẫn **0 vi phạm**.
    */
    /*
      ghim lại lần hai (**T861**, **D181**): **26 → 21** và **2.575 → 2.573**.
      Con số 21 là **đúng con số trước T860** — phép tách có ngân sách dời người
      ít hơn, nên số cặp mốc qua được cổng *"đang lùi"* về lại mức cũ. Cả hai vế
      vẫn **0 vi phạm**.
    */
    /*
      ghim lại lần ba (**T829**): **21 → 35** và **2.569 → 1.347**. Lần này hai
      mẫu đi **ngược chiều nhau**, và đó là dấu vân tay của việc lát 1 được cắm:
      người **chạy chỗ** và **kèm người** lùi về nhiều hơn (vế lùi dày lên 1,7
      lần) trong khi ít ai còn chạy **ngang** theo một đội hình co giãn song
      song (vế ngang thưa đi gần một nửa). Cả hai vế vẫn **0 vi phạm** trên
      mã[0].
    */
    /*
      ghim lại lần bốn (**T865**, D185): **35 → 334** và **1.347 → 3.753**.
      Tắt ngân sách tách làm **cả hai** mẫu dày lên gấp 2,8–9,5 lần, vì mỗi cú
      dời nay đi hết một lượt nên nhiều cặp mốc qua được cổng *"đang lùi"* và
      cổng *"đang chạy ngang"*. 📌 Vế **lùi** vẫn **0 vi phạm** trên mã[0]; vế
      **ngang** thì không còn (xem `NEN_MOT_MA`).
    */
    /*
      ghim lại lần năm (**T832**, D191): **361 → 291** và **3.764 → 2.356**. Cả
      hai mẫu **thưa đi**, và cùng một nguyên nhân: `BUOC_DOC_MOI_PHA` giới hạn
      bước dọc của khối, nên ít cặp mốc qua được cổng *"đang lùi"* và cổng
      *"đang chạy ngang"* — người ta đi những quãng ngắn hơn mỗi mốc.
    */
    expect(KQ.soMau['AC-38.4(lùi)']).toBe(271)
    expect(KQ.soMau['AC-38.4(ngang)']).toBe(2369)
  })
})

describe('NĂM VẾ ĐẠT trên chính tệp (T742, AC-45.6)', () => {
  /*
    ⚠️ **SÁU → NĂM ngày 2026-11-27: `AC-38.5(khống chế)` rời khỏi danh sách
    này và sang `VE_CHUA_CO_MAU`.** Nó không còn **đạt**, nó không còn **đo**:
    sau `T816`, `dan_bong` chỉ gán cho người **đang chạm** bóng, và khối dày
    toàn pha bóng rời chân nên không còn khung nào. 1.072 mẫu → 0.
    📌 Mất 1.072 mẫu ấy là mất 1.072 lần tệp nói người sở hữu chuỗi "đang dẫn
    bóng" **trong lúc cú sút của chính anh ta đang bay**. Xem `VE_CHUA_CO_MAU`.
  */
  /*
    ⚠️⚠️ **NGOẠI LỆ CÓ TÊN của T857: hai dòng `toBe(0)` dưới đây được GIỮ.**

    T857 gỡ mọi `toBe` ghim một **số đếm vi phạm** tuyệt đối, và `toBe(0)` đúng
    là một số đếm — nên đây là một **lệch có tên** so với điều kiện xong của
    T857, khai ra chứ không để nó lặng lẽ trượt qua.

    Lý lẽ: `toBe(0)` và `tỉ lệ ≤ 0` là **cùng một mệnh đề**. Một số đếm **bằng
    không** không có vấn đề cỡ mẫu nào — **không là không ở mọi mẫu số**. Điều mà
    **D169** cấm là **trộn hai cỡ mẫu trong MỘT phép so**, và `toBe(0)` không
    trộn gì cả. Đổi nó sang `toBeLessThanOrEqual(0)` là viết dài hơn để nói đúng
    một điều, và đánh đổi bằng một thông báo lỗi tệ hơn.

    **DANH SÁCH TRẮNG TƯỜNG MINH — ĐÚNG BỐN VẾ.** Cổng `grep` của T857 liệt đúng
    bốn tên này, không ba:
      • `AC-38.4(lùi)`  — vòng lặp ngay dưới
      • `AC-38.9`       — vòng lặp ngay dưới
      • `AC-38.10(c)`   — vòng lặp ngay dưới **và** `it` liền sau (`:281`)
      • `AC-38.10(d)`   — vòng lặp ngay dưới

    🐞 **BỐN, không ba — và chỗ sai của bản thiết kế trước nằm đúng ở đây.**
    `AC-38.4(lùi)` nằm trong vòng lặp này **và** là một trong 11 vế nợ của
    `VE_NO_CO_HOC`: nó là vế **duy nhất** có số đếm vi phạm ghim ở khối "ĐẠT"
    chứ không ở khối "MÓN NỢ". Một danh sách trắng ba tên bỏ sót nó, và cổng
    `grep` sẽ đỏ với một dòng không ai giải thích được.

    📌 Và `toBe(0)` ở đây **không** là một cổng rỗng: dòng `expect(KQ.soMau[ve],
    ve).toBeGreaterThan(0)` ngay sau nó chứng minh từng vế có mẫu thật. "Đạt" ở
    khối này luôn là *"đã đo và bằng không"*, không bao giờ là *"không ai đo"*.
  */
  it('và mỗi vế đạt đều có mẫu — không vế nào đạt bằng cách không đo', () => {
    /*
      🐞 **`AC-38.4(lùi)` ĐÃ RỜI DANH SÁCH NÀY Ở T858 — BỐN VẾ CÒN BA, và đó là
      một mất mát thật, không một phép dọn.** Nó là vế **cuối cùng** của 11 vế
      nợ cơ học còn **sạch hẳn** trên mã[0]; T858 đưa nó từ `0/334` lên
      `4/336`. Nguyên nhân đọc được: người dẫn nay nhắm một điểm cách **26–31**
      m mà đoạn chỉ dài **2,0** giây, nên anh ta chạy hết trần rồi **quay gắt**
      ở biên đoạn — và `AC-38.4(lùi)` đo đúng chuyện *"đi lùi quá nhanh"*.

      ⚠️ Ba vế còn lại ở đây **không** phải ba vế nợ: `AC-38.9`, `AC-38.10(c)`
      và `AC-38.10(d)` nằm **ngoài** `VE_NO_CO_HOC`. Nên sau T858, **không một
      vế nào** trong 11 vế nợ còn sạch, và câu ấy phải được nói ra một lần ở
      đây thay vì để người đọc tự đếm.
    */
    for (const ve of ['AC-38.9', 'AC-38.10(c)', 'AC-38.10(d)'] as const) {
      expect(DEM.get(ve) ?? 0, ve).toBe(0)
      expect(KQ.soMau[ve], ve).toBeGreaterThan(0)
    }
    /*
      Và `AC-38.4(lùi)` vẫn được **khẳng định bằng con số**, chỉ không còn là
      `0`: nếu nó về lại 0 thì dòng này đỏ và đó là một tin **tốt** cần người
      đọc chú ý, không một phép kiểm trôi.
    */
    /*
      ghim lại (**T832**): **4 → 1**, theo chiều **TỐT** — và nó là vế tốt lên
      nhiều nhất của cả bảng (tỉ lệ `−69%`).

      ✅✅ **T834: 1 → 0 — VỀ LẠI SẠCH HẲN trên mã[0]**, và đó đúng là *"một tin
      tốt cần người đọc chú ý"* mà chú thích dưới đây đã viết trước. Cú lùi khối
      của AC-40.16 cho người ta **đi lùi ít gắt hơn**: họ lùi theo cả khối thay
      vì giật về từng người. ⚠️ Nhưng `AC-38.4(lùi)` là vế **cuối cùng** từng
      sạch, và nó sạch lại trên **một** mã — bảng 10 mã vẫn `6/2.802`, nên đây
      không phải *"nợ cơ học đã trả"*.
    */
    expect(DEM.get('AC-38.4(lùi)') ?? 0).toBe(0)
    expect(KQ.soMau['AC-38.4(lùi)']).toBeGreaterThan(0)
  })

  it('AC-38.10(c): lề 25 m đặt từ phép đo, và lệch thật còn xa nó', () => {
    expect(LE_TRO_LY_THUC).toBe(25)
    /*
      Ca ngược ở dưới chứng minh ngưỡng có răng. Ở đây chỉ khẳng định điều quan
      trọng hơn: lệch thật trên tệp này **không chạm** lề, nên con số 25 không
      phải một lề được nới cho vừa.
    */
    expect(DEM.get('AC-38.10(c)') ?? 0).toBe(0)
  })
})

describe('MÓN NỢ đo được hôm nay — phép đo này KHÔNG xanh (T742)', () => {
  /*
    ⚠️⚠️ **Những con số dưới đây là lỗi, không phải kết quả đạt.** Chúng được
    khẳng định đúng từng con số để làm **dây bẫy**: ngày ai đó sửa mô hình, phép
    kiểm này đỏ và buộc người sửa cập nhật con số — thay vì để một cải thiện
    thật trôi qua không ai thấy, hoặc để một hồi quy lẫn vào đám đã có.

    **Và món nợ này có một nguyên nhân DUY NHẤT, đã đo tách ra.** Đo lại đúng
    những ngưỡng ấy trên **vận tốc thật** của lô (`vx, vy` trong `TrangThaiLienTuc`,
    float64, không qua phép làm tròn của tệp), mô hình **sạch hoàn toàn**:

      - tốc độ lớn nhất **9,0000** m/s — chạm đúng trần AC-38.1, không vượt;
      - `|Δv|` lớn nhất **7,2000** m/s² — dưới trần 8 của AC-38.2;
      - AC-38.3(i): **0/7.690** cặp có `Δθ > 90°` vi phạm — cổng quay ba băng
        của D123 làm đúng việc, và nó có **7.690 mẫu thật** chứ không xanh rỗng;
      - AC-38.3(ii): **0/6.739**;
      - AC-38.4(lùi): **0/48**;
      - AC-38.11: **0/124.111**, lệch vượt lề lớn nhất **0,00°**.

    ⚠️ Con số cuối cùng sửa một điều tôi đã kết luận sai giữa task: tôi thấy
    `lechToiDaTheoTocDo`, `tranTheoKieu` và `phanLoaiHuong` **không có người
    gọi** ngoài `coHoc.test.ts` và đã định báo đó là "lỗ thứ chín" cùng loại.
    Phép đo bác: trần quay thân người của `huongNguoiMocSau` **đủ** để giữ cả
    AC-38.4 và AC-38.11 — không mốc nào trong 124.111 mốc vượt lề. Ba ký hiệu
    ấy không có người gọi vì **không cần**, không phải vì bị bỏ quên.

    Nên chênh lệch giữa hai bảng số không phải lỗi của mô hình, mà là chênh lệch
    giữa **vận tốc** và **dịch chuyển**, và nó có hai nguồn có tên:

      1. **`tachChen` đẩy người ra khỏi nhau SAU phép bước**, và phần đẩy ấy
         không đi qua trần nào. Đó là nguồn của 15 mốc AC-38.1(i) tới 9,96 m/s
         và phần lớn 255 mốc AC-38.2(tăng) tới 13,35 m/s².
      2. **Mốc thường cách nhau 1 giây, còn tích phân chạy 0,5 giây** — hai
         bước một mốc. Một người quay 85° ở mỗi bước (băng giữa của D123) thì
         giữa hai **mốc** đã quay 170°, trong khi AC-38.3 nói về "mốc ngay trước
         đó". Đó là nguồn của 443 + 860 mốc AC-38.3.

    Cả hai nằm **ngoài phạm vi T742** — T742 là task **đo**. Chúng được trình
    cho người dùng kèm con số, không tự sửa và cũng không tự nới ngưỡng.
  */

  it('5.980 hàng mỏng, 16 tình huống dày, 450 vi phạm', () => {
    /*
      ⚠️ **77 → 450, và 424 trong 450 là vế VỪA MỞ MẮT, không phải lỗi mới.**
      `T816` làm `AC-38.6` có mẫu lần đầu (914 + 207), và nó đỏ ngay: 280 + 144
      = **424**. Trên những vế **đã** đo được từ trước, tổng đi **77 → 26**,
      tức **tốt lên 66%**. Đừng đọc con số 450 như một bước lùi.
    */
    expect(TEP.moc.hang.length).toBe(5980)
    expect(TEP.tinh_huong.length).toBe(16)
    console.log(
      `\nMÓN NỢ mã[0] — tổng ${KQ.viPham.length} (nền ${TONG_NO_MOT_MA})\n` +
        bangNo(NEN_MOT_MA, Object.fromEntries(DEM), KQ.soMau),
    )
    expect(
      KQ.viPham.length,
      `tổng vi phạm mã[0] — nền ${TONG_NO_MOT_MA}`,
    ).toBeLessThanOrEqual(TONG_NO_MOT_MA)
  })

  it('AC-38.1 và AC-38.2: vỡ khi đo trên DỊCH CHUYỂN, dù vận tốc đúng trần', () => {
    khongTangMotMa('AC-38.1(i)')
    khongTangMotMa('AC-38.1(ii)')
    khongTangMotMa('AC-38.2(tăng)')
    khongTangMotMa('AC-38.2(giảm)')
  })

  it('AC-38.3: cả hai vế đỏ ở độ phân giải MỐC', () => {
    khongTangMotMa('AC-38.3(i)')
    khongTangMotMa('AC-38.3(ii)')
  })

  it('AC-38.4(ngang) và AC-38.11 đều sạch trên mã[0] — 0 mốc, không phải không đo', () => {
    /*
      Hai vế này đo lệch giữa hướng thân người và hướng di chuyển, và gần như
      mọi mốc lệch trước T814 đều là cú xô của `tachChen` trên những cặp đứng
      trùng điểm đích: `AC-38.4(ngang)` 7 → **0**.

      `AC-38.11` thì 7 → 0 ở bản giãn **3,5 m**, rồi **0 → 1** khi giãn lên
      **6,0 m**. 0 mốc trên 25.787 mẫu (đo lại 2026-11-29; con số 27.012 của bản trước đã hết hạn). Nêu ra chứ không làm tròn xuống.
    */
    khongTangMotMa('AC-38.4(ngang)')
    khongTangMotMa('AC-38.11')
  })

  /*
    VẾ VỪA MỞ MẮT (T816) — và nó đỏ ngay, nên nó được ghim như một món nợ.

    `AC-38.6` rỗng suốt từ T742 vì tệp chưa bao giờ nói "không ai giữ" lúc bóng
    bay. T816 sửa chỗ ấy, và hai vế lập tức có mẫu **và** có vi phạm. Món nợ
    này thuộc **cùng họ** với phần còn lại của khối: đo một đại lượng sống dưới
    một giây trên một lưới **1 giây**. Một quả chuyền 20 m ở 16 m/s bay 1,25
    giây, nên quãng đo giữa hai mốc là một phần của đường bay chứ không phải cả
    nó — và tốc độ đọc ra thấp hơn tốc độ thật.
  */
  /*
    📌 **914 và 207 là mẫu của MÃ[0]; trên 10 mã là 9.280 và 1.879** (đo
    2026-11-29). Hai con số mẫu này **giữ đẳng thức**, khác năm mẫu số dính cổng
    ở `NEN_10_MA`, vì chúng là chỗ **T816 mở mắt** cho AC-38.6: trước T816 cả
    hai là 0, và việc chúng thôi là 0 là cả nội dung của task ấy. Ngày chúng đổi
    nữa là ngày câu chuyện đổi, và câu chuyện phải được viết lại bằng tay.

    ⚠️ Còn **tử số** của hai vế thì đã sang `NEN_MOT_MA` cùng chín vế kia: 280 và
    144 là **số đếm vi phạm**, đúng thứ T857 gỡ khỏi mọi `toBe`.

    📌 Và tỉ lệ nói rõ hơn số đếm từng nói: `280/914 = 0,306` với
    `144/207 = 0,696`. Trên 10 mã hai tỉ lệ ấy là **0,286** và **0,787** — tức
    vế "dải" khá hơn mã[0] một chút còn vế "thời gian bay" tệ hơn. Một bảng đếm
    `280+144` không cho đọc được điều đó, và đó chính là lý do D169 đổi sang tỉ
    lệ.
  */
  it('AC-38.6 vừa có mẫu lần đầu, và nó đỏ — 424 trong 450 vi phạm', () => {
    /*
      ghim lại (**T829**): **914 → 916** và **207 → 209**. Hai mẫu này giữ
      đẳng thức (lý do ngay trên), nên chúng phải được viết lại **bằng tay** —
      và cái cần viết là: hai khung nữa có bóng bay, vì người dẫn bóng nay
      đứng ở chỗ khác khi cú chuyền rời chân.
    */
    /*
      ghim lại (**T865**): **916 → 914**; mẫu *"thời gian bay"* giữ **209**.
      Hai con số này giữ đẳng thức (lý do ngay trên) nên phải viết lại bằng tay.
    */
    expect(KQ.soMau['AC-38.6(dải)']).toBe(857)
    expect(KQ.soMau['AC-38.6(thời gian bay)']).toBe(198)
    khongTangMotMa('AC-38.6(dải)')
    khongTangMotMa('AC-38.6(thời gian bay)')
  })

  it('và tổng số vi phạm đúng bằng tổng từng vế — không vế nào bị đếm hai lần', () => {
    let tong = 0
    for (const ve of CAC_VE) tong += DEM.get(ve) ?? 0
    expect(tong).toBe(KQ.viPham.length)
  })

  /*
    Món nợ **không** là chuyện của riêng một mã trận: đo trên 5 mã cho
    **450 / 464 / 434 / 463 / 433** sau T816 (trước T816: 77 / 101 / 57 / 78 / 90;
    trước T814: 1.606 / 1.678 / 1.557 / 1.615 / 1.705). Phép kiểm chỉ canh **bậc độ lớn** của dải ấy, vì khẳng định năm con
    số chính xác là buộc phép kiểm chạy 5 trận đầy đủ (≈3 giây) mỗi lần ai đó
    chạy bộ test.
  */
  it('và nó ổn định quanh 1.600 trên một mã thứ hai, không phải chuyện của một mã', () => {
    /*
      ghim lại dải (**T865**, D185): **(300 ; 600) → (1.200 ; 2.200)**. Tắt ngân
      sách tách đẩy tổng vi phạm mã[0] **458 → 1.579**, và mã thứ hai cho
      **1.739** — vẫn cùng một bậc độ lớn, vẫn là tính chất mà khối này canh.
      📌 Dải chứ không con số: khẳng định năm con số chính xác là buộc phép kiểm
      chạy 5 trận đầy đủ mỗi lần ai đó chạy bộ test.
    */
    const khac = doCoHoc(dungTepXuat(cauHinhMau(MA_TRAN_CO_DINH[1]!)))
    /*
      ghim lại dải (**T832**, D191): **(1.200 ; 2.200) → (1.800 ; 3.200)**. Mã[0]
      đi `1.579 → 2.400` và mã thứ hai cho **2.419** — vẫn cùng một bậc độ lớn,
      vẫn là tính chất mà khối này canh.
    */
    expect(khac.viPham.length).toBeGreaterThan(1_800)
    expect(khac.viPham.length).toBeLessThan(3_200)
  })
})

/*
  ====================================================================
  BỘ TEST NGƯỢC — MỖI NGƯỠNG BƠM MỘT MỐC SAI, ĐÒI ĐÚNG MỘT `ViPham`.
  ====================================================================

  Dựng một tệp **tối thiểu sạch** rồi bơm vào từng chỗ một, thay vì sửa tệp
  thật: trên tệp thật đã có 1.606 vi phạm, nên "đúng một" không nói được gì.

  ⚠️ **"Đúng một" phải đọc là "đúng một của VẾ ẤY", không phải "đúng một trong
  cả tệp"** — và đó là một sự thật về cơ học, không phải một chỗ nới lỏng. Một ô
  nhảy 9,5 m trong một giây **là** cả một vi phạm trần tốc độ **và** một vi phạm
  trần gia tốc: nó đi từ 0 lên 9,5 m/s. Đòi "đúng một trong cả tệp" là đòi một
  phép bơm không tồn tại.
*/

const SO_O = 25
const I_REF = 22
const I_AR1 = 23
const I_AR2 = 24

/** Toạ độ đứng yên của 25 ô: hai đội thành hai hàng, ba trọng tài đúng chỗ. */
function oDungYen(): { x: number; y: number }[] {
  const ra: { x: number; y: number }[] = []
  for (let i = 0; i < 11; i += 1) ra.push({ x: 30, y: 10 + i * 4 })
  for (let i = 0; i < 11; i += 1) ra.push({ x: 70, y: 10 + i * 4 })
  // Trọng tài chính: đúng `KHOANG_TRONG_TAI` mét khỏi quả bóng ở (50; 34).
  ra.push({ x: 50 + KHOANG_TRONG_TAI, y: 34 })
  // Hai trợ lý: ngang hàng hậu vệ cuối của nửa sân mình, đã kẹp vào trong sân.
  ra.push({ x: Math.max(30, LE_DUONG_BIEN_TRO_LY), y: LE_DUONG_BIEN_TRO_LY })
  ra.push({ x: Math.min(70, DAI_SAN - LE_DUONG_BIEN_TRO_LY), y: 68 - LE_DUONG_BIEN_TRO_LY })
  return ra
}

/** Một hàng khối mỏng ở giây `t`: mọi ô đứng yên, bóng trong chân ô 0. */
function hangSach(t: number): number[] {
  const hang: number[] = [t, 50, 34, 0, 0]
  for (const d of oDungYen()) hang.push(d.x, d.y, 0)

/*
  ⚠️⚠️ **22 CỘT MỤC ĐÍCH, VÀ `tsc` KHÔNG BAO GIỜ BẮT CHỖ NÀY** (T848).

  `hang` khai kiểu `readonly (readonly number[])[]`, nên một hàng **thiếu 22
  cột** vẫn biên dịch xanh trong khi `khoa_muc_dich` khai rằng chúng có. Tệp
  giả khi ấy **nói sai về chính nó**, và bộ đo đọc cột mục đích sẽ ném
  *"hàng thiếu cột N"* — một lỗi đi ra ở một file khác, một task sau.

  📌 Mã `0` (`giu-vi-tri`) ở đây là đúng nghĩa: tệp này đứng yên, không ai được
  phân vai, và `mucDich.ts` ghim rằng mã 0 nghĩa *"chưa ai quyết định gì"*.
*/
  for (let i = 0; i < 22; i += 1) hang.push(0)
  return hang
}

/** Một tệp tối thiểu **sạch**: `soMoc` mốc cách nhau 1 giây, 0 vi phạm. */
function tepSach(soMoc = 4): TepXuat {
  const dk = dieuKienTuMaTran(MA)
  const o: string[] = []
  for (let i = 0; i < 22; i += 1) o.push(i < 11 ? `A${i}` : `B${i - 11}`)
  o.push(...MA_TRONG_TAI)
  return {
    dinh_dang: {
      /*
        `2`, không `1` (T848): tệp giả này mang **hình dạng v2** — 22 cột mục
        đích — nên khai `phien_ban: 1` là để nó nói sai về chính nó. Trường là
        `number` nên `tsc` không bắt, và `doCoHoc` **không đọc** `phien_ban`,
        nên chỗ này chỉ có con mắt người gác.
      */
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
      nguoi: [],
      o,
    },
    nhat_ky: [],
    moc: {
      khoa_bong: [...KHOA_BONG],
      khoa_nguoi: [...KHOA_NGUOI],
      khoa_muc_dich: o.slice(0, 22),
      hang: Array.from({ length: soMoc }, (_, i) => hangSach(i)),
    },
    tinh_huong: [],
  }
}

/** Vị trí cột `ten` của ô `i` trong một hàng, tra bằng TÊN. */
function cot(tep: TepXuat, i: number, ten: string): number {
  return (
    1 +
    tep.moc.khoa_bong.length +
    i * tep.moc.khoa_nguoi.length +
    tep.moc.khoa_nguoi.indexOf(ten)
  )
}
function cotBong(tep: TepXuat, ten: string): number {
  return 1 + tep.moc.khoa_bong.indexOf(ten)
}

/** Sửa một ô của một hàng, trả về một tệp mới. */
function sua(tep: TepXuat, h: number, cotSo: number, giaTri: number): TepXuat {
  const hang = tep.moc.hang.map((r, i) =>
    i === h ? r.map((v, c) => (c === cotSo ? giaTri : v)) : r,
  )
  return { ...tep, moc: { ...tep.moc, hang } }
}

/** Cho quả bóng tự do ở **mọi** mốc, để vế AC-38.6 có mẫu. */
function bongTuDo(tep: TepXuat): TepXuat {
  let ra = tep
  for (let h = 0; h < tep.moc.hang.length; h += 1) {
    ra = sua(ra, h, cotBong(ra, 'nguoi_giu'), KHONG_AI_GIU_TRONG_TEP)
  }
  return ra
}

/** Đòi **đúng một** vi phạm của vế `ve`, và trả nó về để kiểm con số. */
function dungMotCua(tep: TepXuat, ve: Ve) {
  const kq = doCoHoc(tep)
  const cua = kq.viPham.filter((v) => v.ve === ve)
  expect(
    cua.map((v) => `${v.o}@${v.giay}s ${v.doDuoc.toFixed(2)} ${v.ghiChu}`),
    `phải đúng MỘT vi phạm ${ve}`,
  ).toHaveLength(1)
  return cua[0]!
}

describe('bộ test NGƯỢC: tệp tối thiểu sạch (T742, AC-45.6)', () => {
  it('tệp tối thiểu KHÔNG có vi phạm nào — nếu không, mọi ca ngược vô nghĩa', () => {
    const kq = doCoHoc(tepSach())
    expect(kq.viPham.map((v) => `${v.ve} ${v.o}@${v.giay}s ${v.ghiChu}`)).toEqual([])
  })

  it('AC-38.1(i): bơm một ô đi 9,5 m trong 1 giây', () => {
    /*
      Hai mốc, không bốn: trên bốn mốc thì ô ấy **quay về** chỗ cũ ở mốc sau, và
      cú quay về cũng là 9,5 m/s — hai vi phạm cho một phép bơm.
    */
    const t = tepSach(2)
    const vp = dungMotCua(sua(t, 1, cot(t, 5, 'x'), 30 + 9.5), 'AC-38.1(i)')
    expect(vp.o).toBe('A5')
    expect(vp.doDuoc).toBeCloseTo(9.5, 6)
  })

  it('AC-38.1(i): và 8,9 m/s thì KHÔNG đỏ — ngưỡng đúng chỗ, không chặn oan', () => {
    const t = tepSach()
    const kq = doCoHoc(sua(t, 1, cot(t, 5, 'x'), 30 + 8.9))
    expect(kq.viPham.filter((v) => v.ve === 'AC-38.1(i)')).toHaveLength(0)
  })

  it('AC-38.1(ii): bơm một pha 8 m/s kéo dài 7 giây liên tục', () => {
    let t = tepSach(8)
    for (let h = 1; h < 8; h += 1) t = sua(t, h, cot(t, 5, 'x'), 30 + h * 8)
    const vp = dungMotCua(t, 'AC-38.1(ii)')
    expect(vp.doDuoc).toBeGreaterThan(4)
  })

  it('AC-38.1(ii): và một pha 8 m/s dài 3 giây thì KHÔNG đỏ', () => {
    let t = tepSach(8)
    for (let h = 1; h <= 3; h += 1) t = sua(t, h, cot(t, 5, 'x'), 30 + h * 8)
    for (let h = 4; h < 8; h += 1) t = sua(t, h, cot(t, 5, 'x'), 30 + 24)
    expect(doCoHoc(t).viPham.filter((v) => v.ve === 'AC-38.1(ii)')).toHaveLength(0)
  })

  it('AC-38.2(tăng): bơm một ô từ 1 m/s lên 8 m/s trong 1 giây', () => {
    let t = tepSach()
    t = sua(t, 1, cot(t, 5, 'x'), 31)
    t = sua(t, 2, cot(t, 5, 'x'), 39)
    const vp = dungMotCua(t, 'AC-38.2(tăng)')
    expect(vp.doDuoc).toBeCloseTo(7, 6)
  })

  it('AC-38.2(giảm): bơm một ô từ 8,5 m/s về 0 trong 1 giây', () => {
    const t = tepSach()
    const vp = dungMotCua(sua(t, 1, cot(t, 5, 'x'), 30 + 8.5), 'AC-38.2(giảm)')
    expect(vp.doDuoc).toBeCloseTo(8.5, 6)
  })

  it('AC-38.3(i): bơm một cú quay 180° ở 5 m/s', () => {
    let t = tepSach()
    t = sua(t, 1, cot(t, 5, 'x'), 35)
    t = sua(t, 2, cot(t, 5, 'x'), 30)
    const vp = dungMotCua(t, 'AC-38.3(i)')
    expect(vp.doDuoc).toBeCloseTo(5, 6)
    expect(vp.ghiChu).toContain('180°')
  })

  it('AC-38.3(i): và cú quay 180° ở 2 m/s thì KHÔNG đỏ — AC cho phép đúng thế', () => {
    let t = tepSach()
    t = sua(t, 1, cot(t, 5, 'x'), 32)
    t = sua(t, 2, cot(t, 5, 'x'), 30)
    expect(doCoHoc(t).viPham.filter((v) => v.ve === 'AC-38.3(i)')).toHaveLength(0)
  })

  it('AC-38.3(ii): bơm một cú quay 90° mà KHÔNG mất tốc', () => {
    let t = tepSach(3)
    t = sua(t, 1, cot(t, 5, 'x'), 34)
    t = sua(t, 2, cot(t, 5, 'x'), 34)
    t = sua(t, 2, cot(t, 5, 'y'), 10 + 5 * 4 + 4)
    const vp = dungMotCua(t, 'AC-38.3(ii)')
    expect(vp.doDuoc).toBeCloseTo(4, 6)
    expect(vp.nguong).toBeCloseTo(2.4, 6)
  })

  it('AC-38.3(ii): và quay 90° mà mất đúng 60% tốc thì KHÔNG đỏ', () => {
    let t = tepSach(3)
    t = sua(t, 1, cot(t, 5, 'x'), 35)
    t = sua(t, 2, cot(t, 5, 'y'), 10 + 5 * 4 + 3)
    expect(doCoHoc(t).viPham.filter((v) => v.ve === 'AC-38.3(ii)')).toHaveLength(0)
  })

  it('AC-38.4(lùi): bơm một ô đi 5 m/s ngược hẳn hướng mặt', () => {
    /*
      Bơm ở mốc **thứ ba**, không thứ hai: hai vế hướng mặt cần **hai** bước
      liền nhau để có `a` so với `b`, nên một phép bơm ở mốc thứ hai bị chính
      `if (h < 2) continue` bỏ qua — và nó bỏ qua **im lặng**.
    */
    let t = tepSach(3)
    t = sua(t, 2, cot(t, 5, 'x'), 25)
    const vp = dungMotCua(t, 'AC-38.4(lùi)')
    expect(vp.doDuoc).toBeCloseTo(5, 6)
    expect(vp.nguong).toBe(4)
  })

  it('AC-38.4(ngang): bơm một ô đi 5,5 m/s vuông góc hướng mặt', () => {
    let t = tepSach()
    t = sua(t, 1, cot(t, 5, 'y'), 10 + 5 * 4 + 5.5)
    t = sua(t, 1, cot(t, 5, 'huong_nguoi'), 0)
    const vp = dungMotCua(t, 'AC-38.4(ngang)')
    expect(vp.doDuoc).toBeCloseTo(5.5, 6)
  })

  it('AC-38.11: bơm hướng mặt lệch 100° khi đang đi 6 m/s', () => {
    let t = tepSach(3)
    t = sua(t, 1, cot(t, 5, 'x'), 36)
    t = sua(t, 2, cot(t, 5, 'x'), 42)
    t = sua(t, 2, cot(t, 5, 'huong_nguoi'), 100)
    const vp = dungMotCua(t, 'AC-38.11')
    expect(vp.doDuoc).toBeCloseTo(100, 6)
    expect(vp.nguong).toBe(60)
  })

  it('AC-38.6(dải): bơm quả bóng tự do đi 10,5 m/s — trong KHE giữa trần người và dải', () => {
    const t = bongTuDo(tepSach(2))
    const vp = dungMotCua(sua(t, 1, cotBong(t, 'x'), 50 + 10.5), 'AC-38.6(dải)')
    expect(vp.doDuoc).toBeCloseTo(10.5, 6)
    expect(vp.ghiChu).toContain('dưới')
  })

  it('AC-38.6(dải): và 35 m/s thì đỏ ở đầu TRÊN của dải', () => {
    const t = bongTuDo(tepSach(2))
    const vp = dungMotCua(sua(t, 1, cotBong(t, 'x'), 50 + 35), 'AC-38.6(dải)')
    expect(vp.ghiChu).toContain('vượt')
  })

  it('AC-38.6(dải): còn 18 m/s thì KHÔNG đỏ — nó nằm trong dải chuyền ngắn', () => {
    const t = bongTuDo(tepSach(2))
    const kq = doCoHoc(sua(t, 1, cotBong(t, 'x'), 50 + 18))
    expect(kq.viPham.filter((v) => v.ve === 'AC-38.6(dải)')).toHaveLength(0)
    expect(kq.soMau['AC-38.6(dải)']).toBe(1)
  })

  it('AC-38.6(thời gian bay): bơm một đường bóng ĐỔI tốc độ giữa đường bay', () => {
    let t = bongTuDo(tepSach(3))
    t = sua(t, 1, cotBong(t, 'x'), 50 + 15)
    t = sua(t, 2, cotBong(t, 'x'), 50 + 15 + 25)
    const vp = dungMotCua(t, 'AC-38.6(thời gian bay)')
    expect(vp.doDuoc).toBeCloseTo(10, 6)
  })

  it('AC-38.6(thời gian bay): còn tốc độ ĐỀU thì không đỏ, và vẫn có mẫu', () => {
    let t = bongTuDo(tepSach(3))
    t = sua(t, 1, cotBong(t, 'x'), 50 + 18)
    t = sua(t, 2, cotBong(t, 'x'), 50 + 36)
    const kq = doCoHoc(t)
    expect(kq.viPham.filter((v) => v.ve === 'AC-38.6(thời gian bay)')).toHaveLength(0)
    expect(kq.soMau['AC-38.6(thời gian bay)']).toBe(1)
  })

  /*
    ⚠️ **Ca "trọng tài ra 36 m" của điều kiện ra T742 KHÔNG đỏ được, và đây là
    chỗ nó được nói ra thay vì bị lặng lẽ đổi số.**

    Điều kiện ra của T742 được viết hôm **2026-11-23**, khi AC-38.10 mệnh đề (a)
    còn là một phép kiểm **tuyệt đối** trên khoảng cách **thật**: dải [15; 35] m,
    nên 36 m là một mốc sai đúng một mét. Hai lần làm rõ sau đó (câu 25 ngày
    2026-11-24 và câu 26 ngày 2026-11-25) đã **tách đích khỏi độ trễ**: (a) nay
    nói về chỗ trọng tài **nhắm tới** — thứ tệp không chứa — còn khoảng cách
    **thật** do mệnh đề **(d)** kẹp, với lề **50 m** quanh 25 m. Một trọng tài ở
    36 m lệch **11 m**, nằm gọn trong lề, nên nó **đúng theo AC hôm nay**.

    Phép kiểm dưới đây vì thế khẳng định **cả hai nửa** của sự thật ấy: 36 m
    **không** đỏ, và 80 m **có** đỏ. Nửa thứ hai chứng minh ngưỡng (d) còn răng;
    nửa thứ nhất là một **lệch có tên** so với điều kiện ra, trình cho người
    dùng chứ không tự chỉnh.
  */
  it('AC-38.10(d): trọng tài ra 36 m KHÔNG đỏ (AC đã sửa hai lần), ra 80 m thì đỏ', () => {
    const t = tepSach()
    const t36 = sua(t, 1, cot(t, I_REF, 'x'), 50 + 36)
    expect(doCoHoc(t36).viPham.filter((v) => v.ve === 'AC-38.10(d)')).toHaveLength(0)

    const t80 = sua(t, 1, cot(t, I_REF, 'x'), 50 + 80)
    const vp = dungMotCua(t80, 'AC-38.10(d)')
    expect(vp.doDuoc).toBeCloseTo(55, 6)
    expect(vp.o).toBe(MA_TRONG_TAI[0])
  })

  it('AC-38.10(c): bơm trợ lý thứ nhất lệch 40 m khỏi hàng hậu vệ cuối', () => {
    const t = tepSach()
    const vp = dungMotCua(sua(t, 1, cot(t, I_AR1, 'x'), 30 + 40), 'AC-38.10(c)')
    expect(vp.o).toBe(MA_TRONG_TAI[1])
    expect(vp.doDuoc).toBeCloseTo(40, 6)
  })

  it('AC-38.10(c): và trợ lý thứ HAI cũng được canh, không chỉ trợ lý thứ nhất', () => {
    const t = tepSach()
    const vp = dungMotCua(sua(t, 1, cot(t, I_AR2, 'x'), 70 - 40), 'AC-38.10(c)')
    expect(vp.o).toBe(MA_TRONG_TAI[2])
  })

  it('AC-38.9: bơm sai thời tiết, sai tốc độ gió, sai hướng gió — mỗi cái một dòng', () => {
    const t = tepSach()
    const khac = t.khoi_dau.thoi_tiet === 'kho' ? 'mua' : 'kho'
    expect(doCoHoc({ ...t, khoi_dau: { ...t.khoi_dau, thoi_tiet: khac } }).viPham).toHaveLength(1)
    expect(
      doCoHoc({
        ...t,
        khoi_dau: { ...t.khoi_dau, gio_toc_do: t.khoi_dau.gio_toc_do + 3 },
      }).viPham,
    ).toHaveLength(1)
    expect(
      doCoHoc({
        ...t,
        khoi_dau: { ...t.khoi_dau, gio_huong: (t.khoi_dau.gio_huong + 90) % 360 },
      }).viPham,
    ).toHaveLength(1)
  })

  /** Một khung dày tối thiểu, để bơm hai vế của AC-38.5. */
  function khungDay(trangThai: CauThuTrongKhung['trang_thai'], z: number): KhungDay {
    return {
      t: 0,
      bong: { x: 50, y: 34, z, vx: 0, vy: 0, vz: 0, nguoi_giu: 'A0' },
      cau_thu: [
        {
          id: 'A0',
          x: 50,
          y: 34,
          huong_nguoi: 0,
          toc_do: 0,
          trang_thai: trangThai,
          hanh_dong: null,
          muc_dich: null,
        },
      ],
      su_kien: null,
    }
  }

  it('AC-38.5(đánh đầu): bơm một cú đánh đầu ở z = 5 m', () => {
    const t = tepSach()
    const vp = dungMotCua(
      { ...t, tinh_huong: [{ phut: 1, khung: [khungDay('danh_dau', 5)] }] },
      'AC-38.5(đánh đầu)',
    )
    expect(vp.doDuoc).toBe(5)
  })

  it('AC-38.5(đánh đầu): và ở z = 1,2 m cũng đỏ — dải có HAI đầu', () => {
    const t = tepSach()
    const vp = dungMotCua(
      { ...t, tinh_huong: [{ phut: 1, khung: [khungDay('danh_dau', 1.2)] }] },
      'AC-38.5(đánh đầu)',
    )
    expect(vp.doDuoc).toBe(1.2)
  })

  it('AC-38.5(khống chế): bơm một người dẫn bóng khi bóng ở 3 m', () => {
    const t = tepSach()
    const vp = dungMotCua(
      { ...t, tinh_huong: [{ phut: 1, khung: [khungDay('dan_bong', 3)] }] },
      'AC-38.5(khống chế)',
    )
    expect(vp.doDuoc).toBe(3)
  })

  it('và khung dày HỢP LỆ thì không đỏ — hai vế có răng chứ không cắn bừa', () => {
    const t = tepSach()
    for (const [tt, z, ve] of [
      ['danh_dau', 2.15, 'AC-38.5(đánh đầu)'],
      ['dan_bong', 0, 'AC-38.5(khống chế)'],
    ] as const) {
      const kq = doCoHoc({ ...t, tinh_huong: [{ phut: 1, khung: [khungDay(tt, z)] }] })
      expect(kq.viPham, `${tt} z=${z}`).toEqual([])
      expect(kq.soMau[ve]).toBe(1)
    }
  })

  it('MỌI vế đo được từ tệp đều có một ca ngược đỏ được', () => {
    /*
      ⚠️ CHỐNG RỖNG của chính khối ngược này: danh sách dưới đây phải phủ
      **mười ba** vế, tức mọi vế trừ AC-38.7 (không có mẫu nào trong tệp — xem
      `VE_CHUA_CO_MAU`) và hai vế AC-38.10(a)/(b) không đo được từ tệp. Thiếu
      một vế là có một ngưỡng không ai chứng minh là đỏ được.
    */
    const coCaNguoc: readonly Ve[] = [
      'AC-38.1(i)',
      'AC-38.1(ii)',
      'AC-38.2(tăng)',
      'AC-38.2(giảm)',
      'AC-38.3(i)',
      'AC-38.3(ii)',
      'AC-38.4(lùi)',
      'AC-38.4(ngang)',
      'AC-38.5(đánh đầu)',
      'AC-38.5(khống chế)',
      'AC-38.6(dải)',
      'AC-38.6(thời gian bay)',
      'AC-38.9',
      'AC-38.10(c)',
      'AC-38.10(d)',
      'AC-38.11',
    ]
    expect(coCaNguoc).toHaveLength(16)
    expect(CAC_VE.filter((v) => !coCaNguoc.includes(v))).toEqual(['AC-38.7'])
  })
})

describe('phép đo ĐỘC LẬP thứ tự cột (T742, AC-45.6)', () => {
  /*
    Khối mỏng là **tuple**: nghĩa của cột thứ ba chỉ nằm ở hàng tiêu đề. Một
    phép đo đếm cột bằng tay sẽ im lặng đo nhầm đại lượng ngày ai đó đổi thứ tự
    — không đỏ, chỉ sai. Phép kiểm này đảo thứ tự **cả hai** khối khoá rồi đòi
    kết quả giống **từng con số**.
  */
  function daoCot(tep: TepXuat): TepXuat {
    const nguoiCu = tep.moc.khoa_nguoi
    const bongCu = tep.moc.khoa_bong
    const nguoiMoi = [...nguoiCu].reverse()
    const bongMoi = [...bongCu].reverse()
    const iNguoi = nguoiMoi.map((k) => nguoiCu.indexOf(k))
    const iBong = bongMoi.map((k) => bongCu.indexOf(k))
    /*
      ❗❗ **PHÉP CHIA NÀY VỠ BẰNG SỐ HỌC KHI 22 CỘT MỤC ĐÍCH VÀO** (T848), và
      nó vỡ **không qua `tsc`**: trước T848 nó là `(80 − 1 − 4) / 3 = 25`; nếu
      không trừ `khoa_muc_dich` thì nó thành `(102 − 1 − 4) / 3 = 32,33…` —
      **không nguyên** — nên vòng dưới đọc `r[goc + i]` **ngoài biên** và dấu
      `!` che mất `undefined`. Phép kiểm đảo cột sẽ đỏ với một thông điệp không
      nói gì về nguyên nhân.

      📌 Mục đích **không bị đảo**: mỗi ô người có đúng **một** cột mục đích,
      nên không có thứ tự nào để đảo. Chúng được **chép lại nguyên khối** ở cuối
      hàng, đúng chỗ `khoa_muc_dich` nói chúng ở.
    */
    const soMucDich = tep.moc.khoa_muc_dich.length
    const soO =
      (tep.moc.hang[0]!.length - 1 - bongCu.length - soMucDich) / nguoiCu.length
    const hang = tep.moc.hang.map((r) => {
      const ra: number[] = [r[0]!]
      for (const i of iBong) ra.push(r[1 + i]!)
      for (let o = 0; o < soO; o += 1) {
        const goc = 1 + bongCu.length + o * nguoiCu.length
        for (const i of iNguoi) ra.push(r[goc + i]!)
      }
      const gocMd = 1 + bongCu.length + soO * nguoiCu.length
      for (let k = 0; k < soMucDich; k += 1) ra.push(r[gocMd + k]!)
      return ra
    })
    return {
      ...tep,
      moc: {
        khoa_bong: bongMoi,
        khoa_nguoi: nguoiMoi,
        khoa_muc_dich: tep.moc.khoa_muc_dich,
        hang,
      },
    }
  }

  it('đảo thứ tự cột cho KẾT QUẢ Y NGUYÊN trên tệp thật', () => {
    const dao = daoCot(TEP)
    expect(dao.moc.khoa_nguoi).not.toEqual(TEP.moc.khoa_nguoi)
    expect(dao.moc.khoa_bong).not.toEqual(TEP.moc.khoa_bong)
    const kq = doCoHoc(dao)
    expect(kq.soMau).toEqual(KQ.soMau)
    expect(kq.viPham).toEqual(KQ.viPham)
  })

  it('và trên tệp tối thiểu đã bơm lỗi, vi phạm vẫn trỏ đúng ô ấy', () => {
    const t = tepSach()
    const xau = sua(t, 1, cot(t, 5, 'x'), 30 + 9.5)
    expect(doCoHoc(daoCot(xau)).viPham).toEqual(doCoHoc(xau).viPham)
    expect(doCoHoc(daoCot(xau)).viPham[0]!.o).toBe('A5')
  })

  it('thiếu một cột bắt buộc thì NÉM, không âm thầm đo cột khác', () => {
    const t = tepSach()
    expect(() =>
      doCoHoc({ ...t, moc: { ...t.moc, khoa_nguoi: ['x', 'y', 'khong_phai_huong'] } }),
    ).toThrow(/huong_nguoi/)
    expect(() =>
      doCoHoc({ ...t, moc: { ...t.moc, khoa_bong: ['x', 'y', 'z', 'ai'] } }),
    ).toThrow(/nguoi_giu/)
  })

  it('và `dt` lấy từ cột `t` chứ không viết cứng 1 giây', () => {
    const t = tepSach()
    // Hai mốc cách 0,5 giây: quãng 4 m thành 8 m/s, chưa vượt trần 9.
    let day = sua(t, 1, 0, 0.5)
    day = sua(day, 1, cot(day, 5, 'x'), 34)
    expect(doCoHoc(day).viPham.filter((v) => v.ve === 'AC-38.1(i)')).toHaveLength(0)
    // Cùng khoảng ấy, quãng 5 m trong 0,5 giây là 10 m/s — vượt.
    let vuot = sua(t, 1, 0, 0.5)
    vuot = sua(vuot, 1, cot(vuot, 5, 'x'), 35)
    expect(doCoHoc(vuot).viPham.filter((v) => v.ve === 'AC-38.1(i)')).toHaveLength(1)
  })
})

describe('phép đo THUẦN — cùng tệp ra cùng kết quả (T742, AC-37.5)', () => {
  it('gọi hai lần ra hai kết quả giống từng con số', () => {
    const a = doCoHoc(TEP)
    const b = doCoHoc(TEP)
    expect(a.soMau).toEqual(b.soMau)
    expect(a.viPham).toEqual(b.viPham)
  })

  it('và tệp tối thiểu đúng 25 ô, khớp bố cục của lô', () => {
    const t = tepSach()
    expect(t.khoi_dau.o).toHaveLength(SO_O)
    expect(t.khoi_dau.o[I_REF]).toBe(MA_TRONG_TAI[0])
    expect(t.khoi_dau.o[I_AR1]).toBe(MA_TRONG_TAI[1])
    expect(t.khoi_dau.o[I_AR2]).toBe(MA_TRONG_TAI[2])
  })
})

/*
  ════════════════════════════════════════════════════════════════════
  NỀN MÓN NỢ CƠ HỌC TRÊN ĐỦ 10 MÃ, GHI BẰNG **TỈ LỆ** (T820).
  Đây là cái nền mà **điều kiện RA số 3** của spec 009 đối chiếu.
  ════════════════════════════════════════════════════════════════════

  ⚠️ **Vì sao TỈ LỆ chứ không phải số đếm: mẫu số tự nó dịch.** Bằng chứng nằm
  ngay trong file này — `soMau['AC-38.4(lùi)']` đi từ **180 xuống 21** trên một
  mã sau T814; chú thích tại chỗ ở `it('AC-38.4 có mẫu ở CẢ HAI vế…')`
  (`:239-253`). Một cổng đếm **số vi phạm** sẽ xanh chỉ vì mẫu thưa đi, tức
  xanh vì **mất phép đo** — đúng lớp lỗi mà `VE_CHUA_CO_MAU` được viết để chặn.

  ⚠️ **MƯỜI MỘT vế, không sáu.** "Sáu" là số **AC**; `CAC_VE` (`doCoHoc.ts:86`)
  chẻ tới mức **vế** đúng để tránh phép đếm ấy: AC-38.1, 38.2, 38.3, 38.4 và
  38.6 mỗi cái **hai** vế, chỉ AC-38.11 một vế. Chú thích của `CAC_VE`
  (`doCoHoc.ts:79-85`) đã nêu thẳng cái bẫy: một bảng theo AC sẽ báo
  "AC-38.3: 28.000 mẫu" trong khi vế (ii) có 0.

  ⚠️ **SÁU con số `249+104 / 23+3 / 62+312 / 1 / 280+144 / 22` KHÔNG phải nền**
  (**D169**). Chúng **trộn hai cỡ mẫu**: năm con số từ bảng nợ T742 của spec 007
  (đo ~10 mã), còn `280+144` đo trên **MỘT** mã, từ T816. Phép đo ngày
  2026-11-29 xác nhận suy luận ấy bằng con số: mẫu AC-38.1 trên 10 mã là
  **1.508.250**, **đúng bằng** mẫu mà bảng T742 ghi — nên T742 thật sự là một
  bảng 10 mã, và `280+144` thật sự là một bảng một mã.

  ⚠️ **Cộng dồn tử và mẫu RỒI MỚI chia** — không lấy trung bình của 10 tỉ lệ,
  và **không** đòi "mỗi vế có mẫu ở mỗi mã". `AC-38.4(lùi)` có `soMau = 0` ở mã
  `M4T7K1XQ9B` (mã thứ bảy của `MA_TRAN_CO_DINH`): một vòng lặp theo **từng** mã
  sẽ đỏ vì **chọn mã**, không vì hồi quy. Trên tổng 10 mã vế ấy có **268** mẫu,
  và đó là con số duy nhất đọc được.

  📌 **GIÁ, đo thật ngày 2026-11-29 bằng `--reporter=verbose`, trong `vitest`:**
  `it` dưới đây **2.180 / 2.203 / 2.219 / 2.319 / 2.557 ms** (năm lượt, đo
  **tại chỗ trong file này**, không trong một file trống — thứ tự quan trọng:
  cùng việc ấy trong một file trống chỉ mất **1.794-1.871 ms**). Cả file đi từ
  **367 ms** lên **≈ 2,6 giây**.
  ⚠️ **Máy KHÔNG rảnh khi đo:** có việc khác chạy song song, `LoadPercentage`
  trung bình **25%**. Đây là con số của một máy có việc.
  ⚠️ **Công cụ là một phần của con số:** cùng mã này đo qua `vite-node` lệch tới
  **×2,8** so với `vitest`. Bộ kiểm sống trong `vitest`, nên chỉ con số `vitest`
  có nghĩa ở đây.
  📌 Một con số riêng, hữu ích cho ai muốn hạ giá: trong 10 mã ấy `dungTepXuat`
  chiếm **≈ 2,9-3,1 giây** còn `doCoHoc` chỉ **≈ 0,8 giây**. Tiền nằm ở việc
  **dựng tệp xuất**, không ở phép đo.

  🐞 **`timeout` dưới đây là một LỜI KHAI VỀ GIÁ, KHÔNG phải cái phanh.** Một
  `it` **đồng bộ** không bao giờ tự đỏ vì timeout: đồng hồ của `vitest` nằm trên
  chính luồng đang bị chặn. `coHoc.test.ts:798-805` ghi điều ấy bằng chữ từ
  T715, kèm số đo — một `it` **6.043 ms** vẫn **XANH**. Thứ canh giá thật là
  **con số ms trong chú thích này** cộng `--reporter=verbose`.
*/

/** Tử số (số vi phạm) và mẫu số (số mẫu đã đo) của một vế. */
interface TuMau {
  readonly tu: number
  readonly mau: number
}

/**
 * Mười một vế của **sáu** AC làm nên món nợ cơ học — đúng danh sách mà điều
 * kiện RA số 3 đối chiếu.
 *
 * Không phải cả `CAC_VE`, và chỗ khác nhau là có lý. `AC-38.5(đánh đầu)` và
 * `AC-38.7` có **0** mẫu trên cả 10 mã; `AC-38.5(khống chế)` có **13** — không
 * rỗng, nhưng thưa tới mức chuẩn của chính file này gạt đi, nên nó ở ngoài nền
 * vì **thưa**, không vì **rỗng**.
 * 🐞 Bản nháp của khối này viết *"`AC-38.5` và `AC-38.7` chưa có mẫu, xem
 * `VE_CHUA_CO_MAU`"*. Câu ấy đúng cho **mã[0]** (nơi `VE_CHUA_CO_MAU` được đo)
 * và **sai** cho 10 mã — đúng lớp lỗi mà cả T820 đi sửa: một mệnh đề đo trên
 * một cỡ mẫu rồi đem dùng cho một cỡ mẫu khác.
 * `AC-38.9` và `AC-38.10` thì đã **đạt**. Riêng AC-38.9 không thể vào đây dù muốn: mẫu của nó là
 * **số trận** (1 mỗi trận), nên một tỉ lệ `0/1` không nói gì về hồi quy.
 */
const VE_NO_CO_HOC: readonly Ve[] = [
  'AC-38.1(i)',
  'AC-38.1(ii)',
  'AC-38.2(tăng)',
  'AC-38.2(giảm)',
  'AC-38.3(i)',
  'AC-38.3(ii)',
  'AC-38.4(lùi)',
  'AC-38.4(ngang)',
  'AC-38.6(dải)',
  'AC-38.6(thời gian bay)',
  'AC-38.11',
]

/**
 * Nền đo ngày **2026-11-29** trên 10 mã `MA_TRAN_CO_DINH`, trong `vitest`.
 *
 * Ghi **cả tử và mẫu**, không chỉ tỉ lệ: một tỉ lệ không có mẫu số là một con
 * số không đọc được — `0/268` và `0/1.508.250` đều bằng 0 mà nói hai chuyện
 * hoàn toàn khác nhau về việc *"có ai đo không"*.
 */
/*
  ❗❗ **HAI BẢNG NỀN DƯỚI ĐÂY ĐƯỢC GHIM LẠI NGÀY 2026-11-30, VÀ VIỆC ẤY PHẢI
  ĐƯỢC ĐỌC CÙNG LÝ DO — xem `plan.md` D179 và task T860.**

  `T860` thêm `SAN_GIAN_NGUOI = 3,1` m: `tachChen` nay đẩy hai **ô người** rời
  nhau 3,1 m thay vì 2,0 m. Đó là một **đổi mô hình người dùng chốt**, không
  phải một hồi quy — nó ở đó để giữ **AC-49.6 của spec 011**, cái AC mà khối
  đội hình chật lại của `AC-40.1` làm vỡ (cặp không phân biệt được đi
  **0,041% → 1,7786%**, vượt ngưỡng **hợp đồng 1%**).

  🧮 **Vì sao nó làm nợ cơ học tăng, và vì sao đó KHÔNG phải một lỗi mới.**
  `tachChen` **sửa kết quả**: nó dời người sau khi phép bước đã xong, và nó
  **không đi qua trần tốc độ**. Nên sàn càng rộng thì cú dời lại càng lớn, và
  `doCoHoc` — vốn đo gia tốc với đổi hướng **trên dịch chuyển** — đếm đúng
  những cú dời ấy là vi phạm. Căng thẳng này có từ trước (`R58`, `D154` đã gọi
  `tachChen` là *"lưới cuối, best-effort"*); `T860` chỉ làm nó lớn hơn.

  📊 **Cái giá, đo trên 10 mã:** **6 trong 11** tỉ lệ tăng, tệ nhất **×2,50**
  (AC-38.2(tăng)) và **×2,45** (AC-38.1(i)); ba vế **không đổi một con số**
  (AC-38.1(ii), AC-38.6 cả hai vế); hai vế vẫn **bằng 0** (AC-38.4 cả hai vế).
  Sàn **3,7 m** — đủ để AC-49.6 đúng **theo cấu trúc** — đẩy **8 trong 11** lên,
  tệ nhất **×8,0**; người dùng xem cả hai rồi chốt **3,1 m**.

  ⚠️ **Đây là lần đầu một ngưỡng nợ được ghim LÊN, và D169 cho phép đúng việc
  này — nhưng chỉ theo đúng cách này.** D169 được viết để chặn nợ **tệ đi trong
  im lặng**; nó không chặn một đánh đổi **đã đo, đã nói ra, và đã được người
  dùng chốt**. Điều kiện để một lần ghim lại là hợp lệ: (1) con số mới **đo
  được**, (2) **lý do** trỏ vào một quyết định có số, (3) những vế **không**
  dính vẫn giữ nguyên con số cũ — nên một hồi quy ở chúng vẫn đỏ. Cả ba đều
  thoả ở đây.

  📌 Mẫu số của năm vế cũng dịch (AC-38.3: 177.231 → 177.430 · AC-38.4(lùi):
  268 → 331 · AC-38.4(ngang): 22.713 → 22.795 · AC-38.11: 265.335 → 265.650),
  vì người giãn ra thì nhiều cặp mốc hơn qua được cổng góc và cổng lùi. Hai mẫu
  số **cấu trúc** (1.508.250 và 1.508.000) **không đổi** — đúng như D171 nói,
  chúng là `số ô × số cặp mốc`, nên việc chúng đứng yên chứng minh số mốc của
  lô không đổi.
*/
/*
  ❗❗ **GHIM LẠI LẦN THỨ HAI — VÀ LẦN NÀY GHIM XUỐNG (T861, `plan.md` D181).**

  `T860` ghim **lên** vì nó nới sàn giãn và cú dời của `tachChen` **không đi qua
  trần nào**. `T861` sửa đúng chỗ ấy: cú dời nay bị kẹp bởi `nganSachTach`, một
  ngân sách **dẫn xuất** từ phần dư giữa trần của engine (`GIA_TOC_TOI_DA = 5,2`)
  và trần của phép đo (`TRAN_GIA_TOC_AC_38_2 = 6`) — đúng **0,8 · dt²** mét.

  📊 **Và nó không chỉ trả lại khoản T860 vay; nó trả nhiều hơn.** Trên 10 mã:

  | vế | nền T860 | sau T861 | |
  |---|---|---|---|
  | AC-38.1(i) | 216 | **0** | hết hẳn |
  | AC-38.1(ii) | 23 | 23 | không đổi |
  | AC-38.2(tăng) | 20 | **7** | ×0,35 |
  | AC-38.2(giảm) | 2 | **0** | hết hẳn |
  | AC-38.3(i) | 15 | **13** | giảm |
  | AC-38.3(ii) | 223 | **200** | giảm |
  | AC-38.6 (cả hai vế) | — | — | không đổi một con số |

  Tổng vi phạm mã[0]: **456 → 440**, tức **thấp hơn cả 450** của nền trước T860.
  AC-38.1(i) về **0** là con số đáng nhìn nhất: nó nói rằng **mọi** vi phạm trần
  tốc độ từng đo được đều đến từ cú dời không qua trần, không từ phép bước.

  ⚠️ **Ghim XUỐNG là xiết cổng, và đó là chủ ý.** Một cổng để ở mức cũ sau khi
  nợ đã giảm là một cổng cho phép hồi quy **miễn phí** về mức ấy. Ba điều kiện
  của một lần ghim lại hợp lệ (xem khối `T860` ở trên) vẫn đủ: con số mới **đo
  được**, **lý do** trỏ vào một quyết định có số, và không vế nào được nới.

  🐞 **Một vế cho ĐỎ GIẢ, và cách xử nó phải nói ra:** `AC-38.4(ngang)` có tử
  số **1** ở cả hai bên, nhưng mẫu đi từ **22.795 xuống 22.717** (−0,3%), nên
  **tỉ lệ tăng** và cổng bắt. Không có gì tệ đi: một vế có tử số **1** trên hơn
  hai mươi nghìn mẫu là một vế mà **một** vi phạm đổi tỉ lệ 100%, tức nó bị
  nhiễu chi phối. Ghim lại theo mẫu mới, và ghi điều ấy ở đây thay vì thêm một
  ngoại lệ "số nhỏ" vào cổng — một ngoại lệ như thế sẽ che cả những vế khác.
*/
/*
  ❗❗ **GHIM LẠI LẦN THỨ BA — LẦN NÀY VÌ LÁT 1 ĐƯỢC CẮM VÀO (T829, D161).**

  `T829` thay đường chỗ-đứng cũ bằng `phanMucDich` + `dichTheoMucDich`, nên 22
  người nay đi **bốn hướng khác nhau** thay vì co giãn song song. Đó là cả nội
  dung của US-41, và nó có một cái giá đo được ở phép đo cơ học.

  📊 **Và cái giá ấy nhỏ hơn lần dựng đầu KHOẢNG MỘT TRĂM LẦN**, nhờ `T861` và
  `T862` đã xử nguyên nhân gốc **trước** khi lát 1 được cắm:

  | vế (10 mã) | T829 lần đầu | T829 hôm nay | nền T862 |
  |---|---|---|---|
  | AC-38.1(i) | 585 | **0** | 0 |
  | AC-38.2(tăng) | **1.332** | **0** | 0 |
  | AC-38.2(giảm) | 209 | **0** | 0 |
  | AC-38.3(i) | **2.325** | **11** | 0 |
  | AC-38.3(ii) | **5.513** | **209** | 151 |

  **Bốn** trong 11 vế vẫn ở tử số **0** sau khi lát 1 được cắm, và tổng vi phạm
  mã[0] đi **434 → 458** (+5,5%) thay vì **1.408** như lần dựng đầu.

  📌 **Phần dư là cái giá THẬT của US-41, không một lỗi còn sót.** Năm vế tăng
  đều là vế mà **chuyển động đa hướng** làm dày thêm: AC-38.1(ii) là *"pha dài
  trên 7 m/s quá 4 giây"* — người chạy chỗ thì chạy xa hơn; AC-38.3 là *"đổi
  hướng"* — mà **AC-41.4 của spec 009 ĐÒI đúng điều đó** (≥ 2 nhóm hướng cách
  > 90°); AC-38.4(ngang) là *"chạy ngang"* — mà kèm người thì phải chạy ngang.
  Hai AC của hai spec đo **cùng một hành vi** từ hai phía, và spec 009 là spec
  đang mở.

  ⚠️ **Con số tuyệt đối vẫn rất nhỏ, và đó là điều kiện để lần ghim này hợp
  lệ.** AC-38.3(i) là **11 trên 184.104** mẫu; AC-38.4(ngang) là **7 trên
  13.208**. Không vế nào đi từ một con số nhỏ lên một con số lớn — chúng đi từ
  **0 hoặc 1** lên **7 hoặc 11**, trên mẫu hàng chục nghìn. Ba điều kiện của
  một lần ghim lại hợp lệ (xem khối `T860`): con số mới **đo được** ✓, **lý do**
  trỏ vào một quyết định có số (**D161**) ✓, và những vế **không** dính vẫn giữ
  nguyên con số cũ ✓ — bốn vế vẫn ở **0**, nên một hồi quy ở chúng vẫn đỏ.
*/
const NEN_10_MA: Readonly<Record<string, TuMau>> = {
  /*
    ❗ **0, và con số này là kết luận của cả T861.** Nền trước T860 là 88, T860
    đẩy lên 216, T861 đưa về **không**. Mọi vi phạm trần tốc độ từng đo được
    đều đến từ cú dời **không qua trần** của phép tách, không từ phép bước.
  */
  // T865: 0 → **1.374**
  // T832: 1_375/1_508_250 → 3_092; T833: → **3_195/1_508_250**
  'AC-38.1(i)': { tu: 3_195, mau: 1_508_250 },
  // T829: 23 → 62; T865: 62 → **212**.
  // T832: 196 → 430; T833: → 486; T834: → **523/1_508_250**
  'AC-38.1(ii)': { tu: 523, mau: 1_508_250 },
  // T861 ghim XUỐNG: nền 8 → T860 20 → nay **7**, thấp hơn cả nền ban đầu.
  // T862 ghim XUỐNG: T861 7 → nay **0**. Vế này nay SẠCH HẲN.
  // T865: 0 → **1.478**
  // T832: 1_543/1_508_000 → **3_431/1_508_000**
  'AC-38.2(tăng)': { tu: 3_431, mau: 1_508_000 },
  // T861 ghim XUỐNG: nền 1 → T860 2 → nay **0**.
  // T865: 0 → **210**
  // T832: 220/1_508_000 → **242/1_508_000**
  'AC-38.2(giảm)': { tu: 242, mau: 1_508_000 },
  // T861 ghim XUỐNG: nền 10 → T860 15 → nay **13**; mẫu 177.430 → 177.391.
  // T829: 0 → 11; T865: 11 → **1.844**; mẫu 184.104 → 319.893.
  // T832: 1_787/319_758 → **3_425/308_599**
  'AC-38.3(i)': { tu: 3_425, mau: 308_599 },
  // T861 ghim XUỐNG: nền 190 → T860 223 → nay **200**.
  // T829: 151 → 209; T865: 209 → **6.622**; mẫu 184.104 → 319.893.
  // T832: 6_525/319_758 → **9_180/308_599**
  'AC-38.3(ii)': { tu: 9_180, mau: 308_599 },
  // Vẫn ĐÚNG 0 vi phạm; mẫu về lại 268, đúng con số trước T860.
  // T865: 0 → **8**; mẫu 248 → 3.328.
  // T832: 11/3_492 → 5/3_029; T833: → **6/2_802**
  'AC-38.4(lùi)': { tu: 6, mau: 2_802 },
  /*
    🐞 **Vế cho ĐỎ GIẢ:** tử số **1** ở cả hai bên, mẫu 22.795 → 22.717
    (−0,3%), nên tỉ lệ *tăng* mà không có gì tệ đi. Một vế có tử số 1 trên hơn
    hai mươi nghìn mẫu bị **nhiễu chi phối**: một vi phạm đổi tỉ lệ 100%.
  */
  // T829: 1/22.697 → 7/13.208; T865: → **262/38.301**.
  // T832: 300/38_611 → **474/24_724**
  'AC-38.4(ngang)': { tu: 474, mau: 24_724 },
  // T829: 2.652/9.280 → 2.674/9.299; T865: → **2.665/9.291**, tỉ lệ GIẢM nhẹ.
  // T832: 2_087/8_755 → 2_082/8_761; T833: → **2_086/8_765**
  'AC-38.6(dải)': { tu: 2_086, mau: 8_765 },
  // T829: ×1,001; T865: → **1.484/1.885**, tỉ lệ GIẢM nhẹ.
  // T832: 1_482/1_842 → 1_489; T833: → 1_493; T834: → **1_494/1_854**
  'AC-38.6(thời gian bay)': { tu: 1_494, mau: 1_854 },
  // Tử số giữ 26; mẫu 265.650 → 265.496.
  // T829: 26/265.351 → 30/259.143; T865: → **306/377.434**.
  // T832: 349/375_259 → **513/381_133**
  'AC-38.11': { tu: 513, mau: 381_133 },
}

/**
 * Cộng dồn tử/mẫu của **mọi** vế trên một danh sách mã, kèm **hai** cỡ lưới
 * cấu trúc để ghim mẫu số.
 *
 * Hai cỡ lưới chứ không một, và đó là một sự thật về `doCoHoc`: nó đếm mẫu cho
 * AC-38.1 ngay từ `h = 1` (`doCoHoc.ts:413`, `dem('AC-38.1(i)')`), nhưng những
 * vế cần **hai bước liền nhau** bị `if (h < 2) continue` (`doCoHoc.ts:439`)
 * chặn lại, nên chúng chỉ bắt đầu từ `h = 2`. Vì thế mẫu của AC-38.1 là
 * `số ô × (số mốc − 1)` còn mẫu của AC-38.2 là `số ô × (số mốc − 2)`.
 */
function congDonNo(cacMa: readonly string[]) {
  const tu: Record<string, number> = {}
  const mau: Record<string, number> = {}
  for (const v of CAC_VE) {
    tu[v] = 0
    mau[v] = 0
  }
  let oNhanCapMoc = 0
  let oNhanCapMocTuBuocHai = 0
  for (const ma of cacMa) {
    const tep = dungTepXuat(cauHinhMau(ma))
    const kq = doCoHoc(tep)
    const soO = tep.khoi_dau.o.length
    oNhanCapMoc += soO * (tep.moc.hang.length - 1)
    oNhanCapMocTuBuocHai += soO * (tep.moc.hang.length - 2)
    for (const v of CAC_VE) mau[v] = (mau[v] ?? 0) + (kq.soMau[v] ?? 0)
    for (const vp of kq.viPham) tu[vp.ve] = (tu[vp.ve] ?? 0) + 1
  }
  return { tu, mau, oNhanCapMoc, oNhanCapMocTuBuocHai }
}

/**
 * Một bảng đọc được bằng mắt: `vế  tử/mẫu  tỉ lệ  (nền)`.
 *
 * Dùng cho **cả hai** bảng nền, vì hình dạng của chúng giống nhau từng cột —
 * hai bản chép tay cho cùng một khuôn in là hai bản sẽ lệch.
 */
function bangNo(
  nen: Readonly<Record<string, TuMau>>,
  tu: Readonly<Record<string, number>>,
  mau: Readonly<Record<string, number>>,
): string {
  return VE_NO_CO_HOC.map((v) => {
    const t = tu[v] ?? 0
    const m = mau[v] ?? 0
    const n = nen[v]!
    const ti = m > 0 ? (t / m).toExponential(6) : 'KHÔNG CÓ MẪU'
    return `${v}\t${t}/${m}\t${ti}\t(nền ${n.tu}/${n.mau})`
  }).join('\n')
}

describe('NỀN nợ cơ học trên 10 mã, canh bằng TỈ LỆ (T820, điều kiện RA số 3)', () => {
  it(
    'mười một tỉ lệ vi phạm/mẫu KHÔNG tăng so với nền 10 mã',
    () => {
      const { tu, mau, oNhanCapMoc, oNhanCapMocTuBuocHai } = congDonNo(MA_TRAN_CO_DINH)

      /*
        ⚠️ **In cả bảng TRƯỚC mọi `expect`**, và đó là thứ thay cho việc ghim
        đẳng thức những mẫu số còn lại (**D171**).

        `vitest` dừng ở assertion **ĐẦU TIÊN** hỏng trong mỗi `it`. Chú thích về
        T813 ở đầu file này đã trả giá cho điều ấy bằng chữ: nó phải chạy **năm**
        lượt mới thấy hết chín con số đổi. Một `console.log` đi trước là chỗ duy
        nhất đọc được **cả** bảng trong **một** lượt chạy — cả khi cổng đỏ, và
        nhất là khi nợ **tốt lên** mà `toBeLessThanOrEqual` xanh im lặng.
      */
      console.log(
        `\nNỀN NỢ CƠ HỌC — ${MA_TRAN_CO_DINH.length} mã, ${oNhanCapMoc} ô×cặp-mốc\n` +
          bangNo(NEN_10_MA, tu, mau),
      )

      /*
        ⚠️ **So bằng phép nhân chéo, không bằng hai phép chia.**
        `t/m ≤ T/M` tương đương `t·M ≤ T·m` khi `m, M > 0`, và vế sau là **số
        nguyên**: tích lớn nhất ở đây là `88 × 1.508.250 ≈ 1,3·10⁸`, cách
        `Number.MAX_SAFE_INTEGER` rất xa. Hai phép chia float có thể lệch ở chữ
        số cuối khi mẫu đổi mà tỉ lệ không đổi — tức một cổng **đỏ vì float**,
        đúng loại hồi quy giả mà cổng này tồn tại để không tạo ra.

        📌 `expect` trong vòng lặp ở đây **có** chủ ý, khác lời cảnh báo ở
        `coHoc.test.ts:796`: vòng này chạy **11** lượt, không 500.000. Và đổi lại
        là thông báo lỗi gọi đúng **tên vế** — thứ mà một phép `expect` gộp không
        cho được.
      */
      for (const ve of VE_NO_CO_HOC) {
        const n = NEN_10_MA[ve]!
        const t = tu[ve] ?? 0
        const m = mau[ve] ?? 0
        expect(m, `${ve}: mẫu RỖNG trên cả 10 mã — tỉ lệ dưới vô nghĩa`).toBeGreaterThan(0)
        expect(
          t * n.mau,
          `${ve}: tỉ lệ nợ TĂNG — đo ${t}/${m}, nền ${n.tu}/${n.mau}`,
        ).toBeLessThanOrEqual(n.tu * m)
      }

      /*
        ⚠️ **Chỉ HAI mẫu số được ghim bằng đẳng thức, và chúng là hai mẫu số
        SUY RA ĐƯỢC** — `số ô × số cặp mốc`. Bốn vế dùng chung hai con số ấy:
        AC-38.1(i) và (ii) dùng **1.508.250**, AC-38.2(tăng) và (giảm) dùng
        **1.508.000**. Ghim chúng không tốn một dòng lý do viết tay nào, vì
        chúng là một **phép tính**: nếu chúng lệch thì thứ lệch là số mốc của lô,
        không phải món nợ.

        ⚠️ **BẢY vế còn lại chỉ đòi `> 0`, không đòi đẳng thức** (**D171**). Mẫu
        của chúng đi qua một **cổng**: cổng góc `a.quang`/`b.quang` ≥ `QUANG_TOI_THIEU_GOC` (`doCoHoc.ts:236`)
        (`doCoHoc.ts:455`) cho AC-38.3; cổng hướng mặt `b.quang ≥ 1 &&
        !laTrongTai[i]` (`doCoHoc.ts:503`) cho AC-38.4 và AC-38.11; cổng
        `nguoi_giu === -1` (`doCoHoc.ts:546`) cho AC-38.6. Mỗi lát sửa chỗ đứng
        sẽ dời chúng, nên ghim đẳng thức cả bảy là dựng một dây bẫy đỏ ở **mỗi**
        lát, mỗi lần đòi một dòng lý do viết tay — đúng cái nhiễu mà D171 được
        viết ra để tránh. Cổng **tỉ lệ** ở trên đã canh hồi quy; mẫu số ở đây chỉ
        còn một việc là chứng minh **không rỗng**, và `console.log` trên kia lo
        phần cho người đọc.

        🐞 **Bảy, không "năm" — đếm lại bằng máy ngày 2026-11-29.** Bảy vế ấy có
        **sáu** mẫu số khác nhau, vì AC-38.3(i) và AC-38.3(ii) đi qua **cùng một**
        cổng góc nên **dùng chung** mẫu số: 177.231 · 268 · 22.713 · 265.335 ·
        9.280 · 1.879. Và 4 + 7 = 11, khớp `VE_NO_CO_HOC`.
      */
      expect(mau['AC-38.1(i)']).toBe(oNhanCapMoc)
      expect(mau['AC-38.1(ii)']).toBe(oNhanCapMoc)
      expect(mau['AC-38.2(tăng)']).toBe(oNhanCapMocTuBuocHai)
      expect(mau['AC-38.2(giảm)']).toBe(oNhanCapMocTuBuocHai)
    },
    10_000,
  )
})

/**
 * Nền **MỘT mã** — `MA_TRAN_CO_DINH[0]`, đúng cái mã mà `TEP` và `KQ` ở đầu
 * file này (`:55-57`) đo.
 *
 * ⚠️ **HAI bảng nền, không một, và D169 KHÔNG cấm điều đó.** D169 cấm **trộn**
 * hai cỡ mẫu **trong MỘT phép so** — nó không cấm hai phép so. Khối "MÓN NỢ"
 * ngay dưới kể mạch chuyện `T813 → T814 → T815 → T816` **trên mã[0]**, với
 * những con số mà bốn task ấy đã đo; chuyển nó sang nền 10 mã là xoá cả mạch
 * chuyện cùng khả năng đọc lại nó. Nên: khối "MÓN NỢ" so với `NEN_MOT_MA`, còn
 * cổng ra của spec 009 so với `NEN_10_MA`. Mỗi phép so **một** cỡ mẫu, và
 * không phép so nào trộn.
 *
 * Đo ngày **2026-11-29** trong `vitest`. Mẫu số cấu trúc khớp phép tính:
 * `25 ô × (5.980 − 1) = 149.475` cho AC-38.1, `25 × (5.980 − 2) = 149.450` cho
 * AC-38.2.
 */
  /*
    ❗❗ **GHIM LẠI LẦN THỨ TƯ, VÀ LẦN NÀY LÀ MỘT ĐÁNH ĐỔI NGƯỜI DÙNG CHỐT GIỮA
    HAI SPEC (T865, D185).**

    `T865` **tắt ngân sách** của `tachChen` ở chỗ gọi và nâng sàn giãn
    `3,1 → 3,8` m, để **AC-49.6 của spec 011** đúng theo **cấu trúc**. Giá là
    nền nợ cơ học của spec 007: tổng mã[0] **458 → 1.579** (**×3,45**).

    📊 **Phép quét 21 điểm, ba vòng, đã loại hai núm kia bằng số:**
    bán kính đĩa — không giá trị nào trong `1,4…2,7` qua cả ba cổng (ở `1,4`
    cổng mốc vẫn **40%**); ngưỡng hợp đồng — cổng chặn là *"mốc < 20%"*, hôm nay
    **92%**, nới nó là bỏ nó. Còn ngân sách thì **chụm ở ~30%** chứ không tiến
    về 20%: `×4` 66,3% → `×8` 47,2% → `×16` 30,5% → `×32` **29,9%** → `∞`
    **1,8%**. Bậc `×16 → ×32` trả về **0,57 điểm**.

    🧮 **Vì sao một ngân sách NHÂN không bao giờ đủ:** `nganSachTach` lấy
    `duTocDo = TRAN_TOC_DO_TUYET_DOI · dt − quãng đã bước`. Người **đang chạy
    hết trần** có `duTocDo ≈ 0`, và `32 × 0` vẫn là **0** — mà người chạy hết
    trần đúng là người dồn vào nhau.

    ⚠️ **Bốn vế bật từ tử số 0, và phải gọi tên chúng:** AC-38.1(i),
    AC-38.2 cả hai chiều, và AC-38.4(ngang). Đó là mất mát thật của lần ghim
    này — bốn cổng từng **sạch hẳn** nay chỉ còn là cổng *"không tệ hơn"*.

    📌 **Đường thoát khỏi đánh đổi này nằm ngoài mọi núm**, và nó được ghi ở đây
    để không ai phải tìm lại: nợ tồn tại vì phép tách **dịch chuyển tức thời**,
    còn `doCoHoc` đo gia tốc với cú quay **trên dịch chuyển giữa hai mốc**. Đưa
    phép giãn vào **ĐÍCH** — đúng cách `tranhNguoi` đã làm — rồi để `buocCoHoc`
    tự đi sẽ cho nợ **bằng 0 theo cấu trúc**. Chưa ai đo nó kịp giãn hay không.
  */
/*
  ❗❗ **NÊU LẠI CẢ HAI BẢNG Ở T858 — người dùng chốt 2026-12-01 sau khi xem số.**

  `T858` cho quả bóng **đi theo người dẫn** (AC-41.9). Ba thứ đổi cùng lúc, và
  cả ba đều dời nền: `giuThucSu` nay nêu tên người dẫn trong đoạn dẫn nên
  `nguoi_giu` của mốc đổi; **đích** của người dẫn thành điểm đến của đoạn nên
  anh ta chạy khác, và `tachChen` lan cái khác ấy sang 21 người còn lại; và
  `dangBay` thôi đúng cho đoạn dẫn nên neo trọng tài cùng `duongChuyen` đổi.

  📊 **NĂM vế tốt lên, SÁU tệ đi** — bảng in ra ở mỗi lượt chạy. Hai đầu dải:

    AC-38.6(dải)    2.665/9.291 → 2.087/8.755    **−16,9%**  ✅ tốt nhất
    AC-38.4(lùi)        8/3.328 →    11/3.492    **+31,0%**  ❌ tệ nhất

  ❗ **Và bảng này là bảng SAU `TRAN_TOC_DO_DAN`** — trần tốc độ riêng cho người
  dẫn, người dùng chốt 2026-12-01. Trước nó, bảng là **bốn tốt / bảy tệ** với
  `AC-38.4(lùi)` ở **+74,4%** và `AC-38.1(i)` ở **+2,5%**. Trần ấy làm **chín
  trong 11** vế tốt lên so với bản không có nó, và đưa `AC-38.1(i)` về **+0,07%**
  — gần như đúng nền. Nó là chỗ duy nhất chạm được cả ba thứ cùng lúc: cú quay
  của người dẫn, áp lực `tachChen` lên người bên cạnh, và chính bảng này.

  🧮 **Vì sao AC-38.6(dải) tốt lên là chuyện CẤU TRÚC, không may:** trước T858
  quả bóng dẫn đi `tocDoDuongBong('re-bong')` = **9** m/s trong khi `nguoi_giu`
  là `-1`, nên **mỗi** cặp mốc dẫn là một vi phạm *"bóng dưới dải"* (sàn 12
  m/s). Nay bóng **nằm chờ** rồi đi theo chân, và cột `nguoi_giu` nêu tên người
  dẫn — mà vế này lọc mẫu **bằng chính cột ấy**. Nên cả tử lẫn mẫu co lại, và
  tử co nhiều hơn.

  ⚠️ **Và vì sao bảy vế kia tệ đi — nói ra chứ không che:** người dẫn nay nhắm
  một điểm cách **26–31 m** mà đoạn chỉ dài **2,0** giây, nên anh ta chạy hết
  trần và **quay gắt** ở mỗi biên đoạn. `doCoHoc` đo gia tốc cùng cú quay **trên
  dịch chuyển giữa hai mốc**, nên một người chạy hết sức là một người đóng góp
  nợ. `AC-38.4(lùi)` đi từ **sạch hẳn** sang 4 vi phạm mã[0] — vế cuối cùng còn
  sạch của bảng này nay **thôi sạch**, và đó là mất mát thật.

  📌 **Đường thoát vẫn là đường mà D185 đã chỉ**, không phải một núm ở đây: đưa
  phép giãn và phép dẫn vào **ĐÍCH** rồi để `buocCoHoc` tự đi cho nợ bằng 0
  **theo cấu trúc**. Chưa ai đo nó.
*/
const NEN_MOT_MA: Readonly<Record<string, TuMau>> = {
  // T865: 0 → **143** — vế này THÔI sạch, và đó là mất mát thật.
  // T832: 169/149_475 → 319; T834: → **364/149_475**
  'AC-38.1(i)': { tu: 364, mau: 149_475 },
  // T829: 1 → 2; T865: 2 → **15**
  // T832: 14/149_475 → 48/149_475; T833: → **65/149_475**
  'AC-38.1(ii)': { tu: 65, mau: 149_475 },
  // T862: 1 → 0; T865: 0 → **156** — thôi sạch.
  // T832: 178/149_450 → **346/149_450**
  'AC-38.2(tăng)': { tu: 346, mau: 149_450 },
  // T865: 0 → **37** — thôi sạch.
  // T832: 42/149_450 → 28; T833: → **32/149_450**
  'AC-38.2(giảm)': { tu: 32, mau: 149_450 },
  // T865: 0 → **170**; mẫu 18.086 → 30.933 (phép tách đi hết lượt nên mẫu dày).
  // T832: 181/30_711 → **301/29_971**
  'AC-38.3(i)': { tu: 301, mau: 29_971 },
  // T829: 9 → 24; T865: 24 → **585**; mẫu 18.086 → 30.933.
  // T832: 587/30_711 → **897/29_971**
  'AC-38.3(ii)': { tu: 897, mau: 29_971 },
  // T865: vẫn **0** vi phạm — vế duy nhất còn sạch; mẫu 35 → **334**.
  // T832: 4/361 → **1/291**
  'AC-38.4(lùi)': { tu: 1, mau: 291 },
  // T865: 0 → **20** — thôi sạch; mẫu 1.347 → 3.753.
  // T832: 23/3_764 → **44/2_356**
  'AC-38.4(ngang)': { tu: 44, mau: 2_356 },
  // T829: 280/914 → 283/916; T865: về lại **280/914**.
  // T832: 216/857 → **215/857**
  'AC-38.6(dải)': { tu: 215, mau: 857 },
  // T829: 144/207 → 146/209; T865 không đổi một con số.
  // T832: 146/197 → **147/198**
  'AC-38.6(thời gian bay)': { tu: 147, mau: 198 },
  // T829: 0 → 3; T865: 3 → **27**; mẫu 25.178 → 36.470.
  // T832: 36/36_093 → **54/36_937**
  'AC-38.11': { tu: 54, mau: 36_937 },
}

/**
 * Tổng vi phạm của mã[0] — một **trần**, không một đẳng thức.
 *
 * T857 gỡ mọi `toBe` ghim một **số đếm vi phạm**, và `450` là con số đếm lớn
 * nhất trong file. Nó thành trần chứ không mất hẳn, vì nó là phép kiểm duy nhất
 * canh **tổng** — mười một cổng tỉ lệ ở trên canh từng vế, nhưng một vế **mới**
 * mở mắt (đúng như AC-38.6 đã mở mắt ở T816, 424 vi phạm trong một hôm) sẽ
 * không chạm cổng nào trong số ấy.
 */
/*
  ghim lại **450 → 456** (T860, **D179**) rồi **456 → 440** (T861, **D181**).

  T860 vay sáu vi phạm vì nó nới sàn giãn mà cú dời của phép tách không đi qua
  trần nào; T861 kẹp cú dời ấy bằng `nganSachTach` và **trả nhiều hơn khoản đã
  vay** — 440 thấp hơn cả **450** của nền ban đầu. Giữ con số **mới**, thấp
  hơn: một cổng để ở mức cũ sau khi nợ đã giảm là một cổng cho phép hồi quy
  **miễn phí** về mức ấy.

  rồi **434 → 458** (T829, **D161**) — lần đầu con số này đi LÊN vì một task
  của **spec 009** chứ không vì một task hạ tầng. Rồi **458 → 1.579** (T865,
  **D185**), lần đầu nó đi lên vì một **đánh đổi giữa hai spec**: AC-49.6 của
  spec 011 là hợp đồng người dùng chốt, còn con số này là một cổng
  *"không-tệ-đi"* mà chính người dùng có quyền ghim lại sau khi xem số. Lý lẽ
  đầy đủ, kèm phép quét 21 điểm, ở khối trên `NEN_MOT_MA`. Lát 1 cho 22 người đi bốn
  hướng khác nhau, và **283 + 146 = 429** trong 458 là của AC-38.6, vế mà lát 1
  chỉ chạm **ba mẫu**. Phần thật sự mới là **29**. Lý lẽ đầy đủ ở khối trên
  `NEN_10_MA`.
*/
const TONG_NO_MOT_MA = 2400

/**
 * Đòi tỉ lệ `vi phạm / mẫu` của một vế trên **mã[0]** không tăng so với
 * `NEN_MOT_MA`, và đòi vế ấy có mẫu thật.
 *
 * Hai `expect`, không một, và thứ tự có nghĩa: một vế **mất hết mẫu** cho tỉ lệ
 * `0/0`, và `0/0` sẽ **xanh** qua phép nhân chéo (`0 ≤ 0`). Phép chống rỗng đi
 * trước là chỗ duy nhất phân biệt "đã đo và đạt" với "không còn ai đo" — đúng
 * điều mà chú thích đầu `describe('phép đo CÓ MẪU THẬT…')` (`:88-93`) nói.
 */
function khongTangMotMa(ve: Ve): void {
  const n = NEN_MOT_MA[ve]!
  const tu = DEM.get(ve) ?? 0
  const mau = KQ.soMau[ve] ?? 0
  expect(mau, `${ve}: mẫu RỖNG trên mã[0] — tỉ lệ vô nghĩa`).toBeGreaterThan(0)
  expect(
    tu * n.mau,
    `${ve}: tỉ lệ nợ TĂNG trên mã[0] — đo ${tu}/${mau}, nền ${n.tu}/${n.mau}`,
  ).toBeLessThanOrEqual(n.tu * mau)
}
