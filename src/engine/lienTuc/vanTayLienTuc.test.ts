import { describe, expect, it } from 'vitest'
import { cauHinhMau, MA_TRAN_CO_DINH } from '../__fixtures__/doiMau'
import type { SuKien } from '../suKien'
import { dongSuKien } from '../tran'
import {
  chayHetTranLienTuc,
  PHIEN_BAN_ENGINE_LIEN_TUC,
  taoTranLienTuc,
} from './tranLienTuc'

/*
  BẢNG VÂN TAY CỦA CHẾ ĐỘ LIÊN TỤC (T819).

  Đây là CỔNG QUYẾT ĐỊNH của spec 009, không phải một phép kiểm tính năng.
  `spec.md` mục 1 chốt 🔒 *"VỊ TRÍ KHÔNG QUYẾT ĐỊNH KẾT CỤC"*: spec này đổi
  **hình dạng** của trận, không đổi **ai thắng** — cùng một mã trận phải cho
  đúng từng dòng sự kiện và đúng tỉ số như trước spec này.

  ⚠️ **Lời hứa ấy, trước file này, KHÔNG KIỂM ĐƯỢC.** Bảng `MOC_V6` ở
  `tuongThichEngine.test.ts` ghim 393 dòng của **chế độ cổ điển** — nó đi qua
  `taoTran`/`chayHetTran`, tức dòng rút 1 và không một mốc nào. Spec 009 sửa
  `tranLienTuc.ts` và các file dưới nó, nên `MOC_V6` xanh y nguyên trong lúc
  chế độ liên tục trôi đi hoàn toàn. Đây là lưới duy nhất bắt được việc đó, và
  vì nó bắt một **rò rỉ** nên nó phải chạy ở **mọi** phase, không chỉ phase
  cuối (điều kiện RA số 2 của `tasks.md`, **R69**).

  Khuôn bám theo `tuongThichEngine.test.ts` từng chi tiết — `rutGon`, hằng
  `Readonly<Record<string, string>>`, so **từng dòng** rồi báo cáo dòng nào
  lệch, không `toEqual` cả mảng. Lý do: `toEqual` trên hai mảng 80 phần tử in
  ra một khối diff không ai đọc được; vòng `for` in ra năm dòng đầu lệch kèm số
  thứ tự dòng, nên người sửa biết **mốc nào** trôi.

  Khác `MOC_V6` ở ĐÚNG MỘT CHỖ, và nó là chỗ task đòi: dòng **đầu** của mỗi vân
  tay là `ti-so|nhà-khách`, lấy từ `tt.tran.tiSo`. Hôm nay nó trùng trường
  `tiSoSauDo` của dòng `ket-thuc` cuối — đo trên cả 10 mã, trùng 10/10 — nhưng
  nó KHÔNG phải một bản sao thừa:
    - `dongSuKien` là một phép **chọn** (`chonSuKien`, `suKien.ts:163`), và
      trần 100 dòng của nó chỉ không cắt `ket-thuc` vì loại ấy nằm trong
      `LOAI_BAT_BUOC` (`suKien.ts:141`). Một ngày danh sách ấy đổi là tỉ số
      biến khỏi vân tay mà bảng vẫn xanh.
    - `tiSoSauDo` do phía dựng ứng viên sự kiện ghi, còn `tt.tiSo` do
      `congPhaVaoTran` trả (`tran.ts:1614`, `KetQuaCongPha`). Hai đường sổ sách
      khác nhau; ghim cả hai là bắt được lúc chúng rời nhau.
  Một dòng mỗi mã, trong **cùng một bảng** và đi qua **cùng một phép so** — nên
  đây không phải "bảng mốc thứ hai" mà `doiMau.ts:228` đã cảnh báo.

  === BẢNG NÀY ĐƯỢC SINH, KHÔNG VIẾT TAY ===
  Sinh bằng một script trong **scratchpad** (ngoài repo), chạy
  `chayHetTranLienTuc` trên 10 mã `MA_TRAN_CO_DINH` rồi in ra đúng khối dưới
  đây. Script KHÔNG được đặt trong `src/` dưới dạng `*.test.ts`: repo đã một
  lần bỏ sót `__tmpDo.test.ts` và nó chạy theo mọi lượt `npx vitest run`.

  === CA NGƯỢC, ĐÃ THỬ BẰNG TAY NGÀY 2026-11-29 ===
  Sửa `939` thành `938` ở dòng `3|-|pham-loi|khach|B-3+A-11|939|0-0` của
  `K7M2R9XQ4B` — một ký tự. Kết quả: phép kiểm **ĐỎ**, báo
  `tổng 772 dòng khớp, 1 dòng lệch`, và in ra
  `dòng 2: vân tay ...|938|0-0 / nay ...|939|0-0`. Tức bảng này không
  xanh-vì-rỗng, và khi đỏ nó chỉ thẳng vào dòng phải xem.
  Phép thử ấy nay cũng được MÁY chạy, ở `it` thứ ba của khối — một lần thử bằng
  tay rồi ghi vào chú thích là một bằng chứng hết hạn ngay sau lần sửa sau.

  === ĐO ĐƯỢC, KHÔNG ĐOÁN ===
  `it` đầu chạy **10** trận liên tục, `it` ca ngược chạy thêm **1**. Nền một
  trận liên tục, đo riêng ngày 2026-11-29 bằng `vite-node` trên **máy rảnh**,
  một lượt làm nóng không tính: **173,38 ms** trung bình 10 mã (139,69–283,03).
  Nên `it` đầu là ~**1,7 giây** và cả file ~**1,9 giây** thời gian `tests`, trên
  nền bộ kiểm **93,66 giây**. Con số đo được của chính `it` này ghi ở dưới.

  ⚠️ **`timeout` ở đây là một LỜI KHAI VỀ GIÁ, KHÔNG phải cái phanh — và một
  bản nháp của file này đã ghi sai đúng chỗ ấy.** Bản nháp viết rằng thiếu
  `timeout` thì phép kiểm *"đỏ vì hết giờ"*. Không đúng: một `it` **ĐỒNG BỘ**
  không bao giờ tự đỏ vì timeout, bởi đồng hồ của vitest nằm trên **chính luồng
  đang bị chặn**. Repo đã ghi điều ấy từ T715, nguyên văn ở
  `coHoc.test.ts:798-805`, kèm số đo: một `it` **6.043 ms** vẫn **XANH**
  *"trong khi điều kiện ra đã vỡ"*. `it` ở đây đồng bộ 100% —
  `chayHetTranLienTuc` không có một `await` nào.
  Nên thứ canh giá là **con số ms ghi trong chú thích này** cộng
  `npx vitest run --reporter=verbose`, không phải `TRAN_THOI_GIAN_10_MA`.
  Xem **D160** (`plan.md`), đã sửa cùng ngày.

  📌 Lề ấy còn mỏng đi: `T821` mở dòng rút thật, `T838`–`T845` thêm chuyển động
  cho 22 người ở mỗi mốc. Mỗi lát cắt sau phải **đo lại** và ghi con số mới vào
  đây — nới trần mà không ghi lại số đo là đánh mất cái thước.
*/

/** Dòng tường thuật rút gọn, đủ để so từng dòng một — y khuôn `MOC_V6`. */
function rutGon(sk: SuKien): string {
  return [
    sk.phut,
    sk.buGio ? 'b' : '-',
    sk.loai,
    sk.doi,
    sk.cacCauThu.join('+'),
    sk.mauCau,
    `${sk.tiSoSauDo.nha}-${sk.tiSoSauDo.khach}`,
  ].join('|')
}

/**
 * Vân tay đã chốt của chế độ liên tục — một mã một phần tử, dòng đầu là tỉ số.
 *
 * ⛔ **ĐỪNG SỬA BẢNG NÀY BẰNG TAY ĐỂ LÀM PHÉP KIỂM XANH LẠI.** Nó đỏ nghĩa là
 * chế độ liên tục đã đổi đầu ra, và `spec.md` mục 1 nói đó là một task phải
 * lùi. Sinh lại bảng chỉ khi người dùng đã **chốt** rằng đầu ra được đổi, và
 * khi ấy `PHIEN_BAN_ENGINE_LIEN_TUC` phải tăng trong cùng một lượt sửa.
 */
const VAN_TAY_LIEN_TUC: Readonly<Record<string, string>> = {
  K7M2R9XQ4B: `
    ti-so|2-3
    0|-|bat-dau|nha||685|0-0
    3|-|pham-loi|khach|B-3+A-11|939|0-0
    4|-|pham-loi|khach|B-3+A-2|161|0-0
    5|-|pham-loi|khach|B-3+A-6|818|0-0
    6|-|cuop-bong-cao|nha|A-4+B-6|603|0-0
    7|-|pham-loi|nha|A-5+B-6|49|0-0
    9|-|pham-loi|khach|B-6+A-9|961|0-0
    10|-|cuop-bong-cao|khach|B-8+A-8|730|0-0
    11|-|cuop-bong-cao|khach|B-9+A-3|344|0-0
    12|-|tat-canh|nha|A-10+B-8|210|0-0
    15|-|cuop-bong-cao|nha|A-2+B-1|888|0-0
    16|-|pham-loi|nha|A-4+B-8|391|0-0
    17|-|co-hoi|khach|B-11|784|0-0
    18|-|cuop-bong-cao|nha|A-11+B-2|217|0-0
    19|-|ban-thang|khach|B-11+B-8|18|0-1
    21|-|pham-loi|khach|B-8+A-9|470|0-1
    22|-|co-hoi|nha|A-9|110|0-1
    23|-|cuu-thua|nha|A-7+B-1|527|0-1
    26|-|tat-canh|nha|A-1+B-3|126|0-1
    27|-|cuu-thua|khach|B-11+A-1|794|0-1
    28|-|cuop-bong-cao|khach|B-9+A-3|231|0-1
    29|-|tat-canh|khach|B-8+A-4|168|0-1
    30|-|pham-loi|khach|B-7+A-7|50|0-1
    31|-|co-hoi|nha|A-6|88|0-1
    33|-|pham-loi|nha|A-3+B-10|519|0-1
    35|-|pham-loi|nha|A-9+B-3|531|0-1
    38|-|cuu-thua|khach|B-8+A-1|532|0-1
    39|-|cuop-bong-cao|nha|A-7+B-4|416|0-1
    40|-|cuop-bong-cao|khach|B-10+A-4|753|0-1
    41|-|co-hoi|nha|A-6|151|0-1
    42|-|cuop-bong-cao|khach|B-1+A-8|158|0-1
    43|-|ban-thang|nha|A-7+A-8|78|1-1
    43|-|cuop-bong-cao|khach|B-4+A-8|629|0-1
    44|-|co-hoi|khach|B-11|792|1-1
    46|b|pham-loi|nha|A-6+B-8|290|1-1
    47|b|het-hiep|nha||496|1-1
    47|-|cuop-bong-cao|khach|B-7+A-3|341|1-1
    48|-|co-hoi|nha|A-8|266|1-1
    49|-|cuu-thua|nha|A-11+B-1|659|1-1
    50|-|cuop-bong-cao|khach|B-1+A-6|696|1-1
    51|-|cuop-bong-cao|khach|B-11+A-8|462|1-1
    53|-|pham-loi|khach|B-7+A-8|820|1-1
    57|-|cuop-bong-cao|khach|B-9+A-4|604|1-1
    59|-|cuop-bong-cao|nha|A-4+B-9|631|1-1
    60|-|tat-canh|khach|B-5+A-3|661|1-1
    61|-|cuop-bong-cao|khach|B-3+A-3|371|1-1
    62|-|co-hoi|khach|B-9|159|1-1
    63|-|cuop-bong-cao|nha|A-4+B-3|842|1-1
    64|-|pham-loi|nha|A-7+B-6|523|1-1
    65|-|tat-canh|khach|B-3+A-3|427|1-1
    66|-|ban-thang|khach|B-7+B-10|524|1-2
    68|-|cuop-bong-cao|nha|A-4+B-4|61|1-2
    69|-|cuop-bong-cao|nha|A-11+B-4|63|1-2
    71|-|cuop-bong-cao|khach|B-3+A-8|890|1-2
    72|-|co-hoi|nha|A-9|686|1-2
    73|-|the-vang|nha|A-10|771|1-2
    73|-|cuop-bong-cao|khach|B-9+A-1|478|1-2
    77|-|cuu-thua|nha|A-8+B-1|637|1-2
    78|-|co-hoi|khach|B-11|616|1-2
    79|-|cuop-bong-cao|nha|A-3+B-4|407|1-2
    80|-|cuop-bong-cao|nha|A-3+B-7|703|1-2
    82|-|cuop-bong-cao|khach|B-7+A-5|639|1-2
    83|-|pham-loi|nha|A-3+B-4|834|1-2
    85|-|cuu-thua|nha|A-11+B-1|446|1-2
    86|-|co-hoi|khach|B-7|521|1-2
    87|-|cuop-bong-cao|nha|A-9+B-7|531|1-2
    89|-|ban-thang|nha|A-7+A-8|379|2-2
    89|-|co-hoi|nha|A-8|950|2-2
    90|-|ban-thang|khach|B-10+B-9|996|2-3
    92|b|ket-thuc|nha||371|2-3
`,
  P3V8N1TZ6C: `
    ti-so|1-2
    0|-|bat-dau|nha||158|0-0
    1|-|the-vang|khach|B-7|912|0-0
    1|-|pham-loi|nha|A-4+B-7|8|0-0
    2|-|cuop-bong-cao|nha|A-10+B-6|812|0-0
    3|-|cuop-bong-cao|nha|A-5+B-1|358|0-0
    4|-|cuop-bong-cao|nha|A-7+B-4|794|0-0
    5|-|cuop-bong-cao|nha|A-4+B-5|523|0-0
    6|-|cuop-bong-cao|nha|A-3+B-5|409|0-0
    7|-|pham-loi|khach|B-2+A-11|29|0-0
    9|-|cuop-bong-cao|khach|B-11+A-1|994|0-0
    10|-|cuop-bong-cao|nha|A-7+B-6|179|0-0
    11|-|pham-loi|khach|B-4+A-11|822|0-0
    13|-|cuop-bong-cao|khach|B-3+A-7|621|0-0
    14|-|cuop-bong-cao|nha|A-6+B-2|103|0-0
    15|-|pham-loi|nha|A-1+B-8|10|0-0
    17|-|cuop-bong-cao|khach|B-5+A-5|573|0-0
    18|-|cuop-bong-cao|khach|B-6+A-6|273|0-0
    19|-|pham-loi|nha|A-7+B-3|806|0-0
    20|-|the-do|khach|B-7|879|0-0
    20|-|cuop-bong-cao|nha|A-3+B-2|790|0-0
    21|-|ban-thang|khach|B-6+B-10|62|0-1
    24|-|tat-canh|khach|B-1+A-8|447|0-1
    25|-|co-hoi|nha|A-11|947|0-1
    26|-|ban-thang|khach|B-9+B-6|593|0-2
    26|-|pham-loi|nha|A-4+B-10|979|0-2
    27|-|the-vang|nha|A-7|811|0-2
    27|-|pham-loi|nha|A-7+B-3|723|0-2
    28|-|cuop-bong-cao|nha|A-7+B-8|798|0-2
    29|-|pham-loi|khach|B-5+A-10|925|0-2
    30|-|tat-canh|nha|A-7+B-9|164|0-2
    31|-|cuop-bong-cao|nha|A-6+B-5|652|0-2
    34|-|cuop-bong-cao|khach|B-3+A-3|26|0-2
    35|-|cuop-bong-cao|nha|A-4+B-4|630|0-2
    37|-|pham-loi|khach|B-5+A-6|271|0-2
    38|-|cuop-bong-cao|nha|A-3+B-3|214|0-2
    44|-|cuu-thua|nha|A-10+B-1|680|0-2
    45|-|cuop-bong-cao|khach|B-4+A-3|187|0-2
    46|b|cuop-bong-cao|nha|A-2+B-3|101|0-2
    49|b|cuop-bong-cao|nha|A-9+B-6|606|0-2
    50|b|pham-loi|khach|B-8+A-4|183|0-2
    50|b|het-hiep|nha||607|0-2
    47|-|cuop-bong-cao|khach|B-5+A-4|77|0-2
    48|-|pham-loi|khach|B-2+A-7|496|0-2
    49|-|co-hoi|khach|B-11|67|0-2
    50|-|pham-loi|khach|B-6+A-2|56|0-2
    52|-|cuop-bong-cao|khach|B-10+A-3|660|0-2
    53|-|the-vang|khach|B-11|168|0-2
    53|-|tat-canh|nha|A-1+B-11|44|0-2
    55|-|cuop-bong-cao|khach|B-8+A-3|5|0-2
    56|-|pham-loi|nha|A-6+B-6|62|0-2
    57|-|cuop-bong-cao|nha|A-8+B-3|174|0-2
    59|-|cuu-thua|nha|A-11+B-1|224|0-2
    60|-|cuop-bong-cao|khach|B-5+A-1|583|0-2
    61|-|pham-loi|nha|A-6+B-1|6|0-2
    62|-|pham-loi|nha|A-5+B-6|679|0-2
    63|-|pham-loi|khach|B-8+A-4|972|0-2
    65|-|cuop-bong-cao|khach|B-6+A-8|566|0-2
    66|-|pham-loi|khach|B-6+A-8|632|0-2
    67|-|co-hoi|nha|A-7|486|0-2
    68|-|cuop-bong-cao|khach|B-8+A-2|141|0-2
    71|-|the-vang|khach|B-4|1|0-2
    71|-|tat-canh|nha|A-2+B-4|55|0-2
    72|-|pham-loi|nha|A-2+B-2|398|0-2
    73|-|cuop-bong-cao|nha|A-10+B-2|983|0-2
    74|-|cuop-bong-cao|khach|B-8+A-5|927|0-2
    75|-|ban-thang|nha|A-8+A-11|374|1-2
    75|-|the-do|nha|A-7|132|1-2
    75|-|pham-loi|khach|B-1+A-7|946|1-2
    76|-|cuop-bong-cao|khach|B-3+A-2|981|1-2
    77|-|pham-loi|nha|A-5+B-1|74|1-2
    78|-|cuop-bong-cao|khach|B-5+A-3|58|1-2
    79|-|cuop-bong-cao|khach|B-1+A-3|438|1-2
    80|-|pham-loi|khach|B-4+A-6|68|1-2
    81|-|pham-loi|nha|A-3+B-8|235|1-2
    82|-|pham-loi|khach|B-3+A-6|253|1-2
    84|-|pham-loi|nha|A-3+B-1|575|1-2
    85|-|cuop-bong-cao|khach|B-8+A-1|714|1-2
    86|-|cuop-bong-cao|khach|B-2+A-6|519|1-2
    87|-|pham-loi|nha|A-1+B-2|537|1-2
    88|-|pham-loi|nha|A-4+B-10|921|1-2
    90|-|pham-loi|khach|B-6+A-5|199|1-2
    91|b|co-hoi|nha|A-9|481|1-2
    92|b|pham-loi|nha|A-4+B-6|827|1-2
    93|b|cuop-bong-cao|khach|B-4+A-3|706|1-2
    94|b|pham-loi|nha|A-1+B-2|746|1-2
    94|b|ket-thuc|nha||477|1-2
`,
  W5H4J2YD9F: `
    ti-so|3-0
    0|-|bat-dau|nha||805|0-0
    1|-|cuop-bong-cao|nha|A-5+B-7|926|0-0
    2|-|cuop-bong-cao|nha|A-6+B-3|279|0-0
    5|-|cuop-bong-cao|khach|B-9+A-5|936|0-0
    8|-|cuu-thua|nha|A-10+B-1|870|0-0
    9|-|pham-loi|nha|A-4+B-5|335|0-0
    11|-|cuop-bong-cao|nha|A-9+B-3|467|0-0
    12|-|cuop-bong-cao|nha|A-3+B-5|247|0-0
    14|-|cuop-bong-cao|nha|A-10+B-1|21|0-0
    15|-|cuop-bong-cao|khach|B-1+A-5|728|0-0
    16|-|pham-loi|khach|B-3+A-7|445|0-0
    17|-|pham-loi|khach|B-2+A-4|556|0-0
    19|-|cuop-bong-cao|nha|A-7+B-1|790|0-0
    21|-|pham-loi|khach|B-4+A-5|163|0-0
    23|-|cuop-bong-cao|nha|A-1+B-3|902|0-0
    24|-|ban-thang|nha|A-9+A-11|837|1-0
    24|-|the-vang|nha|A-3|210|1-0
    24|-|tat-canh|khach|B-4+A-3|342|1-0
    25|-|pham-loi|khach|B-5+A-7|504|1-0
    26|-|pham-loi|nha|A-9+B-3|593|1-0
    27|-|ban-thang|nha|A-9+A-7|727|2-0
    27|-|cuop-bong-cao|nha|A-2+B-2|3|1-0
    28|-|cuu-thua|nha|A-7+B-1|615|2-0
    29|-|cuop-bong-cao|nha|A-1+B-9|718|2-0
    30|-|cuop-bong-cao|khach|B-8+A-1|338|2-0
    31|-|co-hoi|nha|A-9|669|2-0
    32|-|cuu-thua|nha|A-8+B-1|788|2-0
    34|-|cuop-bong-cao|nha|A-9+B-3|651|2-0
    37|-|pham-loi|nha|A-6+B-5|682|2-0
    38|-|cuop-bong-cao|khach|B-4+A-7|288|2-0
    39|-|cuop-bong-cao|nha|A-6+B-4|370|2-0
    41|-|cuu-thua|khach|B-11+A-1|81|2-0
    42|-|cuu-thua|nha|A-9+B-1|427|2-0
    47|b|cuop-bong-cao|nha|A-10+B-4|823|2-0
    47|b|het-hiep|nha||998|2-0
    47|-|tat-canh|nha|A-10+B-1|145|2-0
    50|-|cuop-bong-cao|nha|A-9+B-2|244|2-0
    51|-|cuop-bong-cao|nha|A-8+B-1|938|2-0
    52|-|cuop-bong-cao|nha|A-7+B-5|29|2-0
    53|-|pham-loi|nha|A-3+B-5|159|2-0
    55|-|cuop-bong-cao|nha|A-8+B-8|841|2-0
    56|-|cuu-thua|nha|A-11+B-1|605|2-0
    58|-|cuop-bong-cao|khach|B-9+A-6|413|2-0
    59|-|tat-canh|nha|A-5+B-9|233|2-0
    62|-|cuop-bong-cao|khach|B-10+A-4|913|2-0
    65|-|co-hoi|nha|A-11|151|2-0
    66|-|cuop-bong-cao|nha|A-3+B-2|263|2-0
    67|-|pham-loi|nha|A-6+B-2|885|2-0
    68|-|cuop-bong-cao|nha|A-8+B-6|487|2-0
    69|-|pham-loi|khach|B-1+A-6|108|2-0
    70|-|cuop-bong-cao|khach|B-3+A-1|9|2-0
    71|-|cuop-bong-cao|nha|A-7+B-4|368|2-0
    72|-|pham-loi|khach|B-1+A-3|309|2-0
    73|-|co-hoi|khach|B-7|540|2-0
    74|-|pham-loi|khach|B-4+A-7|52|2-0
    75|-|pham-loi|nha|A-6+B-5|433|2-0
    76|-|cuop-bong-cao|nha|A-1+B-7|191|2-0
    77|-|cuop-bong-cao|nha|A-1+B-4|154|2-0
    80|-|cuu-thua|khach|B-10+A-1|656|2-0
    81|-|pham-loi|nha|A-6+B-5|528|2-0
    82|-|pham-loi|khach|B-9+A-3|311|2-0
    83|-|ban-thang|nha|A-8+A-7|581|3-0
    84|-|pham-loi|nha|A-2+B-10|999|3-0
    85|-|cuop-bong-cao|khach|B-9+A-9|934|3-0
    87|-|pham-loi|nha|A-3+B-10|680|3-0
    90|-|cuop-bong-cao|khach|B-2+A-7|887|3-0
    91|b|pham-loi|nha|A-3+B-8|123|3-0
    92|b|cuop-bong-cao|nha|A-7+B-6|996|3-0
    93|b|pham-loi|khach|B-7+A-3|620|3-0
    94|b|cuop-bong-cao|khach|B-2+A-1|831|3-0
    95|b|pham-loi|nha|A-7+B-1|969|3-0
    95|b|ket-thuc|nha||3|3-0
`,
  R8K3M7QX2N: `
    ti-so|1-1
    0|-|bat-dau|nha||22|0-0
    1|-|the-vang|nha|A-3|830|0-0
    1|-|pham-loi|khach|B-2+A-3|28|0-0
    3|-|cuop-bong-cao|nha|A-4+B-9|283|0-0
    4|-|cuop-bong-cao|nha|A-7+B-8|352|0-0
    5|-|pham-loi|nha|A-8+B-8|736|0-0
    6|-|pham-loi|khach|B-7+A-6|227|0-0
    7|-|cuop-bong-cao|nha|A-6+B-9|644|0-0
    8|-|pham-loi|nha|A-5+B-7|893|0-0
    9|-|the-vang|nha|A-5|700|0-0
    9|-|pham-loi|khach|B-4+A-3|784|0-0
    11|-|the-vang|khach|B-8|735|0-0
    11|-|tat-canh|nha|A-2+B-8|6|0-0
    13|-|tat-canh|khach|B-1+A-10|60|0-0
    15|-|cuop-bong-cao|nha|A-4+B-9|23|0-0
    18|-|cuop-bong-cao|khach|B-6+A-5|562|0-0
    20|-|ban-thang|nha|A-8+A-7|106|1-0
    20|-|pham-loi|khach|B-3+A-2|353|1-0
    21|-|cuop-bong-cao|nha|A-9+B-4|854|1-0
    23|-|pham-loi|nha|A-5+B-2|246|1-0
    26|-|pham-loi|khach|B-1+A-2|845|1-0
    29|-|cuu-thua|nha|A-7+B-1|615|1-0
    32|-|pham-loi|khach|B-11+A-6|234|1-0
    33|-|cuop-bong-cao|khach|B-3+A-8|788|1-0
    35|-|cuop-bong-cao|khach|B-8+A-3|248|1-0
    36|-|cuop-bong-cao|khach|B-4+A-2|746|1-0
    37|-|co-hoi|nha|A-9|567|1-0
    38|-|cuop-bong-cao|nha|A-3+B-2|746|1-0
    39|-|cuop-bong-cao|khach|B-4+A-4|66|1-0
    40|-|pham-loi|nha|A-8+B-1|671|1-0
    41|-|cuop-bong-cao|nha|A-7+B-6|109|1-0
    42|-|cuop-bong-cao|khach|B-4+A-4|269|1-0
    43|-|cuop-bong-cao|khach|B-11+A-4|218|1-0
    45|-|cuu-thua|khach|B-11+A-1|23|1-0
    46|b|cuop-bong-cao|nha|A-8+B-2|242|1-0
    46|b|het-hiep|nha||308|1-0
    46|-|the-do|nha|A-7|383|1-0
    46|-|tat-canh|khach|B-3+A-10|773|1-0
    47|-|pham-loi|nha|A-4+B-3|857|1-0
    48|-|tat-canh|nha|A-4+B-11|21|1-0
    49|-|pham-loi|nha|A-11+B-3|974|1-0
    50|-|pham-loi|nha|A-2+B-1|928|1-0
    51|-|pham-loi|nha|A-6+B-4|818|1-0
    52|-|pham-loi|khach|B-8+A-9|125|1-0
    53|-|the-vang|khach|B-1|528|1-0
    53|-|cuop-bong-cao|khach|B-10+A-3|776|1-0
    54|-|cuop-bong-cao|khach|B-4+A-2|218|1-0
    55|-|pham-loi|nha|A-1+B-2|307|1-0
    56|-|cuop-bong-cao|nha|A-4+B-4|207|1-0
    57|-|cuop-bong-cao|nha|A-6+B-8|731|1-0
    58|-|pham-loi|khach|B-5+A-6|330|1-0
    60|-|the-vang|nha|A-9|155|1-0
    60|-|pham-loi|khach|B-2+A-9|356|1-0
    61|-|cuop-bong-cao|khach|B-4+A-3|865|1-0
    64|-|cuop-bong-cao|khach|B-7+A-8|549|1-0
    65|-|cuu-thua|khach|B-8+A-1|700|1-0
    70|-|cuop-bong-cao|khach|B-4+A-6|291|1-0
    71|-|cuop-bong-cao|nha|A-8+B-8|431|1-0
    72|-|cuu-thua|nha|A-11+B-1|858|1-0
    73|-|co-hoi|khach|B-6|25|1-0
    74|-|tat-canh|nha|A-10+B-7|467|1-0
    75|-|cuop-bong-cao|nha|A-8+B-6|819|1-0
    77|-|ban-thang|khach|B-8+B-7|531|1-1
    77|-|cuu-thua|khach|B-9+A-1|849|1-0
    78|-|cuop-bong-cao|nha|A-9+B-7|471|1-1
    79|-|cuu-thua|nha|A-9+B-1|351|1-1
    82|-|pham-loi|nha|A-4+B-11|213|1-1
    83|-|cuop-bong-cao|khach|B-10+A-3|619|1-1
    84|-|cuu-thua|nha|A-11+B-1|413|1-1
    85|-|co-hoi|nha|A-8|798|1-1
    86|-|tat-canh|nha|A-11+B-9|703|1-1
    88|-|cuop-bong-cao|khach|B-3+A-9|227|1-1
    89|-|cuop-bong-cao|nha|A-11+B-3|646|1-1
    90|-|co-hoi|nha|A-10|651|1-1
    91|b|cuop-bong-cao|nha|A-6+B-5|276|1-1
    93|b|cuop-bong-cao|nha|A-2+B-4|689|1-1
    94|b|cuop-bong-cao|khach|B-1+A-9|624|1-1
    94|b|ket-thuc|nha||793|1-1
`,
  T6B9V4CZ1P: `
    ti-so|1-2
    0|-|bat-dau|nha||346|0-0
    1|-|pham-loi|khach|B-1+A-6|892|0-0
    2|-|cuop-bong-cao|khach|B-5+A-3|100|0-0
    3|-|pham-loi|nha|A-2+B-3|80|0-0
    4|-|co-hoi|khach|B-10|568|0-0
    5|-|co-hoi|nha|A-8|525|0-0
    7|-|the-vang|khach|B-7|955|0-0
    7|-|pham-loi|nha|A-3+B-7|229|0-0
    9|-|co-hoi|khach|B-8|731|0-0
    13|-|cuop-bong-cao|nha|A-8+B-1|373|0-0
    14|-|cuop-bong-cao|nha|A-5+B-9|265|0-0
    15|-|cuop-bong-cao|nha|A-3+B-6|483|0-0
    16|-|cuu-thua|nha|A-10+B-1|112|0-0
    17|-|cuop-bong-cao|nha|A-9+B-3|681|0-0
    19|-|pham-loi|khach|B-2+A-11|19|0-0
    21|-|cuop-bong-cao|khach|B-7+A-2|273|0-0
    22|-|cuop-bong-cao|khach|B-1+A-5|162|0-0
    23|-|cuop-bong-cao|nha|A-8+B-7|383|0-0
    24|-|ban-thang|khach|B-9+B-7|481|0-1
    24|-|cuu-thua|nha|A-9+B-1|529|0-0
    25|-|cuop-bong-cao|khach|B-10+A-4|716|0-1
    27|-|cuu-thua|khach|B-6+A-1|62|0-1
    28|-|cuop-bong-cao|khach|B-3+A-3|189|0-1
    29|-|co-hoi|khach|B-7|837|0-1
    30|-|co-hoi|khach|B-7|142|0-1
    31|-|cuop-bong-cao|khach|B-2+A-9|937|0-1
    32|-|the-vang|nha|A-8|43|0-1
    32|-|tat-canh|khach|B-1+A-8|14|0-1
    33|-|cuop-bong-cao|nha|A-6+B-1|302|0-1
    37|-|pham-loi|khach|B-9+A-1|644|0-1
    40|-|co-hoi|nha|A-8|278|0-1
    43|-|cuop-bong-cao|khach|B-2+A-3|522|0-1
    44|-|co-hoi|nha|A-11|584|0-1
    45|-|cuu-thua|khach|B-9+A-1|338|0-1
    46|b|the-vang|khach|B-6|560|0-1
    46|b|pham-loi|nha|A-4+B-6|321|0-1
    47|b|pham-loi|nha|A-5+B-10|442|0-1
    48|b|cuop-bong-cao|khach|B-11+A-5|685|0-1
    48|b|het-hiep|nha||590|0-1
    46|-|pham-loi|nha|A-9+B-7|513|0-1
    49|-|ban-thang|khach|B-11+B-6|815|0-2
    51|-|pham-loi|nha|A-4+B-7|617|0-2
    55|-|pham-loi|nha|A-8+B-9|751|0-2
    56|-|cuop-bong-cao|khach|B-2+A-1|803|0-2
    57|-|pham-loi|khach|B-1+A-11|637|0-2
    60|-|cuop-bong-cao|nha|A-3+B-7|661|0-2
    61|-|cuop-bong-cao|khach|B-6+A-9|402|0-2
    62|-|cuop-bong-cao|khach|B-3+A-2|71|0-2
    63|-|pham-loi|nha|A-4+B-10|541|0-2
    64|-|cuop-bong-cao|khach|B-3+A-4|344|0-2
    66|-|tat-canh|nha|A-3+B-11|875|0-2
    67|-|cuop-bong-cao|nha|A-5+B-2|333|0-2
    69|-|cuop-bong-cao|nha|A-8+B-4|859|0-2
    70|-|cuop-bong-cao|nha|A-6+B-8|23|0-2
    71|-|cuop-bong-cao|khach|B-6+A-7|99|0-2
    73|-|cuop-bong-cao|khach|B-7+A-2|977|0-2
    74|-|pham-loi|khach|B-11+A-3|396|0-2
    75|-|tat-canh|nha|A-4+B-11|386|0-2
    78|-|pham-loi|khach|B-4+A-6|951|0-2
    79|-|cuop-bong-cao|khach|B-11+A-5|699|0-2
    80|-|cuop-bong-cao|nha|A-1+B-4|821|0-2
    81|-|cuop-bong-cao|nha|A-6+B-6|64|0-2
    82|-|pham-loi|khach|B-7+A-1|674|0-2
    83|-|pham-loi|khach|B-3+A-3|294|0-2
    84|-|cuop-bong-cao|nha|A-9+B-1|979|0-2
    85|-|the-vang|nha|A-2|846|0-2
    85|-|ban-thang|nha|A-7+A-6|5|1-2
    85|-|tat-canh|khach|B-7+A-2|950|0-2
    87|-|co-hoi|nha|A-9|574|1-2
    88|-|pham-loi|khach|B-9+A-1|36|1-2
    89|-|co-hoi|nha|A-8|902|1-2
    90|-|cuop-bong-cao|khach|B-11+A-1|455|1-2
    91|b|cuop-bong-cao|nha|A-4+B-1|671|1-2
    92|b|cuop-bong-cao|nha|A-9+B-9|40|1-2
    94|b|cuop-bong-cao|khach|B-8+A-4|324|1-2
    95|b|cuop-bong-cao|khach|B-6+A-4|996|1-2
    95|b|ket-thuc|nha||23|1-2
`,
  H2N5W8JY3R: `
    ti-so|1-2
    0|-|bat-dau|nha||69|0-0
    1|-|cuop-bong-cao|nha|A-9+B-1|639|0-0
    2|-|cuop-bong-cao|nha|A-1+B-8|910|0-0
    4|-|cuop-bong-cao|nha|A-10+B-5|676|0-0
    5|-|cuop-bong-cao|khach|B-1+A-3|769|0-0
    6|-|pham-loi|khach|B-1+A-8|254|0-0
    7|-|cuop-bong-cao|nha|A-3+B-8|226|0-0
    8|-|co-hoi|khach|B-10|322|0-0
    10|-|cuop-bong-cao|nha|A-9+B-7|682|0-0
    11|-|ban-thang|khach|B-8+B-7|149|0-1
    11|-|co-hoi|khach|B-8|531|0-0
    12|-|cuop-bong-cao|khach|B-4+A-9|923|0-1
    13|-|cuop-bong-cao|nha|A-5+B-8|738|0-1
    14|-|cuop-bong-cao|khach|B-7+A-4|381|0-1
    15|-|cuop-bong-cao|khach|B-8+A-2|309|0-1
    16|-|ban-thang|khach|B-7+B-11|605|0-2
    16|-|co-hoi|khach|B-7|42|0-2
    17|-|pham-loi|khach|B-1+A-9|647|0-2
    20|-|the-vang|khach|B-8|733|0-2
    20|-|pham-loi|nha|A-3+B-8|421|0-2
    22|-|pham-loi|khach|B-2+A-9|668|0-2
    23|-|co-hoi|khach|B-11|18|0-2
    25|-|co-hoi|nha|A-8|927|0-2
    27|-|cuop-bong-cao|nha|A-1+B-7|285|0-2
    29|-|cuop-bong-cao|nha|A-3+B-4|759|0-2
    32|-|tat-canh|khach|B-4+A-5|501|0-2
    33|-|co-hoi|nha|A-10|135|0-2
    34|-|co-hoi|khach|B-8|501|0-2
    36|-|co-hoi|nha|A-6|426|0-2
    38|-|the-vang|khach|B-11|387|0-2
    38|-|cuop-bong-cao|nha|A-7+B-3|62|0-2
    39|-|cuop-bong-cao|nha|A-1+B-3|492|0-2
    40|-|pham-loi|nha|A-6+B-11|775|0-2
    42|-|cuop-bong-cao|nha|A-1+B-7|404|0-2
    45|-|tat-canh|khach|B-3+A-9|181|0-2
    46|b|cuop-bong-cao|khach|B-8+A-9|668|0-2
    47|b|cuop-bong-cao|nha|A-5+B-2|631|0-2
    47|b|het-hiep|nha||14|0-2
    48|-|co-hoi|khach|B-11|527|0-2
    49|-|cuop-bong-cao|nha|A-8+B-7|233|0-2
    50|-|pham-loi|nha|A-5+B-7|198|0-2
    53|-|cuop-bong-cao|khach|B-4+A-5|575|0-2
    54|-|cuop-bong-cao|nha|A-7+B-3|747|0-2
    55|-|cuu-thua|khach|B-10+A-1|424|0-2
    57|-|pham-loi|nha|A-2+B-10|486|0-2
    58|-|pham-loi|nha|A-3+B-10|915|0-2
    60|-|ban-thang|nha|A-7+A-8|218|1-2
    60|-|cuu-thua|khach|B-8+A-1|939|0-2
    61|-|cuop-bong-cao|nha|A-11+B-1|769|1-2
    62|-|cuop-bong-cao|nha|A-4+B-8|410|1-2
    63|-|tat-canh|khach|B-4+A-6|100|1-2
    64|-|pham-loi|khach|B-9+A-2|941|1-2
    65|-|the-do|khach|B-8|950|1-2
    65|-|pham-loi|nha|A-3+B-8|475|1-2
    66|-|cuu-thua|nha|A-10+B-1|584|1-2
    68|-|cuop-bong-cao|khach|B-5+A-2|448|1-2
    69|-|pham-loi|nha|A-6+B-3|508|1-2
    70|-|cuop-bong-cao|khach|B-3+A-9|985|1-2
    71|-|cuop-bong-cao|nha|A-4+B-5|704|1-2
    73|-|pham-loi|nha|A-7+B-9|294|1-2
    74|-|cuop-bong-cao|khach|B-6+A-8|479|1-2
    75|-|cuop-bong-cao|khach|B-9+A-8|881|1-2
    77|-|pham-loi|nha|A-3+B-1|323|1-2
    80|-|cuop-bong-cao|nha|A-5+B-3|405|1-2
    81|-|cuop-bong-cao|nha|A-1+B-3|928|1-2
    83|-|the-vang|khach|B-4|430|1-2
    83|-|tat-canh|khach|B-9+A-5|543|1-2
    84|-|cuop-bong-cao|nha|A-2+B-5|792|1-2
    85|-|cuop-bong-cao|khach|B-9+A-1|932|1-2
    86|-|cuop-bong-cao|nha|A-6+B-4|328|1-2
    90|-|pham-loi|nha|A-3+B-4|726|1-2
    91|b|pham-loi|khach|B-6+A-5|263|1-2
    92|b|cuop-bong-cao|nha|A-8+B-5|124|1-2
    94|b|ket-thuc|nha||366|1-2
`,
  M4T7K1XQ9B: `
    ti-so|3-0
    0|-|bat-dau|nha||886|0-0
    2|-|cuop-bong-cao|nha|A-1+B-3|915|0-0
    4|-|cuop-bong-cao|khach|B-11+A-3|305|0-0
    9|-|cuop-bong-cao|nha|A-6+B-4|783|0-0
    10|-|the-vang|khach|B-1|106|0-0
    10|-|cuop-bong-cao|khach|B-4+A-1|859|0-0
    11|-|cuop-bong-cao|nha|A-6+B-1|725|0-0
    12|-|cuop-bong-cao|nha|A-2+B-9|825|0-0
    13|-|cuop-bong-cao|khach|B-3+A-8|296|0-0
    14|-|co-hoi|khach|B-11|512|0-0
    15|-|tat-canh|khach|B-8+A-8|651|0-0
    18|-|co-hoi|nha|A-10|508|0-0
    19|-|cuop-bong-cao|nha|A-6+B-2|262|0-0
    20|-|pham-loi|nha|A-7+B-11|304|0-0
    21|-|pham-loi|nha|A-8+B-2|760|0-0
    22|-|co-hoi|nha|A-11|215|0-0
    23|-|pham-loi|khach|B-6+A-4|133|0-0
    24|-|cuop-bong-cao|nha|A-4+B-5|603|0-0
    27|-|cuop-bong-cao|khach|B-3+A-1|74|0-0
    28|-|pham-loi|khach|B-11+A-5|804|0-0
    29|-|cuu-thua|nha|A-11+B-1|896|0-0
    30|-|pham-loi|khach|B-3+A-10|19|0-0
    31|-|cuop-bong-cao|nha|A-2+B-7|31|0-0
    32|-|pham-loi|khach|B-8+A-6|405|0-0
    33|-|cuop-bong-cao|khach|B-7+A-2|908|0-0
    34|-|tat-canh|nha|A-7+B-1|979|0-0
    35|-|pham-loi|khach|B-2+A-4|352|0-0
    36|-|the-vang|nha|A-8|919|0-0
    36|-|cuu-thua|nha|A-11+B-1|741|0-0
    37|-|ban-thang|nha|A-6+A-10|279|1-0
    37|-|pham-loi|khach|B-1+A-7|811|0-0
    38|-|cuop-bong-cao|khach|B-9+A-1|843|1-0
    40|-|pham-loi|nha|A-4+B-10|383|1-0
    41|-|tat-canh|nha|A-5+B-9|616|1-0
    42|-|cuop-bong-cao|nha|A-7+B-9|862|1-0
    43|-|ban-thang|nha|A-6+A-8|651|2-0
    43|-|pham-loi|khach|B-2+A-3|692|2-0
    47|b|cuop-bong-cao|nha|A-2+B-4|36|2-0
    47|b|het-hiep|nha||72|2-0
    46|-|cuop-bong-cao|khach|B-9+A-3|931|2-0
    47|-|pham-loi|nha|A-9+B-2|823|2-0
    48|-|cuop-bong-cao|nha|A-2+B-7|531|2-0
    49|-|tat-canh|khach|B-9+A-1|901|2-0
    50|-|cuop-bong-cao|nha|A-8+B-1|151|2-0
    52|-|pham-loi|nha|A-7+B-11|814|2-0
    53|-|co-hoi|nha|A-8|314|2-0
    54|-|pham-loi|khach|B-2+A-4|24|2-0
    55|-|cuop-bong-cao|khach|B-3+A-6|676|2-0
    56|-|cuop-bong-cao|nha|A-7+B-4|538|2-0
    59|-|tat-canh|nha|A-11+B-9|320|2-0
    61|-|pham-loi|khach|B-1+A-6|541|2-0
    62|-|pham-loi|nha|A-3+B-8|78|2-0
    64|-|co-hoi|nha|A-11|754|2-0
    65|-|pham-loi|khach|B-6+A-2|383|2-0
    66|-|pham-loi|nha|A-3+B-2|396|2-0
    67|-|cuop-bong-cao|khach|B-6+A-1|400|2-0
    69|-|cuop-bong-cao|khach|B-3+A-1|119|2-0
    70|-|cuop-bong-cao|khach|B-8+A-2|538|2-0
    74|-|cuop-bong-cao|khach|B-8+A-5|296|2-0
    75|-|the-vang|khach|B-8|508|2-0
    75|-|cuop-bong-cao|khach|B-1+A-5|838|2-0
    76|-|cuop-bong-cao|nha|A-7+B-2|724|2-0
    77|-|pham-loi|nha|A-1+B-5|11|2-0
    78|-|pham-loi|khach|B-9+A-2|528|2-0
    79|-|pham-loi|khach|B-1+A-4|529|2-0
    80|-|ban-thang|nha|A-7+A-8|126|3-0
    81|-|pham-loi|nha|A-3+B-7|424|3-0
    83|-|cuop-bong-cao|nha|A-1+B-8|908|3-0
    84|-|cuop-bong-cao|nha|A-9+B-5|256|3-0
    85|-|cuop-bong-cao|nha|A-1+B-1|328|3-0
    86|-|cuu-thua|khach|B-10+A-1|89|3-0
    87|-|tat-canh|khach|B-7+A-11|175|3-0
    89|-|cuop-bong-cao|nha|A-8+B-7|625|3-0
    90|-|cuop-bong-cao|khach|B-8+A-1|841|3-0
    91|b|cuop-bong-cao|nha|A-6+B-3|532|3-0
    92|b|cuop-bong-cao|khach|B-7+A-8|166|3-0
    93|b|cuop-bong-cao|khach|B-5+A-4|261|3-0
    94|b|co-hoi|khach|B-9|85|3-0
    95|b|ket-thuc|nha||224|3-0
`,
  C9P2R6NV5H: `
    ti-so|1-0
    0|-|bat-dau|nha||728|0-0
    1|-|cuu-thua|nha|A-6+B-1|712|0-0
    2|-|cuop-bong-cao|nha|A-4+B-4|829|0-0
    3|-|cuop-bong-cao|nha|A-4+B-8|279|0-0
    4|-|pham-loi|khach|B-5+A-8|553|0-0
    5|-|pham-loi|nha|A-7+B-5|812|0-0
    6|-|cuu-thua|khach|B-9+A-1|193|0-0
    8|-|cuu-thua|khach|B-8+A-1|124|0-0
    9|-|tat-canh|nha|A-4+B-10|975|0-0
    10|-|cuop-bong-cao|khach|B-5+A-1|493|0-0
    11|-|cuop-bong-cao|nha|A-2+B-4|729|0-0
    13|-|cuop-bong-cao|nha|A-8+B-3|125|0-0
    14|-|cuop-bong-cao|khach|B-6+A-4|92|0-0
    15|-|pham-loi|khach|B-3+A-11|417|0-0
    16|-|cuop-bong-cao|nha|A-10+B-3|538|0-0
    17|-|tat-canh|nha|A-2+B-9|907|0-0
    18|-|co-hoi|nha|A-6|706|0-0
    19|-|co-hoi|nha|A-8|558|0-0
    20|-|cuop-bong-cao|khach|B-6+A-7|112|0-0
    21|-|cuop-bong-cao|nha|A-6+B-6|937|0-0
    22|-|cuop-bong-cao|nha|A-9+B-1|309|0-0
    24|-|cuop-bong-cao|nha|A-1+B-4|507|0-0
    25|-|the-vang|nha|A-5|971|0-0
    25|-|cuop-bong-cao|khach|B-9+A-4|444|0-0
    26|-|pham-loi|nha|A-9+B-8|282|0-0
    27|-|the-vang|nha|A-11|849|0-0
    27|-|cuop-bong-cao|khach|B-4+A-1|402|0-0
    28|-|ban-thang|nha|A-9+A-8|529|1-0
    29|-|cuop-bong-cao|khach|B-6+A-3|172|1-0
    30|-|tat-canh|nha|A-2+B-10|323|1-0
    31|-|co-hoi|khach|B-8|39|1-0
    34|-|cuop-bong-cao|nha|A-6+B-4|320|1-0
    35|-|cuop-bong-cao|khach|B-9+A-5|661|1-0
    36|-|the-vang|khach|B-8|963|1-0
    36|-|cuop-bong-cao|nha|A-9+B-3|675|1-0
    37|-|cuu-thua|nha|A-9+B-1|51|1-0
    39|-|cuop-bong-cao|khach|B-2+A-3|293|1-0
    40|-|cuop-bong-cao|nha|A-2+B-8|391|1-0
    41|-|pham-loi|khach|B-9+A-2|532|1-0
    42|-|pham-loi|khach|B-7+A-3|652|1-0
    45|-|co-hoi|khach|B-11|272|1-0
    46|b|cuop-bong-cao|nha|A-9+B-8|691|1-0
    47|b|the-vang|nha|A-10|30|1-0
    47|b|pham-loi|khach|B-3+A-10|600|1-0
    47|b|het-hiep|nha||491|1-0
    46|-|pham-loi|khach|B-3+A-11|952|1-0
    47|-|cuop-bong-cao|nha|A-8+B-6|689|1-0
    48|-|co-hoi|khach|B-7|190|1-0
    50|-|cuop-bong-cao|khach|B-11+A-1|50|1-0
    52|-|cuop-bong-cao|nha|A-3+B-3|1|1-0
    53|-|cuop-bong-cao|nha|A-6+B-3|704|1-0
    55|-|cuop-bong-cao|nha|A-6+B-5|873|1-0
    56|-|the-vang|khach|B-3|581|1-0
    56|-|pham-loi|nha|A-8+B-3|63|1-0
    58|-|pham-loi|nha|A-11+B-3|293|1-0
    59|-|cuop-bong-cao|khach|B-9+A-8|549|1-0
    60|-|pham-loi|nha|A-9+B-11|417|1-0
    63|-|cuop-bong-cao|khach|B-6+A-1|624|1-0
    65|-|cuop-bong-cao|nha|A-5+B-8|226|1-0
    66|-|cuop-bong-cao|khach|B-7+A-4|683|1-0
    67|-|pham-loi|nha|A-2+B-9|325|1-0
    68|-|pham-loi|nha|A-11+B-8|772|1-0
    69|-|cuu-thua|nha|A-11+B-1|470|1-0
    71|-|cuop-bong-cao|nha|A-4+B-1|965|1-0
    72|-|co-hoi|nha|A-8|973|1-0
    74|-|cuop-bong-cao|khach|B-4+A-8|301|1-0
    77|-|cuop-bong-cao|nha|A-5+B-5|209|1-0
    78|-|cuop-bong-cao|khach|B-2+A-4|969|1-0
    79|-|cuop-bong-cao|khach|B-2+A-9|221|1-0
    80|-|co-hoi|nha|A-7|109|1-0
    81|-|pham-loi|nha|A-5+B-6|694|1-0
    84|-|cuop-bong-cao|khach|B-6+A-7|875|1-0
    85|-|cuop-bong-cao|nha|A-5+B-4|264|1-0
    86|-|pham-loi|khach|B-7+A-5|538|1-0
    87|-|pham-loi|nha|A-3+B-9|632|1-0
    89|-|cuop-bong-cao|nha|A-8+B-2|516|1-0
    91|b|cuop-bong-cao|khach|B-4+A-1|405|1-0
    92|b|cuop-bong-cao|nha|A-3+B-4|604|1-0
    92|b|ket-thuc|nha||388|1-0
`,
  Y3J8T4MZ7W: `
    ti-so|3-2
    0|-|bat-dau|nha||358|0-0
    1|-|cuop-bong-cao|nha|A-3+B-1|163|0-0
    2|-|pham-loi|khach|B-7+A-3|905|0-0
    3|-|the-vang|nha|A-8|460|0-0
    3|-|pham-loi|khach|B-7+A-8|924|0-0
    4|-|ban-thang|khach|B-11+B-7|966|0-1
    5|-|pham-loi|khach|B-4+A-11|156|0-1
    6|-|tat-canh|nha|A-8+B-2|628|0-1
    7|-|cuop-bong-cao|nha|A-7+B-1|87|0-1
    8|-|pham-loi|khach|B-7+A-4|419|0-1
    9|-|pham-loi|khach|B-3+A-2|302|0-1
    10|-|cuop-bong-cao|khach|B-3+A-4|804|0-1
    11|-|cuop-bong-cao|nha|A-9+B-6|776|0-1
    12|-|co-hoi|khach|B-9|182|0-1
    13|-|cuu-thua|khach|B-9+A-1|411|0-1
    14|-|pham-loi|khach|B-11+A-1|214|0-1
    16|-|cuop-bong-cao|nha|A-7+B-6|616|0-1
    20|-|co-hoi|khach|B-9|45|0-1
    22|-|co-hoi|nha|A-11|566|0-1
    23|-|cuop-bong-cao|nha|A-6+B-4|965|0-1
    24|-|tat-canh|khach|B-2+A-6|829|0-1
    25|-|cuop-bong-cao|khach|B-1+A-5|363|0-1
    26|-|co-hoi|nha|A-11|183|0-1
    28|-|co-hoi|nha|A-9|699|0-1
    29|-|cuop-bong-cao|khach|B-10+A-3|667|0-1
    32|-|ban-thang|nha|A-11+A-7|559|1-1
    32|-|co-hoi|khach|B-11|769|1-1
    33|-|cuop-bong-cao|khach|B-3+A-9|143|1-1
    35|-|pham-loi|nha|A-1+B-8|157|1-1
    36|-|pham-loi|nha|A-5+B-4|239|1-1
    37|-|co-hoi|khach|B-8|245|1-1
    38|-|co-hoi|khach|B-7|567|1-1
    39|-|cuop-bong-cao|khach|B-3+A-9|950|1-1
    40|-|cuop-bong-cao|khach|B-3+A-3|815|1-1
    41|-|cuop-bong-cao|nha|A-10+B-3|651|1-1
    43|-|cuop-bong-cao|khach|B-11+A-9|972|1-1
    44|-|cuu-thua|khach|B-8+A-1|66|1-1
    47|b|cuop-bong-cao|nha|A-7+B-2|205|1-1
    47|b|het-hiep|nha||813|1-1
    48|-|ban-thang|nha|A-8+A-9|761|2-1
    49|-|pham-loi|nha|A-9+B-2|5|2-1
    50|-|cuop-bong-cao|khach|B-8+A-7|298|2-1
    51|-|cuu-thua|nha|A-8+B-1|448|2-1
    52|-|co-hoi|nha|A-11|869|2-1
    53|-|ban-thang|nha|A-8+A-6|444|3-1
    54|-|tat-canh|nha|A-2+B-3|583|3-1
    55|-|pham-loi|khach|B-2+A-3|624|3-1
    56|-|cuop-bong-cao|nha|A-4+B-8|609|3-1
    57|-|pham-loi|nha|A-3+B-3|869|3-1
    58|-|co-hoi|nha|A-6|404|3-1
    60|-|cuop-bong-cao|khach|B-2+A-3|401|3-1
    65|-|cuop-bong-cao|khach|B-5+A-1|505|3-1
    66|-|cuop-bong-cao|khach|B-6+A-4|506|3-1
    68|-|cuu-thua|khach|B-7+A-1|814|3-1
    69|-|ban-thang|khach|B-6+B-8|36|3-2
    71|-|cuop-bong-cao|nha|A-4+B-3|543|3-2
    74|-|cuop-bong-cao|khach|B-5+A-5|658|3-2
    75|-|pham-loi|khach|B-4+A-8|256|3-2
    79|-|cuop-bong-cao|nha|A-7+B-7|714|3-2
    81|-|tat-canh|khach|B-11+A-1|605|3-2
    82|-|cuop-bong-cao|khach|B-6+A-4|678|3-2
    83|-|pham-loi|khach|B-7+A-6|965|3-2
    84|-|cuop-bong-cao|nha|A-5+B-4|285|3-2
    85|-|cuop-bong-cao|khach|B-2+A-3|553|3-2
    86|-|cuop-bong-cao|khach|B-7+A-2|444|3-2
    89|-|cuop-bong-cao|khach|B-9+A-1|437|3-2
    92|b|co-hoi|nha|A-10|457|3-2
    93|b|cuop-bong-cao|nha|A-5+B-3|3|3-2
    94|b|cuop-bong-cao|nha|A-10+B-5|276|3-2
    94|b|ket-thuc|nha||461|3-2
`,
  B5X1H9KQ2T: `
    ti-so|2-0
    0|-|bat-dau|nha||787|0-0
    1|-|pham-loi|nha|A-10+B-1|560|0-0
    2|-|cuop-bong-cao|khach|B-10+A-5|133|0-0
    3|-|cuop-bong-cao|khach|B-3+A-7|363|0-0
    5|-|cuop-bong-cao|khach|B-7+A-1|312|0-0
    6|-|tat-canh|nha|A-1+B-7|206|0-0
    7|-|cuu-thua|khach|B-7+A-1|426|0-0
    13|-|cuop-bong-cao|khach|B-4+A-1|430|0-0
    14|-|cuop-bong-cao|nha|A-5+B-2|214|0-0
    15|-|cuop-bong-cao|nha|A-10+B-2|933|0-0
    16|-|co-hoi|nha|A-8|265|0-0
    18|-|cuop-bong-cao|khach|B-3+A-1|492|0-0
    20|-|cuop-bong-cao|nha|A-8+B-2|513|0-0
    21|-|pham-loi|khach|B-4+A-2|513|0-0
    22|-|cuop-bong-cao|nha|A-10+B-1|605|0-0
    23|-|the-do|khach|B-7|553|0-0
    23|-|co-hoi|khach|B-10|852|0-0
    24|-|pham-loi|khach|B-6+A-11|285|0-0
    25|-|cuop-bong-cao|khach|B-4+A-2|132|0-0
    26|-|pham-loi|nha|A-1+B-9|657|0-0
    28|-|cuop-bong-cao|khach|B-5+A-3|545|0-0
    30|-|cuop-bong-cao|khach|B-2+A-1|239|0-0
    32|-|cuop-bong-cao|khach|B-2+A-6|999|0-0
    33|-|pham-loi|nha|A-7+B-6|663|0-0
    34|-|pham-loi|nha|A-4+B-9|837|0-0
    35|-|co-hoi|khach|B-8|965|0-0
    36|-|cuu-thua|nha|A-11+B-1|970|0-0
    38|-|tat-canh|khach|B-8+A-8|197|0-0
    39|-|pham-loi|nha|A-6+B-11|287|0-0
    40|-|cuop-bong-cao|nha|A-4+B-5|639|0-0
    42|-|cuop-bong-cao|nha|A-1+B-6|754|0-0
    43|-|cuu-thua|khach|B-9+A-1|282|0-0
    44|-|pham-loi|khach|B-6+A-4|739|0-0
    45|-|cuop-bong-cao|khach|B-3+A-7|919|0-0
    47|b|ban-thang|nha|A-7+A-6|519|1-0
    47|b|pham-loi|nha|A-5+B-4|53|1-0
    48|b|cuu-thua|khach|B-11+A-1|751|1-0
    49|b|pham-loi|khach|B-3+A-6|565|1-0
    50|b|het-hiep|nha||864|1-0
    46|-|cuop-bong-cao|khach|B-3+A-2|31|1-0
    47|-|pham-loi|nha|A-6+B-6|294|1-0
    48|-|cuop-bong-cao|nha|A-8+B-3|978|1-0
    49|-|the-vang|khach|B-5|866|1-0
    49|-|cuop-bong-cao|khach|B-10+A-5|824|1-0
    50|-|co-hoi|khach|B-9|641|1-0
    51|-|cuop-bong-cao|khach|B-8+A-5|848|1-0
    53|-|cuop-bong-cao|nha|A-3+B-1|448|1-0
    54|-|cuop-bong-cao|nha|A-2+B-6|167|1-0
    56|-|the-vang|nha|A-9|856|1-0
    56|-|pham-loi|khach|B-6+A-9|809|1-0
    57|-|ban-thang|nha|A-10+A-8|246|2-0
    57|-|pham-loi|nha|A-2+B-6|172|2-0
    59|-|cuop-bong-cao|nha|A-5+B-8|280|2-0
    60|-|cuop-bong-cao|khach|B-6+A-7|131|2-0
    61|-|cuop-bong-cao|khach|B-6+A-4|306|2-0
    62|-|cuu-thua|nha|A-11+B-1|895|2-0
    64|-|cuop-bong-cao|nha|A-5+B-9|156|2-0
    65|-|cuop-bong-cao|khach|B-9+A-2|948|2-0
    66|-|pham-loi|nha|A-5+B-9|95|2-0
    68|-|pham-loi|nha|A-7+B-3|476|2-0
    69|-|pham-loi|nha|A-4+B-1|199|2-0
    70|-|cuu-thua|khach|B-6+A-1|278|2-0
    71|-|pham-loi|nha|A-4+B-9|857|2-0
    72|-|cuu-thua|khach|B-9+A-1|352|2-0
    73|-|cuop-bong-cao|khach|B-4+A-3|949|2-0
    75|-|cuu-thua|khach|B-10+A-1|235|2-0
    76|-|cuop-bong-cao|nha|A-2+B-4|555|2-0
    79|-|cuop-bong-cao|nha|A-5+B-8|507|2-0
    81|-|cuop-bong-cao|nha|A-4+B-9|887|2-0
    82|-|cuu-thua|nha|A-10+B-1|584|2-0
    83|-|cuop-bong-cao|khach|B-5+A-2|261|2-0
    84|-|cuop-bong-cao|nha|A-11+B-3|288|2-0
    85|-|pham-loi|nha|A-9+B-3|846|2-0
    86|-|pham-loi|khach|B-3+A-8|312|2-0
    90|-|pham-loi|khach|B-3+A-5|760|2-0
    91|b|pham-loi|nha|A-3+B-8|157|2-0
    93|b|pham-loi|nha|A-7+B-11|503|2-0
    93|b|ket-thuc|nha||16|2-0
`,
}

function dongCuaVanTay(ma: string): readonly string[] {
  return VAN_TAY_LIEN_TUC[ma]
    .split('\n')
    .map((d) => d.trim())
    .filter((d) => d !== '')
}

/** Vân tay THỰC của một mã: tỉ số trước, rồi dòng tường thuật. */
function dongThucTe(ma: string): readonly string[] {
  const xong = chayHetTranLienTuc(taoTranLienTuc(cauHinhMau(ma)))
  return [
    `ti-so|${xong.tran.tiSo.nha}-${xong.tran.tiSo.khach}`,
    ...dongSuKien(xong.tran).map(rutGon),
  ]
}

interface KetQuaDoiChieu {
  readonly khop: number
  readonly lech: readonly string[]
}

/**
 * So hai vân tay **từng dòng**, trả số dòng khớp và danh sách dòng lệch.
 *
 * Tách thành một hàm thuần — chứ không viết thẳng vào `it` như `MOC_V6` làm —
 * vì chỉ như thế ca ngược ở `it` thứ ba mới chạy được bằng máy: nó gọi chính
 * hàm này trên một bản đã sửa một ký tự và đòi đúng một dòng lệch.
 */
function doiChieu(
  mong: readonly string[],
  thuc: readonly string[],
): KetQuaDoiChieu {
  let khop = 0
  const lech: string[] = []
  for (let i = 0; i < Math.max(mong.length, thuc.length); i += 1) {
    if (mong[i] === thuc[i]) khop += 1
    else {
      lech.push(
        `      dòng ${i}: vân tay ${mong[i] ?? '(trống)'} / nay ${thuc[i] ?? '(trống)'}`,
      )
    }
  }
  return { khop, lech }
}

/**
 * Trần thời gian khai cho `it` chạy 10 mã — **D160** đòi mọi `it` như thế khai
 * một con số.
 *
 * ⚠️ **Nó là một LỜI KHAI, không phải cái phanh.** `it` này **đồng bộ**, nên
 * vitest **không** cưỡng chế được trần: đồng hồ nằm trên chính luồng bị chặn
 * (`coHoc.test.ts:798-805`, ghi từ T715 kèm số đo — một `it` 6.043 ms vẫn
 * xanh). Giữ con số vì nó **nói ra ý định** và vì nó sẽ có hiệu lực ngay nếu
 * một ngày `it` này thành `async`; đừng đọc nó như một ngân sách đã được canh.
 *
 * Ngân sách thật nằm ở khối chú thích đầu file, và nó được canh bằng
 * `--reporter=verbose` chứ bằng mắt người đọc — 20 giây là **~11,6 lần** giá đo
 * được (~1,7 giây), đủ rộng để không đỏ vì một máy đang bận.
 */
const TRAN_THOI_GIAN_10_MA = 20_000

describe('chế độ liên tục phát lại đúng bảng vân tay đã chốt (T819)', () => {
  it('mọi dòng tường thuật VÀ tỉ số khớp từng ký tự với vân tay đã chốt', () => {
    let tongKhop = 0
    let tongLech = 0
    const baoCao: string[] = []

    for (const ma of MA_TRAN_CO_DINH) {
      const mong = dongCuaVanTay(ma)
      const { khop, lech } = doiChieu(mong, dongThucTe(ma))

      tongKhop += khop
      tongLech += lech.length
      baoCao.push(
        `  ${ma}: ${khop}/${mong.length} dòng khớp, ${lech.length} lệch`,
        ...lech.slice(0, 5),
      )
    }

    console.log(
      [
        'T819 — đối chiếu chế độ liên tục, 10 mã cố định, quân số 11:',
        ...baoCao,
      ].join('\n'),
    )

    expect(tongLech, `tổng ${tongKhop} dòng khớp, ${tongLech} dòng lệch`).toBe(0)
  }, TRAN_THOI_GIAN_10_MA)

  it('⚠️ CHỐNG RỖNG: bảng phủ đúng 10 mã, và mỗi vân tay là một TRẬN THẬT', () => {
    /*
      Một bảng rỗng, hay một bảng mỗi mã một dòng, làm `it` trên xanh mà chẳng
      canh gì. Nên ở đây đòi: đủ 10 khoá, ĐÚNG THỨ TỰ của `MA_TRAN_CO_DINH`,
      mỗi vân tay trên 20 dòng, mở bằng tỉ số rồi `bat-dau`, đóng bằng
      `ket-thuc`, và cả bảng có ít nhất một bàn thắng — 10 mã mà không một bàn
      nào là dấu hiệu engine đã chết, không phải một mẫu hợp lệ.
    */
    expect(Object.keys(VAN_TAY_LIEN_TUC)).toEqual([...MA_TRAN_CO_DINH])

    let tongBanThang = 0
    for (const ma of MA_TRAN_CO_DINH) {
      const dong = dongCuaVanTay(ma)
      expect(dong.length, ma).toBeGreaterThan(20)
      expect(dong[0], ma).toMatch(/^ti-so\|\d+-\d+$/)
      expect(dong[1], ma).toContain('|bat-dau|')
      expect(dong[dong.length - 1], ma).toContain('|ket-thuc|')
      tongBanThang += dong.filter((d) => d.includes('|ban-thang|')).length
    }
    expect(
      tongBanThang,
      '10 mã mà không một bàn thắng nào là engine đã chết',
    ).toBeGreaterThan(0)
  })

  it('CA NGƯỢC: đổi MỘT ký tự của một vân tay cho ĐÚNG MỘT dòng lệch', () => {
    /*
      Ca ngược của chính phép đối chiếu. Không có `it` này thì `doiChieu` có thể
      thoái hoá thành "luôn trả 0 dòng lệch" — ai đó đổi `!==` thành `==`, hay
      so `mong.length` thay vì nội dung — và bảng 773 dòng ở trên sẽ xanh mãi
      trong lúc không canh một ký tự nào.

      Sửa chữ số CUỐI của trường `mauCau` (trường thứ 6 của `rutGon`) trên dòng
      `bat-dau`: đổi một ký tự, KHÔNG đổi độ dài — nên phép này không thể "ăn"
      bằng cách làm lệch số dòng, và nó đòi `doiChieu` so thật nội dung.
    */
    const ma = MA_TRAN_CO_DINH[0]
    const thuc = dongThucTe(ma)

    const i = thuc.findIndex((d) => d.includes('|bat-dau|'))
    const truong = thuc[i].split('|')
    const mauCau = truong[5]
    truong[5] = mauCau.slice(0, -1) + String((Number(mauCau.slice(-1)) + 1) % 10)

    const hong = [...thuc]
    hong[i] = truong.join('|')

    expect(hong[i], 'phép sửa phải thật sự đổi một ký tự').not.toBe(thuc[i])
    expect(hong[i].length, 'và chỉ đổi MỘT ký tự, không đổi độ dài').toBe(
      thuc[i].length,
    )

    const { khop, lech } = doiChieu(hong, thuc)

    expect(lech.length, 'một ký tự lệch phải cho đúng một dòng lệch').toBe(1)
    expect(khop).toBe(thuc.length - 1)
    expect(lech[0], 'báo cáo phải chỉ đúng số thứ tự dòng đã sửa').toContain(
      `dòng ${i}:`,
    )
  })

  it('vân tay này thuộc engine liên tục số 101, không phải engine v6', () => {
    /*
      Phiên bản phải đi CÙNG bảng, y như `MOC_V6` để `PHIEN_BAN_ENGINE` cạnh
      nó: lần nào bảng trên được sinh lại vì đầu ra đổi thật thì con số này
      phải tăng trong cùng lượt sửa, nếu không mọi trận liên tục đã lưu sẽ có
      nút "đấu lại" phát ra một trận khác.
    */
    expect(
      PHIEN_BAN_ENGINE_LIEN_TUC,
      'đổi số này là mọi trận liên tục đã lưu mất nút đấu lại',
    ).toBe(101)
  })
})
