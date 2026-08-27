// Nội dung học cờ vây — 7 cấp, 48 bài. Nội dung thật, port nguyên văn từ design handoff
// (go-lessons.js), chỉ thêm type.
import type { Level, Lesson, LessonMeta } from '../types';

export const LEVELS: Level[] = [
  { n: 1, name: 'Làm quen', color: '#4CAF7D', done: 6, lessons: [
    { k: 'gioi-thieu', t: 'Cờ vây là gì?' }, { k: 'ban-co', t: 'Bàn cờ' }, { k: 'quan-co', t: 'Quân đen và trắng' },
    { k: 'dat-quan', t: 'Cách đặt quân' }, { k: 'luot-di', t: 'Lượt đi' }, { k: 'muc-tieu', t: 'Mục tiêu của ván cờ' }
  ] },
  { n: 2, name: 'Luật chơi', color: '#3E7FB8', done: 6, lessons: [
    { k: 'khi', t: 'Khí' }, { k: 'bat-quan', t: 'Bắt quân' }, { k: 'nhom-quan', t: 'Nhóm quân' },
    { k: 'ko', t: 'Luật Ko' }, { k: 'diem', t: 'Điểm' }, { k: 'ket-thuc', t: 'Kết thúc ván' }
  ] },
  { n: 3, name: 'Bắt quân', color: '#D8AF3A', done: 4, lessons: [
    { k: 'atari', t: 'Atari' }, { k: 'bat-mot-quan', t: 'Bắt một quân' }, { k: 'bat-nhieu-quan', t: 'Bắt nhiều quân' },
    { k: 'noi-quan', t: 'Nối quân' }, { k: 'cat-quan', t: 'Cắt quân' }, { k: 'cuu-quan', t: 'Cứu quân' }
  ] },
  { n: 4, name: 'Chiến thuật', color: '#D98A3A', done: 0, lessons: [
    { k: 'ladder', t: 'Ladder' }, { k: 'net', t: 'Net' }, { k: 'snapback', t: 'Snapback' },
    { k: 'throw-in', t: 'Throw-in' }, { k: 'song-chet', t: 'Sống và chết' }, { k: 'hai-mat', t: 'Hai mắt' }
  ] },
  { n: 5, name: 'Khai cuộc', color: '#C2503A', done: 0, lessons: [
    { k: 'goc', t: 'Góc' }, { k: 'canh', t: 'Cạnh' }, { k: 'trung-tam', t: 'Trung tâm' },
    { k: 's44', t: '4-4' }, { k: 's34', t: '3-4' }, { k: 's33', t: '3-3' },
    { k: 'extension', t: 'Extension' }, { k: 'approach', t: 'Approach' }, { k: 'fuseki', t: 'Fuseki' }
  ] },
  { n: 6, name: 'Trung cuộc', color: '#8A5FB0', done: 0, lessons: [
    { k: 'nhom-yeu', t: 'Nhóm yếu' }, { k: 'tan-cong', t: 'Tấn công' }, { k: 'sente', t: 'Sente' },
    { k: 'gote', t: 'Gote' }, { k: 'thickness', t: 'Thickness' }, { k: 'influence', t: 'Influence' },
    { k: 'territory', t: 'Territory' }, { k: 'moyo', t: 'Moyo' }
  ] },
  { n: 7, name: 'Nâng cao', color: '#33302B', done: 0, lessons: [
    { k: 'joseki', t: 'Joseki' }, { k: 'tesuji', t: 'Tesuji' }, { k: 'ko-nang-cao', t: 'Ko' },
    { k: 'life-death', t: 'Life & Death nâng cao' }, { k: 'tan-cuoc', t: 'Tàn cuộc' },
    { k: 'doc-bien', t: 'Đọc biến' }, { k: 'danh-gia', t: 'Đánh giá thế cờ' }
  ] }
];

export const LESSONS: Record<string, Lesson> = {
  /* ---------- CẤP 1 — LÀM QUEN ---------- */
  'gioi-thieu': {
    kind: 'Lý thuyết',
    title: 'Cờ vây là gì?',
    paras: [
      'Cờ vây là một trò chơi hai người, ra đời ở Trung Hoa cách đây hơn hai nghìn năm. Người Nhật gọi là Go, người Hàn gọi là Baduk. Luật chỉ có vài dòng, nhưng số thế cờ có thể xuất hiện lớn hơn số nguyên tử trong vũ trụ quan sát được.',
      'Không có quân mạnh quân yếu như cờ vua. Mọi quân cờ đều giống nhau, và giá trị của một quân phụ thuộc hoàn toàn vào vị trí nó được đặt. Bạn không "ăn" quân đối phương để thắng — bạn vây đất.',
      'Thắng thua tính bằng diện tích: bên nào vây được nhiều giao điểm trống hơn thì thắng. Bắt quân chỉ là một phương tiện, không phải mục đích.'
    ],
    why: 'Người mới thường chơi cờ vây như cờ vua: cố bắt quân đối phương. Đó là lý do phổ biến nhất khiến người ta thua mà không hiểu tại sao. Nếu bạn nhớ ngay từ bài đầu rằng mục tiêu là đất, mọi nước đi về sau sẽ có một tiêu chuẩn để tự đánh giá: nước này giúp mình vây được thêm bao nhiêu?',
    stones: { '2,2': 'b', '2,6': 'w', '6,2': 'w', '6,6': 'b' },
    boardHint: 'Bốn góc — nơi ván cờ bắt đầu'
  },
  'ban-co': {
    kind: 'Lý thuyết',
    title: 'Bàn cờ và các giao điểm',
    paras: [
      'Bàn chuẩn có 19 đường ngang và 19 đường dọc, tạo thành 361 giao điểm. Người mới nên bắt đầu với bàn 9×9 (81 giao điểm): ván kết thúc sau mươi phút và bạn vẫn nhìn được toàn cục.',
      'Quân cờ đặt lên giao điểm, không đặt vào ô vuông. Đây là điểm khác biệt đầu tiên so với mọi trò chơi bàn khác mà bạn từng biết.',
      'Những điểm được đánh dấu đậm gọi là điểm sao (hoshi). Chúng không có luật riêng, chỉ dùng để định hướng và làm mốc ghi chép. Trên bàn 9×9 có năm điểm sao: bốn góc và một ở trung tâm.'
    ],
    why: 'Kích thước bàn quyết định loại cờ bạn đang chơi. Bàn 9×9 gần như chỉ có chiến đấu trực diện, còn bàn 19×19 có đủ chỗ cho khai cuộc, phân chia khu vực và những nước đi mang tính chiến lược. Học luật trên bàn nhỏ, rồi chuyển sang bàn lớn khi đã đếm khí thành thạo.',
    stones: {},
    marks: [[2, 2], [2, 6], [6, 2], [6, 6], [4, 4]],
    boardHint: 'Năm điểm sao trên bàn 9×9'
  },
  'quan-co': {
    kind: 'Lý thuyết',
    title: 'Quân đen và quân trắng',
    paras: [
      'Mỗi bên có một màu quân. Đen đi trước. Vì đi trước là một lợi thế, trắng được cộng thêm điểm bù gọi là komi — thường 6,5 điểm trên bàn 19×19 và 5,5 hoặc 7 điểm trên bàn 9×9.',
      'Nửa điểm trong komi có một mục đích rất thực dụng: nó khiến ván cờ không bao giờ hòa.',
      'Quân cờ đã đặt xuống thì không di chuyển. Nó chỉ rời khỏi bàn khi bị bắt. Vì vậy mỗi nước đi là một quyết định vĩnh viễn, và bàn cờ là bản ghi đầy đủ mọi lựa chọn của cả hai bên.'
    ],
    why: 'Việc quân cờ không di chuyển làm cờ vây trở thành trò chơi của tích lũy. Không có nước đi nào bị "mất" hoàn toàn: một quân tưởng vô dụng ở khai cuộc có thể trở thành cứu cánh ở trung cuộc, khi bàn cờ quanh nó thay đổi.',
    stones: { '4,3': 'b', '4,5': 'w' },
    boardHint: 'Đen đi trước, trắng nhận komi'
  },
  'dat-quan': {
    kind: 'Tương tác',
    title: 'Cách đặt quân',
    paras: [
      'Bạn được đặt quân lên bất kỳ giao điểm trống nào — kể cả sát biên, kể cả ở góc. Chỉ có hai ngoại lệ sẽ học ở Cấp 2: không được tự sát và không được lặp lại thế cờ (luật Ko).',
      'Điểm sao trung tâm của bàn 9×9 gọi là tengen, "thiên nguyên". Trên bàn nhỏ, đây là một nước khai cuộc mạnh vì nó nhìn về cả bốn phía.'
    ],
    instruction: 'Đặt quân đen vào điểm sao trung tâm của bàn.',
    why: 'Được đi bất cứ đâu là điều làm người mới choáng ngợp: 81 lựa chọn mỗi nước. Cách thoát khỏi cảm giác đó không phải là học thuộc nước đi, mà là học tiêu chuẩn đánh giá: nước này lấy đất, cứu quân, hay tấn công? Từ Cấp 5 bạn sẽ có bộ tiêu chuẩn cho khai cuộc.',
    stones: {}, answer: [[4, 4]], single: true,
    hints: ['Điểm sao là những điểm được vẽ đậm hơn.', 'Có năm điểm sao; bạn cần điểm ở chính giữa bàn.'],
    okText: 'Đó là tengen — điểm sao trung tâm. Trên bàn 9×9 đây là một trong những nước đầu tiên mạnh nhất.',
    badText: 'Chưa đúng. Điểm sao trung tâm nằm ở chính giữa bàn, nơi giao nhau của đường ngang và đường dọc thứ năm.',
    boardHint: 'Click để đặt quân đen'
  },
  'luot-di': {
    kind: 'Lý thuyết',
    title: 'Lượt đi và quyền bỏ lượt',
    paras: [
      'Hai bên đi lần lượt, mỗi lượt một quân. Đen trước, trắng sau, không có nước đi đôi.',
      'Bạn luôn có quyền bỏ lượt (pass) thay vì đặt quân. Trong ván thật, người ta chỉ bỏ lượt khi mọi nước đi còn lại đều làm mình mất điểm.',
      'Khi cả hai bên bỏ lượt liên tiếp, ván cờ kết thúc và hai bên bắt đầu đếm đất. Không có "chiếu hết" trong cờ vây — ván cờ kết thúc bằng sự đồng thuận rằng không còn gì đáng đi nữa.'
    ],
    why: 'Quyền bỏ lượt là lý do cờ vây có khái niệm sente: nếu nước bạn đi buộc đối phương phải đáp lại, bạn giữ được quyền chủ động và tiếp tục đi trước ở khu vực khác. Toàn bộ Cấp 6 xây trên ý này.',
    stones: { '3,3': 'b', '5,5': 'w', '3,5': 'b', '5,3': 'w' },
    boardHint: 'Bốn nước đầu của một ván 9×9'
  },
  'muc-tieu': {
    kind: 'Tương tác',
    title: 'Mục tiêu của ván cờ',
    paras: [
      'Mục tiêu là vây được nhiều giao điểm trống hơn đối phương. Một vùng trống được coi là đất của bạn khi mọi đường ra khỏi vùng đó đều bị quân bạn chắn.',
      'Góc là nơi dễ vây nhất, vì hai cạnh bàn đã làm sẵn một nửa công việc cho bạn. Ở góc, năm quân có thể vây bốn điểm; ở trung tâm, muốn vây bốn điểm bạn cần tám quân.',
      'Đó là lý do mọi ván cờ vây đều bắt đầu ở góc, rồi lan ra cạnh, và trung tâm là phần được chia sau cùng.'
    ],
    instruction: 'Chọn tất cả các giao điểm trống đang là đất của đen ở góc trên-trái.',
    why: 'Nhiều người mới cố vây trung tâm vì nó trông rộng rãi. Nhưng trung tâm là vùng hở bốn phía và cực khó đóng kín; đến tàn cuộc, cái tưởng là "đất giữa bàn" thường chỉ còn vài điểm. Cảm giác về giá trị góc–cạnh–trung tâm là nền của toàn bộ khai cuộc.',
    stones: { '0,2': 'b', '1,2': 'b', '2,2': 'b', '2,1': 'b', '2,0': 'b' },
    answer: [[0, 0], [0, 1], [1, 0], [1, 1]],
    hints: ['Đất là những điểm trống mà đối phương không thể đi vào sống được.', 'Bức tường đen chắn hết đường ra. Hãy đếm các điểm trống nằm trong góc, phía sau bức tường.'],
    okText: 'Đen vây được 4 điểm ở góc chỉ với 5 quân. Đó là hiệu quả của việc chơi ở góc.',
    badText: 'Chưa đúng. Chỉ tính những điểm trống nằm hoàn toàn phía sau bức tường đen, ở phần góc của bàn.',
    boardHint: 'Click vào các điểm trống'
  },

  /* ---------- CẤP 2 — LUẬT CHƠI ---------- */
  'khi': {
    kind: 'Tương tác',
    title: 'Khí của quân cờ là gì?',
    paras: [
      'Mỗi quân cờ cần có những giao điểm trống ngay bên cạnh để tồn tại. Những giao điểm đó được gọi là khí. Chỉ tính bốn hướng ngang dọc — đường chéo không phải là khí.',
      'Một quân ở giữa bàn có 4 khí. Ở cạnh bàn chỉ còn 3 khí, và ở góc chỉ có 2 khí. Vì vậy quân ở góc yếu hơn quân ở giữa, dù trông thì góc có vẻ an toàn hơn.'
    ],
    instruction: 'Hãy chọn tất cả các khí của quân đen.',
    why: 'Khí là cách cờ vây định nghĩa sự sống. Một quân hay một nhóm quân mất hết khí sẽ bị nhấc khỏi bàn. Mọi nước tấn công đều là cách lấy khí của đối phương, mọi nước phòng thủ đều là cách tạo thêm khí cho mình. Hiểu khí là hiểu gốc của toàn bộ luật cờ vây.',
    stones: { '4,4': 'b' }, answer: [[3, 4], [5, 4], [4, 3], [4, 5]],
    hints: ['Hãy nhìn vào những giao điểm ngay cạnh quân đen.', 'Có bốn hướng: trên, dưới, trái và phải. Đường chéo không tính.'],
    okText: 'Quân đen đang có 4 khí.',
    badText: 'Điểm này không phải là khí của nhóm quân. Hãy thử lại với các giao điểm ngay cạnh quân đen.',
    boardHint: 'Click vào giao điểm'
  },
  'bat-quan': {
    kind: 'Bài tập',
    title: 'Bắt quân — lấy khí cuối cùng',
    paras: [
      'Khi bạn lấy đi khí cuối cùng của một quân đối phương, quân đó bị nhấc khỏi bàn và trở thành tù binh của bạn. Cuối ván, mỗi tù binh trị giá một điểm.',
      'Quân trắng ở giữa bàn dưới đây đã bị vây ba phía. Nó chỉ còn một khí.'
    ],
    instruction: 'Đen đi. Tìm nước bắt quân trắng.',
    why: 'Trạng thái chỉ còn một khí gọi là atari, và đó là tín hiệu quan trọng nhất trên bàn cờ. Trong ván thật trắng sẽ chạy trước khi bị bắt, nên bạn cần đọc trước xem đường chạy đó có thoát được không — nội dung của Cấp 4.',
    stones: { '4,4': 'w', '3,4': 'b', '5,4': 'b', '4,3': 'b' }, answer: [[4, 5]], single: true,
    hints: ['Đếm khí của quân trắng. Nó còn mấy khí?', 'Khí cuối cùng của quân trắng nằm ở phía bên phải.'],
    okText: 'Bạn đã tìm được nước bắt quân. Quân trắng hết khí và bị nhấc khỏi bàn.',
    badText: 'Nước này chưa lấy được khí cuối cùng của quân trắng. Hãy đếm lại khí của nó.',
    boardHint: 'Click để đặt quân đen'
  },
  'nhom-quan': {
    kind: 'Lý thuyết',
    title: 'Nhóm quân và khí chung',
    paras: [
      'Các quân cùng màu nằm liền kề theo đường ngang dọc tạo thành một nhóm. Nhóm là một thực thể duy nhất: nó sống chung và chết chung, và nó dùng khí chung.',
      'Ba quân đen thẳng hàng ở giữa bàn có 8 khí, nhiều hơn nhiều so với ba quân rời rạc phải tự lo lấy 4 khí mỗi quân nhưng dễ bị cắt.',
      'Quân dính nhau theo đường chéo thì không thành nhóm. Chúng chỉ "gần như" nối, và điểm giữa hai quân chéo luôn là điểm yếu mà đối phương có thể cắt vào.'
    ],
    why: 'Toàn bộ chiến đấu trong cờ vây là câu hỏi nhóm nào nối được, nhóm nào bị chia. Nối lại một quân lẻ thường không lấy thêm được đất, nhưng nó biến hai mục tiêu yếu thành một nhóm khoẻ — và đối phương mất đối tượng để tấn công.',
    stones: { '4,3': 'b', '4,4': 'b', '4,5': 'b', '2,6': 'w', '3,7': 'w' },
    marks: [[2, 7], [3, 6]],
    boardHint: 'Ba quân đen là một nhóm; hai quân trắng chưa nối'
  },
  'ko': {
    kind: 'Đọc biến',
    title: 'Luật Ko — không lặp lại thế cờ',
    paras: [
      'Có những hình thế mà hai bên có thể bắt qua bắt lại một quân vô hạn, khiến ván cờ không bao giờ kết thúc. Luật Ko chặn điều đó: bạn không được đi nước tạo lại đúng thế cờ vừa xuất hiện.',
      'Thực tế nghĩa là: sau khi đối phương bắt một quân của bạn trong hình ko, bạn không được bắt lại ngay lập tức. Bạn phải đi một nước ở nơi khác trước.',
      'Nước đi ở nơi khác đó gọi là ko threat — một nước đủ nguy hiểm để buộc đối phương phải đáp lại. Nếu họ đáp, bạn quay lại bắt ko. Nếu họ không đáp, họ đã lấp ko và bạn được cái đang bị đe doạ.'
    ],
    instruction: 'Bấm "Tiến" để xem trình tự: trắng bắt quân đen, và đen bị Ko cấm bắt lại ngay.',
    why: 'Ko là chỗ duy nhất trong luật cờ vây có yếu tố "nợ": bạn phải trả giá ở nơi khác để lấy lại quyền bắt. Vì vậy giá trị một ko không nằm ở bản thân nó, mà ở việc bên nào còn nhiều ko threat hơn.',
    stones: { '3,4': 'b', '4,3': 'b', '5,4': 'b', '3,5': 'w', '4,6': 'w', '5,5': 'w', '4,4': 'b', '4,5': 'w' },
    moves: [
      { color: 'w', r: 4, c: 4, text: 'Trắng bắt quân đen ở điểm ko', coord: 'E5', capture: ['4,4'] },
      { color: 'b', r: 1, c: 6, text: 'Đen phải đi nơi khác trước (ko threat)', coord: 'G8' },
      { color: 'w', r: 1, c: 7, text: 'Trắng đáp lại ko threat', coord: 'H8' },
      { color: 'b', r: 4, c: 5, text: 'Giờ đen mới được bắt lại ko', coord: 'F5', capture: ['4,4'] }
    ],
    boardHint: 'Hình ko ở giữa bàn'
  },
  'diem': {
    kind: 'Tương tác',
    title: 'Điểm được tính như thế nào?',
    paras: [
      'Cuối ván, điểm của mỗi bên gồm: số giao điểm trống mà mình vây được, cộng số tù binh đã bắt. Trắng cộng thêm komi.',
      'Một điểm trống chỉ được tính nếu nó thuộc về một bên rõ ràng. Những điểm nằm giữa hai bức tường của hai bên, không ai vây kín, gọi là dame và không tính cho ai.',
      'Vì vậy hai người chơi ở trình cao thường kết thúc ván với chênh lệch nhỏ: mọi khu vực đã được phân định, chỉ còn tranh nhau vài điểm ở biên giới.'
    ],
    instruction: 'Chọn tất cả các điểm đất của trắng ở góc dưới-phải.',
    why: 'Biết đếm điểm là điều kiện để chơi có kế hoạch. Nếu bạn đang hơn 20 điểm, nước đi đúng là nước an toàn nhất, không phải nước tham nhất. Nếu bạn đang kém 20 điểm, ngược lại: phải tạo chiến đấu. Không đếm được thì mọi lựa chọn đều là cảm tính.',
    stones: { '6,8': 'w', '6,7': 'w', '6,6': 'w', '7,6': 'w', '8,6': 'w' },
    answer: [[7, 7], [7, 8], [8, 7], [8, 8]],
    hints: ['Đất của trắng là vùng trống nằm sau bức tường trắng, phía góc dưới-phải.'],
    okText: 'Trắng có 4 điểm đất ở góc. Cộng với komi, đó là một khởi đầu vững.',
    badText: 'Chưa đúng. Chỉ tính những điểm trống nằm hoàn toàn trong góc, phía sau bức tường trắng.',
    boardHint: 'Click vào các điểm trống'
  },
  'ket-thuc': {
    kind: 'Lý thuyết',
    title: 'Kết thúc ván cờ',
    paras: [
      'Ván cờ kết thúc khi hai bên bỏ lượt liên tiếp. Điều đó xảy ra khi mọi biên giới đã đóng và mọi nước đi còn lại đều làm mình mất điểm.',
      'Sau khi kết thúc, những quân nằm trong đất đối phương mà không thể sống được coi là quân chết và bị nhấc ra như tù binh. Hai bên phải đồng ý về việc nhóm nào chết; nếu không đồng ý, họ chơi tiếp để chứng minh.',
      'Cuối cùng, hai bên lấp các dame, sắp xếp lại quân cho dễ đếm, và so điểm.'
    ],
    why: 'Người mới thường tiếp tục đi khi ván đã xong, và mỗi nước như vậy là tự cho đối phương một điểm. Nhận ra "ván đã hết chỗ đi" là một kỹ năng thực sự: nó đòi hỏi bạn đọc được nhóm nào đã sống, nhóm nào đã chết, và biên giới nào đã đóng kín.',
    stones: { '1,1': 'b', '1,2': 'b', '2,1': 'b', '2,2': 'b', '6,6': 'w', '6,7': 'w', '7,6': 'w', '7,7': 'w', '4,4': 'b', '3,4': 'w' },
    boardHint: 'Hai bên đã phân định xong khu vực'
  },

  /* ---------- CẤP 3 — BẮT QUÂN ---------- */
  'atari': {
    kind: 'Bài tập',
    title: 'Atari — dồn xuống một khí',
    paras: [
      'Atari là trạng thái một quân hoặc một nhóm chỉ còn đúng một khí: nước sau đối phương có thể bắt nó.',
      'Nhóm trắng hai quân dưới đây đang có hai khí, một bên phải và một bên trái. Bạn có thể đưa nó vào atari từ cả hai phía.',
      'Nhưng chọn phía nào không phải chuyện tuỳ ý: hướng bạn đóng sẽ quyết định trắng chạy về đâu, và trắng chạy về đâu quyết định ai được lợi ở khu vực đó.'
    ],
    instruction: 'Đen đi. Đưa nhóm trắng vào atari.',
    why: 'Atari là nước dễ tìm nhất nên cũng là nước bị lạm dụng nhiều nhất. Mỗi lần bạn atari mà đối phương nối lại được, bạn đã tặng họ một quân khoẻ và tự mất một nước. Nguyên tắc thực dụng: chỉ atari khi bạn đọc được kết quả sau đó.',
    stones: { '4,4': 'w', '4,5': 'w', '3,4': 'b', '3,5': 'b', '5,4': 'b', '5,5': 'b' },
    answers: [[[4, 3]], [[4, 6]]], single: true,
    hints: ['Đếm khí của nhóm trắng: nó còn hai khí, nằm ở hai đầu.'],
    okText: 'Nhóm trắng còn đúng một khí — đó là atari. Nước sau đen có thể bắt cả hai quân.',
    badText: 'Nước này chưa đưa nhóm trắng xuống một khí. Hai khí của trắng nằm ở hai đầu hàng ngang.',
    boardHint: 'Click để đặt quân đen'
  },
  'bat-mot-quan': {
    kind: 'Bài tập',
    title: 'Bắt một quân ở biên',
    paras: [
      'Quân ở cạnh bàn chỉ có ba khí, ở góc chỉ có hai. Vì vậy biên và góc là nơi bắt quân dễ nhất.',
      'Quân trắng dưới đây nằm sát cạnh trên và đã bị vây hai phía.'
    ],
    instruction: 'Đen đi. Bắt quân trắng ở biên.',
    why: 'Số khí phụ thuộc vị trí, và đó là lý do "đẩy đối phương về phía biên" là một chiến thuật cơ bản. Bạn không cần bắt được ngay — chỉ cần mỗi nước đẩy làm nhóm đối phương yếu thêm, trong khi bức tường của bạn dày lên.',
    stones: { '0,4': 'w', '0,3': 'b', '0,5': 'b' }, answer: [[1, 4]], single: true,
    hints: ['Quân ở cạnh bàn chỉ có ba khí. Hai khí đã bị chắn.'],
    okText: 'Khí cuối cùng của quân trắng nằm phía dưới. Quân trắng bị bắt.',
    badText: 'Chưa đúng. Quân trắng ở cạnh trên không có khí phía trên bàn — hãy tìm khí còn lại của nó.',
    boardHint: 'Click để đặt quân đen'
  },
  'bat-nhieu-quan': {
    kind: 'Bài tập',
    title: 'Bắt nhiều quân một lúc',
    paras: [
      'Cả nhóm dùng khí chung, nên khi khí cuối cùng của nhóm bị lấy, toàn bộ nhóm rời khỏi bàn cùng lúc — dù nhóm có hai quân hay hai mươi quân.',
      'Nhóm trắng dưới đây gồm hai quân và đang ở atari.'
    ],
    instruction: 'Đen đi. Bắt cả nhóm trắng.',
    why: 'Đây là lý do một nhóm lớn không tự động an toàn. Một nhóm mười quân chỉ còn một khí thì yếu hơn một quân lẻ có bốn khí. Trong chiến đấu, số quân không quan trọng bằng số khí và khả năng tạo mắt.',
    stones: { '4,4': 'w', '4,5': 'w', '3,4': 'b', '3,5': 'b', '5,4': 'b', '5,5': 'b', '4,3': 'b' },
    answer: [[4, 6]], single: true,
    hints: ['Nhóm trắng còn đúng một khí. Nó ở đâu?'],
    okText: 'Hai quân trắng rời bàn cùng lúc. Bạn được 2 tù binh.',
    badText: 'Nước này không phải khí cuối cùng của nhóm trắng. Hãy tìm giao điểm trống duy nhất còn tiếp giáp nhóm đó.',
    boardHint: 'Click để đặt quân đen'
  },
  'noi-quan': {
    kind: 'Tương tác',
    title: 'Nối quân',
    paras: [
      'Hai quân đen bị chia bởi một điểm trống ở giữa. Nếu trắng đi vào đó trước, đen thành hai nhóm lẻ, mỗi nhóm phải tự lo sống.',
      'Nối là nước phòng thủ ít hào nhoáng nhưng thường là nước đúng: nó biến hai điểm yếu thành một nhóm không còn gì để tấn công.'
    ],
    instruction: 'Đen đi. Nối hai quân đen lại thành một nhóm.',
    why: 'Người mới thường bỏ qua nước nối vì nó "không lấy được gì". Nhưng giá trị của nối nằm ở chỗ nó xoá đi mục tiêu tấn công của đối phương. Khi bạn không còn nhóm yếu nào, bạn được tự do đi những nước tham nhất trên bàn.',
    stones: { '4,3': 'b', '4,5': 'b', '3,4': 'w', '5,4': 'w' },
    answer: [[4, 4]], single: true,
    hints: ['Điểm chia hai quân đen nằm ngay giữa chúng.'],
    okText: 'Hai quân đen giờ là một nhóm bốn khí. Trắng không còn điểm cắt.',
    badText: 'Chưa đúng. Hãy tìm giao điểm nằm giữa hai quân đen.',
    boardHint: 'Click để đặt quân đen'
  },
  'cat-quan': {
    kind: 'Bài tập',
    title: 'Cắt quân',
    paras: [
      'Hai quân trắng dính nhau theo đường chéo thì chưa phải là một nhóm. Giữa chúng có hai điểm nối, và nếu một điểm đã bị đen chiếm, điểm còn lại chính là chỗ cắt.',
      'Cắt biến một nhóm thành hai nhóm phải tự lo sống. Một nhóm yếu thì dễ chống; hai nhóm yếu cùng lúc thì thường có một nhóm phải chết.'
    ],
    instruction: 'Đen đi. Cắt đôi hai quân trắng.',
    why: 'Cắt là nước tấn công đắt nhất trong cờ vây vì nó tạo ra hai vấn đề đồng thời cho đối phương. Nhưng cắt cũng để lại một quân đen đơn lẻ giữa vòng vây, nên trước khi cắt phải đọc: quân cắt của mình có đủ khí để sống hay không?',
    stones: { '3,3': 'w', '4,4': 'w', '3,4': 'b', '2,4': 'b', '5,3': 'b' },
    answer: [[4, 3]], single: true,
    hints: ['Hai quân trắng chỉ dính nhau theo đường chéo. Có hai điểm nối chúng.', 'Một điểm nối đã là quân đen. Hãy chiếm điểm còn lại.'],
    okText: 'Đen cắt đôi nhóm trắng. Trắng phải chọn cứu bên nào.',
    badText: 'Nước này chưa chia được hai quân trắng. Hãy tìm điểm còn lại nằm giữa chúng.',
    boardHint: 'Click để đặt quân đen'
  },
  'cuu-quan': {
    kind: 'Luyện tập',
    title: 'Cứu quân đang bị atari',
    paras: [
      'Khi một quân của bạn bị atari, bạn có ba lựa chọn: nối nó với quân khoẻ khác, chạy ra chỗ rộng để lấy thêm khí, hoặc bỏ nó và lấy lợi thế ở nơi khác.',
      'Chạy ra chỗ rộng chỉ đúng khi bạn đọc được rằng đường chạy không bị chặn — nếu không, bạn sẽ mất một quân thành mất năm quân.',
      'Quân đen dưới đây đang bị atari và có một quân đồng minh ở gần.'
    ],
    instruction: 'Đen đi. Cứu quân đang bị atari bằng cách nối nó về phía quân đồng minh.',
    why: 'Câu hỏi đúng khi bị atari không phải "làm sao cứu quân này" mà "quân này có đáng cứu không". Một quân trị giá khoảng một điểm; nếu cứu nó khiến bạn mất sente và đối phương xây được bức tường mạnh, giá phải trả lớn hơn nhiều.',
    stones: { '4,4': 'b', '3,4': 'w', '4,3': 'w', '4,5': 'w', '6,4': 'b' },
    answer: [[5, 4]], single: true,
    hints: ['Quân đen chỉ còn một khí. Khí đó ở đâu?'],
    okText: 'Đen nối xuống, thành nhóm ba quân với nhiều khí. Quân đen không còn bị bắt.',
    badText: 'Nước này không cứu được quân đen. Hãy tìm khí duy nhất còn lại của nó và nối về phía quân đồng minh.',
    boardHint: 'Click để đặt quân đen'
  },

  /* ---------- CẤP 4 — CHIẾN THUẬT ---------- */
  'ladder': {
    kind: 'Đọc biến',
    title: 'Ladder — bậc thang',
    paras: [
      'Khi một quân bị atari cố chạy theo một hướng, đen có thể liên tục atari lại. Chuỗi nước đi tạo thành hình bậc thang chạy về phía biên, nơi trắng hết đường thoát.',
      'Mỗi lần trắng chạy một bước, đen lại đóng một bước. Trắng không bao giờ lấy được khí thứ ba, nên toàn bộ chuỗi quân trắng vẫn ở atari cho tới khi va vào cạnh bàn.'
    ],
    instruction: 'Bấm "Tiến" để xem từng nước. Chú ý: sau mỗi nước của đen, trắng chỉ còn một khí.',
    why: 'Ladder chỉ hiệu quả nếu không có quân trắng nào đón sẵn ở cuối bậc thang. Nếu có, toàn bộ chuỗi bắt quân đổ vỡ và đen mất hàng loạt quân yếu. Vì vậy trước khi đánh ladder, luôn đọc đến hết đường và nhìn xem cuối đường có gì — người ta gọi đó là "đọc ladder".',
    stones: { '2,2': 'w', '2,3': 'b', '1,2': 'b' },
    moves: [
      { color: 'b', r: 3, c: 2, text: 'Đen atari từ dưới', coord: 'C4' },
      { color: 'w', r: 2, c: 1, text: 'Trắng chạy sang trái', coord: 'B3' },
      { color: 'b', r: 3, c: 1, text: 'Đen atari lần nữa', coord: 'B4' },
      { color: 'w', r: 2, c: 0, text: 'Trắng chạy tiếp', coord: 'A3' },
      { color: 'b', r: 3, c: 0, text: 'Đen bịt biên — trắng hết đường', coord: 'A4' }
    ],
    boardHint: 'Bậc thang chạy về phía biên trái'
  },
  'net': {
    kind: 'Đọc biến',
    title: 'Net — vây lỏng thay vì đuổi sát',
    paras: [
      'Net (geta) là cách bắt quân không cần atari. Thay vì áp sát, bạn đặt quân ở khoảng cách một bước chéo, chặn trước mọi đường chạy.',
      'Quân trắng vẫn còn hai khí và trông như tự do, nhưng mỗi hướng chạy đều dẫn vào một quân đen đã chờ sẵn.',
      'Net an toàn hơn ladder vì kết quả không phụ thuộc vào việc có quân đón ở xa hay không.'
    ],
    instruction: 'Bấm "Tiến" để xem net hoạt động: đen vây lỏng, trắng chạy và vẫn bị bắt.',
    why: 'Người mới thích atari vì nó cho cảm giác đang tấn công. Nhưng atari giục đối phương chạy, và mỗi quân họ chạy thêm lại phá vỡ khu vực của bạn. Net giữ trắng bất động ở chỗ cũ, còn bạn thì thu được cả một bức tường ngoài — lợi ích thật nằm ở đó.',
    stones: { '4,4': 'w', '3,4': 'b', '4,3': 'b' },
    moves: [
      { color: 'b', r: 5, c: 5, text: 'Đen vây lỏng bằng nước chéo — đó là net', coord: 'F4' },
      { color: 'w', r: 5, c: 4, text: 'Trắng cố chạy xuống', coord: 'E4' },
      { color: 'b', r: 6, c: 4, text: 'Đen chặn ngay trước mặt', coord: 'E3' },
      { color: 'w', r: 4, c: 5, text: 'Trắng thử hướng còn lại', coord: 'F5' },
      { color: 'b', r: 4, c: 6, text: 'Đen bịt — mọi đường chạy đã đóng', coord: 'G5' }
    ],
    boardHint: 'Vây lỏng, không áp sát'
  },
  'snapback': {
    kind: 'Đọc biến',
    title: 'Snapback — cho một, lấy nhiều',
    paras: [
      'Snapback là thế mà bạn cố tình đưa một quân vào chỗ bị bắt. Đối phương ăn quân đó, và ngay sau khi ăn, nhóm của họ chỉ còn một khí — bạn bắt lại toàn bộ.',
      'Nhìn từ ngoài, nước đi mở màn của snapback trông như một sai lầm rõ ràng. Đó chính là lý do nó hiệu quả.'
    ],
    instruction: 'Bấm "Tiến" để xem đen hy sinh một quân rồi bắt lại cả nhóm trắng.',
    why: 'Snapback dạy một điều quan trọng: hình dạng quan trọng hơn số quân. Ba quân trắng ở đây không chết vì thiếu quân, mà vì khoảng trống bên trong chúng chỉ đủ cho một mắt giả. Từ đây đến bài "Hai mắt" chỉ còn một bước.',
    stones: { '1,1': 'w', '1,2': 'w', '2,2': 'w', '0,1': 'b', '0,2': 'b', '0,3': 'b', '1,3': 'b', '2,3': 'b', '3,2': 'b', '2,1': 'b', '3,1': 'b' },
    moves: [
      { color: 'b', r: 1, c: 0, text: 'Đen đặt quân vào chỗ tưởng như tự sát', coord: 'A8' },
      { color: 'w', r: 0, c: 0, text: 'Trắng ăn quân đen', coord: 'A9', capture: ['1,0'] },
      { color: 'b', r: 1, c: 0, text: 'Đen đặt lại — nhóm trắng hết khí, cả nhóm bị bắt', coord: 'A8', capture: ['0,0', '1,1', '1,2', '2,2'] }
    ],
    boardHint: 'Góc trên-trái'
  },
  'throw-in': {
    kind: 'Đọc biến',
    title: 'Throw-in — phá mắt bằng một quân hy sinh',
    paras: [
      'Throw-in là nước ném một quân vào giữa khoảng trống của đối phương, biết chắc quân đó sẽ bị ăn. Mục đích không phải để sống, mà để làm hỏng hình mắt.',
      'Sau khi đối phương ăn quân hy sinh, khoảng trống của họ đổi hình: từ hai mắt tiềm năng thành một mắt duy nhất. Và một mắt thì không đủ để sống.'
    ],
    instruction: 'Bấm "Tiến" để xem quân hy sinh phá vỡ hình mắt của trắng.',
    why: 'Throw-in là ví dụ rõ nhất cho khái niệm hy sinh trong cờ vây. Một quân đổi lấy cả một nhóm là giao dịch tốt nhất bạn có thể có. Muốn thấy được nước này, bạn phải nhìn khoảng trống bên trong nhóm đối phương như một hình, không phải như những điểm rời rạc.',
    stones: { '0,3': 'b', '1,3': 'b', '2,3': 'b', '2,2': 'b', '2,1': 'b', '2,0': 'b', '0,2': 'w', '1,2': 'w', '1,1': 'w', '1,0': 'w' },
    moves: [
      { color: 'b', r: 0, c: 1, text: 'Đen ném một quân vào giữa khoảng trống trắng', coord: 'B9' },
      { color: 'w', r: 0, c: 0, text: 'Trắng buộc phải ăn quân hy sinh', coord: 'A9', capture: ['0,1'] },
      { color: 'b', r: 0, c: 1, text: 'Đen đặt lại — trắng chỉ còn một mắt và chết', coord: 'B9' }
    ],
    boardHint: 'Góc trên-trái'
  },
  'song-chet': {
    kind: 'Bài tập',
    title: 'Sống và chết',
    paras: [
      'Một nhóm quân sống khi nó có hai mắt — hai khoảng trống riêng biệt mà đối phương không thể lấp cả hai. Không có hai mắt, nhóm đó sớm muộn cũng chết.',
      'Nhóm trắng dưới đây có ba điểm trống thẳng hàng bên trong. Ba điểm thẳng hàng là hình trung gian: bên nào đi trước ở điểm giữa sẽ quyết định nhóm này sống hay chết.'
    ],
    instruction: 'Đen đi. Tìm nước giết nhóm trắng.',
    why: 'Điểm giữa của một khoảng trống gọi là điểm sinh tử (vital point). Nếu trắng đi trước ở đó, ba điểm chia thành hai mắt và nhóm sống. Nếu đen đi trước ở đó, khoảng trống bị chia thành hai nửa mà không nửa nào thành mắt hoàn chỉnh. Cùng một điểm, hai kết quả trái ngược — đó là lý do bài tập sinh tử là phần luyện tập giá trị nhất trong cờ vây.',
    stones: { '1,0': 'w', '1,1': 'w', '1,2': 'w', '1,3': 'w', '0,3': 'w', '2,0': 'b', '2,1': 'b', '2,2': 'b', '2,3': 'b', '3,3': 'b', '0,4': 'b', '1,4': 'b' },
    answer: [[0, 1]], single: true,
    hints: ['Khoảng trống của trắng gồm ba điểm thẳng hàng ở cạnh trên.', 'Hãy đi vào điểm giữa của ba điểm đó.'],
    okText: 'Đen chiếm điểm sinh tử. Trắng không còn cách nào tạo hai mắt — cả nhóm chết.',
    badText: 'Nước này để trắng tạo được hai mắt. Điểm quyết định là điểm ở giữa khoảng trống ba điểm.',
    boardHint: 'Nhóm trắng ở cạnh trên'
  },
  'hai-mat': {
    kind: 'Bài tập',
    title: 'Hai mắt — điều kiện để sống',
    paras: [
      'Mắt là một khoảng trống được nhóm của bạn vây kín. Đối phương không thể đặt quân vào đó, vì quân đó sẽ không có khí.',
      'Một mắt không đủ: đối phương lấp dần khí ngoài, và cuối cùng lấp nốt mắt duy nhất. Hai mắt thì an toàn tuyệt đối — muốn lấp mắt này họ phải tự sát, và mắt kia vẫn còn.',
      'Nhóm đen dưới đây có ba điểm trống thẳng hàng và đang ở lượt đi.'
    ],
    instruction: 'Đen đi. Tạo hai mắt để nhóm quân sống.',
    why: '"Hai mắt là sống" là định lý duy nhất trong cờ vây mà bạn có thể áp dụng mù quáng. Nó đúng ở mọi trình độ, mọi góc bàn, mọi thời điểm. Toàn bộ Cấp 7 về sinh tử chỉ là các cách khác nhau để hỏi: nhóm này có tạo được hai mắt hay không?',
    stones: { '1,0': 'b', '1,1': 'b', '1,2': 'b', '1,3': 'b', '0,3': 'b', '2,0': 'w', '2,1': 'w', '2,2': 'w', '2,3': 'w', '3,3': 'w', '0,4': 'w', '1,4': 'w' },
    answer: [[0, 1]], single: true,
    hints: ['Bạn có ba điểm trống thẳng hàng ở cạnh trên.', 'Đi vào điểm giữa để chia ba điểm thành hai mắt riêng biệt.'],
    okText: 'Ba điểm giờ thành hai mắt riêng biệt. Nhóm đen sống tuyệt đối — trắng không thể làm gì được nữa.',
    badText: 'Nước này chỉ để lại một mắt lớn. Hãy đi vào điểm giữa của khoảng trống ba điểm.',
    boardHint: 'Nhóm đen ở cạnh trên'
  },

  /* ---------- CẤP 5 — KHAI CUỘC ---------- */
  'goc': {
    kind: 'Lý thuyết',
    title: 'Vì sao khai cuộc bắt đầu ở góc',
    paras: [
      'Góc là nơi vây đất rẻ nhất, vì hai cạnh bàn đã làm sẵn hai bức tường cho bạn. Ở góc, sáu quân có thể vây khoảng chín điểm; ở trung tâm, sáu quân gần như không vây được gì.',
      'Trình tự khai cuộc chuẩn của mọi ván cờ vây vì thế luôn là: góc trước, cạnh sau, trung tâm sau cùng.',
      'Trên bàn 19×19, bốn nước đầu của hai bên hầu như luôn nằm ở bốn góc.'
    ],
    why: 'Có một cách nhớ đơn giản: đất cần tường, và cạnh bàn là bức tường miễn phí. Ai dùng nhiều tường miễn phí hơn thì hiệu suất mỗi nước đi cao hơn. Đây là toàn bộ logic đằng sau câu "góc, cạnh, trung tâm".',
    size: 13,
    stones: { '3,3': 'b', '3,9': 'w', '9,3': 'w', '9,9': 'b' },
    boardHint: 'Bàn 13×13 — bốn nước đầu ở bốn góc'
  },
  'canh': {
    kind: 'Lý thuyết',
    title: 'Cạnh — mở rộng từ góc',
    paras: [
      'Sau khi chiếm góc, bước tiếp theo là mở rộng dọc theo cạnh. Một quân ở góc kết hợp với một quân trên cạnh tạo thành khung có thể phát triển thành đất thật.',
      'Khoảng cách mở rộng thường là ba hoặc bốn đường: đủ xa để chiếm nhiều đất, đủ gần để đối phương không xen vào giữa mà sống được.',
      'Đường thứ ba và thứ tư từ biên là hai đường quan trọng nhất trên cạnh. Đường ba nghiêng về lấy đất chắc, đường bốn nghiêng về ảnh hưởng ra trung tâm.'
    ],
    why: 'Chọn đường ba hay đường bốn là quyết định chiến lược lặp lại suốt ván. Đường ba cho bạn đất ngay nhưng ít ảnh hưởng; đường bốn cho ảnh hưởng nhưng đối phương có thể bò vào bên dưới. Không có lựa chọn nào đúng tuyệt đối — nó phụ thuộc vào phần còn lại của bàn cờ.',
    size: 13,
    stones: { '3,3': 'b', '3,7': 'b', '9,9': 'w', '9,5': 'w' },
    boardHint: 'Mở rộng bốn đường dọc theo cạnh'
  },
  'trung-tam': {
    kind: 'Lý thuyết',
    title: 'Trung tâm — nơi khó vây nhất',
    paras: [
      'Trung tâm hở bốn phía, nên vây đất ở đó tốn gấp đôi số quân so với ở góc. Người mới thường ngạc nhiên khi thấy khoảng giữa bàn trông rộng mênh mông lại chỉ cho vài điểm khi đếm.',
      'Nhưng trung tâm không vô giá trị: quân ở trung tâm nhìn ra mọi khu vực, hỗ trợ mọi cuộc chiến, và biến những nhóm rời rạc thành một khối liền.',
      'Cách dùng trung tâm đúng thường không phải là vây nó, mà là dùng nó để tấn công và ép đối phương phải sống nhỏ ở biên.'
    ],
    why: 'Câu nói cũ trong cờ vây: đất ở trung tâm là phần thưởng, không phải mục tiêu. Nếu bạn xây tường hướng ra giữa bàn, hãy dùng bức tường đó để tấn công. Đất trung tâm sẽ tự đến như hệ quả của các cuộc tấn công thành công.',
    size: 13,
    stones: { '3,3': 'b', '9,3': 'b', '6,6': 'b', '3,9': 'w', '9,9': 'w' },
    boardHint: 'Quân trung tâm nhìn về mọi phía'
  },
  's44': {
    kind: 'Tương tác',
    title: 'Điểm 4-4 (hoshi)',
    paras: [
      'Điểm 4-4 nằm ở giao của đường thứ tư từ hai cạnh — chính là điểm sao ở góc. Đây là nước khai cuộc phổ biến nhất hiện nay.',
      'Đặc điểm của 4-4: nó không đảm bảo giữ được góc, nhưng đổi lại có ảnh hưởng rất mạnh ra cả hai cạnh và trung tâm. Đối phương có thể xâm nhập vào 3-3 ở góc và sống nhỏ, còn bạn thu được bức tường ngoài.',
      'Vì cân bằng giữa tốc độ và ảnh hưởng, 4-4 phù hợp với người mới hơn mọi điểm khai cuộc khác.'
    ],
    instruction: 'Đặt quân đen vào điểm 4-4 của góc trên-phải.',
    why: '4-4 là lựa chọn "thiên về ảnh hưởng". Nó nói với đối phương: tôi không giữ chặt góc này, nhưng nếu anh vào lấy nó, tôi sẽ dùng bức tường ngoài để chi phối cả nửa bàn. Hiểu được đánh đổi đó là hiểu tinh thần của khai cuộc hiện đại.',
    size: 13,
    stones: {}, answer: [[3, 9]], single: true,
    hints: ['Đếm bốn đường từ cạnh trên và bốn đường từ cạnh phải.', 'Điểm đó chính là điểm sao ở góc trên-phải.'],
    okText: 'Đó là điểm 4-4 — hoshi. Nước khai cuộc phổ biến nhất trong cờ vây hiện đại.',
    badText: 'Chưa đúng. Điểm 4-4 là giao của đường thứ tư tính từ cạnh trên và đường thứ tư tính từ cạnh phải.',
    boardHint: 'Bàn 13×13 — click vào góc trên-phải'
  },
  's34': {
    kind: 'Lý thuyết',
    title: 'Điểm 3-4 (komoku)',
    paras: [
      'Điểm 3-4 lệch về một cạnh: đường ba theo một hướng, đường bốn theo hướng kia. Nó nhấn mạnh một cạnh hơn cạnh còn lại.',
      'So với 4-4, điểm 3-4 giữ góc chắc hơn nhưng ảnh hưởng ra ngoài kém đối xứng. Nó cũng tạo ra nhiều joseki phức tạp hơn — trong hàng trăm năm, komoku là nước khai cuộc chuẩn mực.',
      'Sau 3-4, nước tiếp theo ở góc gọi là "đóng góc" và biến khu vực đó thành đất gần như chắc chắn.'
    ],
    why: 'Chọn 3-4 nghĩa là bạn có một hướng phát triển ưu tiên. Điều đó hữu ích khi phần bàn cờ đó đã có quân của bạn: hai khu vực yếu kết hợp thành một khu vực mạnh. Khai cuộc tốt luôn là chuyện phối hợp giữa các góc, không phải chọn điểm đẹp một cách rời rạc.',
    size: 13,
    stones: { '3,2': 'b', '2,10': 'w' },
    marks: [[3, 2]],
    boardHint: 'Đen ở 3-4, trắng ở 3-3'
  },
  's33': {
    kind: 'Tương tác',
    title: 'Điểm 3-3 (sansan)',
    paras: [
      'Điểm 3-3 là giao của đường thứ ba từ hai cạnh. Đi 3-3 nghĩa là bạn lấy góc ngay và gần như không thể bị lấy lại.',
      'Đổi lại, quân ở 3-3 rất thấp: nó hầu như không có ảnh hưởng ra trung tâm. Đối phương sẽ xây tường bao quanh và chiếm phần còn lại của bàn.',
      '3-3 cũng là điểm xâm nhập chuẩn khi đối phương có quân ở 4-4 — bạn vào góc sống nhỏ, họ lấy bức tường ngoài.'
    ],
    instruction: 'Đặt quân đen vào điểm 3-3 của góc dưới-trái.',
    why: 'Đây là giao dịch cốt lõi của khai cuộc: đất chắc bây giờ, hay ảnh hưởng cho về sau. Không có câu trả lời phổ quát, nhưng có một nguyên tắc thực dụng: nếu đối phương đã có nhiều tường hướng ra trung tâm, đừng cho họ thêm — đừng vào 3-3 nữa.',
    size: 13,
    stones: {}, answer: [[10, 2]], single: true,
    hints: ['Đếm ba đường từ cạnh dưới và ba đường từ cạnh trái.'],
    okText: 'Đó là điểm 3-3 — sansan. Góc này giờ gần như chắc chắn là đất của đen.',
    badText: 'Chưa đúng. Điểm 3-3 là giao của đường thứ ba tính từ cạnh dưới và đường thứ ba tính từ cạnh trái.',
    boardHint: 'Bàn 13×13 — click vào góc dưới-trái'
  },
  'extension': {
    kind: 'Lý thuyết',
    title: 'Extension — mở rộng đúng khoảng cách',
    paras: [
      'Extension là nước mở rộng từ nhóm quân của mình dọc theo cạnh. Khoảng cách quyết định chất lượng nước đi: quá gần thì chậm, quá xa thì bị xen vào.',
      'Quy tắc thực dụng: từ một bức tường cao n quân, bạn có thể mở rộng n+1 đường. Tường hai quân mở rộng ba đường, tường ba quân mở rộng bốn đường.',
      'Extension vừa là nước lấy đất, vừa là nước củng cố: nhóm quân sau khi mở rộng có nhiều chỗ để tạo mắt hơn, nên khó bị tấn công hơn.'
    ],
    why: 'Extension là nước đi thường xuyên nhất trong khai cuộc mà người mới hay bỏ qua, vì nó không "làm gì" cả. Nhưng nó là nước đi hai mục đích: vừa mở đất, vừa làm nhóm mình an toàn. Trong cờ vây, nước đi hai mục đích luôn tốt hơn nước đi một mục đích.',
    size: 13,
    stones: { '9,3': 'b', '9,6': 'b', '3,9': 'w', '3,6': 'w' },
    marks: [[9, 6], [3, 6]],
    boardHint: 'Mở rộng ba đường từ quân ở góc'
  },
  'approach': {
    kind: 'Đọc biến',
    title: 'Approach — áp sát góc đối phương',
    paras: [
      'Khi đối phương đã chiếm một góc, bạn không để họ tự do đóng nó. Nước áp sát gọi là approach (kakari): đặt quân gần quân góc của họ để ngăn nó phát triển.',
      'Approach thấp (đường ba) nghiêng về lấy đất trên cạnh. Approach cao (đường bốn) nghiêng về ảnh hưởng ra trung tâm.',
      'Sau approach, hai bên thường đi vào một trình tự đã được nghiên cứu sẵn — đó là joseki, chủ đề của Cấp 7.'
    ],
    instruction: 'Bấm "Tiến" để xem trình tự approach quen thuộc ở góc.',
    why: 'Timing của approach quan trọng hơn hình dạng của nó. Nếu bạn approach trước khi tự lo xong nhóm yếu của mình, đối phương sẽ đáp lại bằng cách tấn công nhóm yếu đó — và bạn phải chạy trong khi họ vừa phòng vừa thu lợi.',
    size: 13,
    stones: { '3,9': 'w' },
    moves: [
      { color: 'b', r: 3, c: 6, text: 'Đen approach thấp từ bên trái', coord: 'G10' },
      { color: 'w', r: 5, c: 9, text: 'Trắng mở rộng xuống dưới', coord: 'J8' },
      { color: 'b', r: 3, c: 3, text: 'Đen chiếm góc còn lại — khai cuộc cân bằng', coord: 'D10' }
    ],
    boardHint: 'Bàn 13×13 — góc trên-phải'
  },
  'fuseki': {
    kind: 'Lý thuyết',
    title: 'Fuseki — toàn bộ khai cuộc',
    paras: [
      'Fuseki là giai đoạn khai cuộc xét trên toàn bàn: các bên chia nhau góc, mở rộng ra cạnh, và dựng khung ảnh hưởng cho trung cuộc.',
      'Nguyên tắc chọn nước trong fuseki, theo thứ tự: (1) tự lo nhóm yếu của mình, (2) tấn công nhóm yếu của đối phương, (3) đi vào khu vực rộng nhất còn lại.',
      'Fuseki không có nước "đúng duy nhất". Nó chỉ có nước cân bằng và nước mất cân bằng — và cân bằng ở đây nghĩa là quân của bạn phối hợp được với nhau.'
    ],
    why: 'Người mới thường muốn học fuseki như học thuộc công thức. Cách hiệu quả hơn: sau mỗi ván, nhìn lại bàn cờ ở nước thứ hai mươi và tự hỏi khu vực nào của mình mỏng nhất. Câu trả lời cho câu hỏi đó chính là nước fuseki mà bạn đã bỏ sót.',
    size: 13,
    stones: { '3,3': 'b', '9,9': 'b', '3,9': 'w', '9,3': 'w', '3,6': 'b', '9,6': 'w', '6,3': 'w', '6,9': 'b' },
    boardHint: 'Một fuseki cân bằng trên bàn 13×13'
  },

  /* ---------- CẤP 6 — TRUNG CUỘC ---------- */
  'nhom-yeu': {
    kind: 'Tương tác',
    title: 'Nhận ra nhóm yếu',
    paras: [
      'Nhóm yếu là nhóm chưa có hai mắt và cũng chưa nối được về nhóm khoẻ. Cả trung cuộc quay quanh các nhóm yếu: của bạn và của đối phương.',
      'Ba dấu hiệu của một nhóm yếu: ít khí, không có chỗ tạo mắt, và bị quân đối phương bao quanh nhiều hơn quân đồng minh.',
      'Trên bàn dưới đây, trắng có hai nhóm. Một nhóm đã nối về khu vực có bạn, nhóm còn lại nằm giữa quân đen.'
    ],
    instruction: 'Chọn cả hai quân của nhóm trắng đang yếu.',
    why: 'Nguyên tắc đầu tiên của trung cuộc: đừng bao giờ có hai nhóm yếu cùng lúc. Nếu bạn có, đối phương sẽ đi những nước tấn công cả hai và bạn không thể cứu đủ. Vì vậy trước khi tấn công, hãy đếm lại: mình đang có mấy nhóm yếu?',
    stones: { '4,2': 'w', '4,3': 'w', '3,2': 'b', '3,3': 'b', '5,2': 'b', '5,3': 'b', '4,1': 'b', '4,4': 'b', '7,7': 'w', '7,6': 'w', '8,7': 'w' },
    answer: [[4, 2], [4, 3]],
    hints: ['Một nhóm trắng bị quân đen bao quanh hoàn toàn; nhóm còn lại nằm trong góc, có chỗ để sống.'],
    okText: 'Đúng. Nhóm trắng giữa bàn không có mắt và bị vây kín — đó là mục tiêu tấn công của đen.',
    badText: 'Chưa đúng. Hãy chọn nhóm bị quân đen bao quanh, không phải nhóm đang ở góc dưới-phải.',
    boardHint: 'Click vào các quân trắng'
  },
  'tan-cong': {
    kind: 'Lý thuyết',
    title: 'Tấn công để thu lợi, không phải để bắt',
    paras: [
      'Tấn công một nhóm không có nghĩa là cố bắt nó. Phần lớn các cuộc tấn công thành công kết thúc bằng việc đối phương sống — nhưng sống nhỏ, trong khi bạn thu được đất và bức tường ở bên ngoài.',
      'Nước tấn công tốt là nước ép nhóm đối phương chạy về phía bức tường của bạn, và mỗi nước họ chạy lại giúp bạn đóng thêm một khu vực.',
      'Ngược lại, nước tấn công tồi là nước ép họ chạy về phía đất của họ — bạn tấn công mà họ càng chạy càng mạnh.'
    ],
    why: 'Đây là bước chuyển tư duy lớn nhất từ người mới sang người biết chơi. Bạn ngừng hỏi "làm sao bắt nhóm này" và bắt đầu hỏi "tấn công nhóm này thì mình được gì". Câu hỏi thứ hai luôn có câu trả lời, kể cả khi nhóm kia sống.',
    stones: { '4,2': 'w', '4,3': 'w', '2,2': 'b', '2,4': 'b', '6,2': 'b', '6,4': 'b', '4,6': 'b' },
    marks: [[4, 4]],
    boardHint: 'Ép trắng chạy về phía tường đen'
  },
  'sente': {
    kind: 'Lý thuyết',
    title: 'Sente — giữ quyền chủ động',
    paras: [
      'Sente là khi nước đi của bạn buộc đối phương phải đáp lại. Bạn giữ được quyền chủ động: sau khi họ đáp, bạn lại được đi trước ở khu vực khác.',
      'Một nước sente có giá trị lớn hơn nhiều so với nước cùng kích thước nhưng gote. Người ta nói: nước sente là nước miễn phí.',
      'Cách tạo sente đơn giản nhất là đe doạ một nhóm yếu, hoặc đe doạ một khu vực đất lớn. Đối phương buộc phải trả lời vì không trả lời thì mất nhiều hơn.'
    ],
    why: 'Cờ vây ở trình độ cao là cuộc tranh giành sente, không phải tranh giành đất trực tiếp. Bên giữ sente được chọn nơi diễn ra trận đánh tiếp theo, và ai chọn được chiến trường thì thường thắng ở đó. Đây là lý do người mạnh có thể thắng dù đếm đất từng khu vực đều không hơn nhiều.',
    stones: { '2,2': 'b', '2,3': 'b', '1,4': 'w', '2,5': 'w', '6,6': 'w', '6,5': 'b' },
    marks: [[1, 3]],
    boardHint: 'Nước đe doạ buộc trắng phải đáp'
  },
  'gote': {
    kind: 'Lý thuyết',
    title: 'Gote — khi nào chấp nhận mất chủ động',
    paras: [
      'Gote là nước đi mà đối phương không cần đáp lại. Sau nước gote, họ được tự do đi nơi khác.',
      'Gote không phải nước tồi. Nhiều nước phòng thủ quan trọng nhất trong cờ vây đều là gote: nối quân, tạo mắt, đóng biên giới. Vấn đề chỉ là bạn có biết mình đang đi gote hay không.',
      'Nguyên tắc thứ tự: đi hết các nước sente trước, rồi mới đi nước gote lớn nhất. Đi ngược lại là cách mất điểm phổ biến nhất trong tàn cuộc.'
    ],
    why: 'Khi bạn đi gote, bạn đã "trả tiền" cho sự an toàn. Điều đó hợp lý nếu bạn đang dẫn điểm: an toàn quan trọng hơn tham. Người dẫn 20 điểm nên đi gote để đóng ván; người kém 20 điểm phải tìm sente để tạo biến — cùng một thế cờ, hai chiến lược trái ngược.',
    stones: { '3,3': 'b', '3,4': 'b', '4,4': 'b', '4,3': 'w', '5,4': 'w', '5,5': 'w' },
    marks: [[4, 5]],
    boardHint: 'Nước nối là gote nhưng cần thiết'
  },
  'thickness': {
    kind: 'Lý thuyết',
    title: 'Thickness — quân dày',
    paras: [
      'Một nhóm dày là nhóm không còn điểm yếu: không có chỗ cắt, không có nhóm nào cần cứu, không sợ bị tấn công. Nhóm dày không tạo ra đất trực tiếp, nhưng nó làm mọi thứ quanh nó mạnh lên.',
      'Ngược lại là quân mỏng: trông rộng, chiếm nhiều diện tích, nhưng đầy chỗ hở để đối phương xâm nhập.',
      'Giá trị thực của thickness là bạn được phép chơi mạnh tay. Khi lưng bạn vững, mọi cuộc chiến gần đó bạn đều có lợi thế.'
    ],
    why: 'Người mới đánh giá quá cao đất và quá thấp thickness, vì đất thì đếm được còn thickness thì không. Cách kiểm tra thực tế: nếu đối phương đi một nước vào giữa khu vực của bạn, bạn có sợ không? Nếu không sợ, đó là thickness.',
    stones: { '3,2': 'b', '4,2': 'b', '5,2': 'b', '3,3': 'b', '5,3': 'b', '2,6': 'w', '4,6': 'w', '6,6': 'w' },
    boardHint: 'Bức tường đen dày; quân trắng mỏng'
  },
  'influence': {
    kind: 'Lý thuyết',
    title: 'Influence — ảnh hưởng',
    paras: [
      'Ảnh hưởng là phần bàn cờ mà quân của bạn "nhìn thấy", dù chưa vây kín. Một quân ở đường bốn có ảnh hưởng ra trung tâm; một quân ở đường hai gần như không có ảnh hưởng.',
      'Ảnh hưởng biến thành đất chỉ khi bạn đóng biên giới, và biên giới chỉ đóng được nếu đối phương không xâm nhập thành công. Vì vậy ảnh hưởng là đất tiềm năng, không phải đất.',
      'Trong trung cuộc, câu hỏi thực tế là: khu vực ảnh hưởng của mình có chỗ nào đối phương vào sống được không?'
    ],
    why: 'Nhầm ảnh hưởng với đất là lỗi làm người mới thua những ván mà họ tưởng đang dẫn xa. Cách sửa: khi đếm, chỉ tính những khu vực bạn dám khẳng định đối phương không thể sống bên trong. Phần còn lại tính một nửa, hoặc không tính.',
    stones: { '4,4': 'b', '2,2': 'b', '6,2': 'b', '2,6': 'w', '6,6': 'w' },
    boardHint: 'Ba quân đen kiểm soát nửa bàn bên trái'
  },
  'territory': {
    kind: 'Tương tác',
    title: 'Territory — đất chắc chắn',
    paras: [
      'Đất chắc chắn là vùng trống mà đối phương không thể đi vào và sống. Cách kiểm tra duy nhất đáng tin: thử tưởng tượng đối phương đặt quân vào giữa vùng đó — nhóm ấy có tạo được hai mắt không?',
      'Đất ở góc là loại đất chắc nhất, vì không gian bị giới hạn bởi hai cạnh bàn và đối phương không có chỗ để tạo hình sống.',
      'Bàn dưới đây có một khu vực đất chắc của đen ở góc trên-trái.'
    ],
    instruction: 'Chọn tất cả các điểm đất chắc của đen ở góc trên-trái.',
    why: 'Đếm đất là kỹ năng phân biệt người chơi 10 kyu với người chơi 5 kyu — không phải kỹ thuật chiến đấu. Người biết đếm chọn được đúng chiến lược cho từng thế cờ; người không đếm chỉ phản ứng theo cảm giác và thường tham đúng lúc nên an toàn, an toàn đúng lúc nên tham.',
    stones: { '0,3': 'b', '1,3': 'b', '2,3': 'b', '3,3': 'b', '3,2': 'b', '3,1': 'b', '3,0': 'b', '6,6': 'w', '6,7': 'w', '7,6': 'w' },
    answer: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]],
    hints: ['Bức tường đen chạy từ cạnh trên xuống rồi sang cạnh trái.', 'Đếm toàn bộ vùng trống 3×3 phía sau bức tường.'],
    okText: 'Đen có 9 điểm đất chắc ở góc. Trắng không thể vào đó sống được.',
    badText: 'Chưa đúng. Chỉ tính các điểm trống nằm hoàn toàn phía sau bức tường đen ở góc trên-trái.',
    boardHint: 'Click vào các điểm trống'
  },
  'moyo': {
    kind: 'Lý thuyết',
    title: 'Moyo — khung đất',
    paras: [
      'Moyo là khung đất còn hở: một vùng rộng mà bạn đã bao quanh bằng ảnh hưởng nhưng chưa đóng kín. Nó có thể biến thành đất lớn, hoặc thành không gì cả.',
      'Đối phương có hai lựa chọn trước một moyo lớn: xâm nhập vào giữa để tạo nhóm sống, hoặc bò dọc biên để làm nó nhỏ dần.',
      'Người xây moyo phải quyết định: đóng nó lại thành đất chắc nhỏ hơn, hay để hở và dùng nó để bắt quân xâm nhập.'
    ],
    why: 'Moyo là nơi cờ vây trở nên khó đánh giá nhất, vì giá trị của nó phụ thuộc vào việc ai đi trước. Nguyên tắc thực dụng: một moyo có hai chỗ hở lớn thì gần như không phải đất. Đóng một trong hai chỗ đó thường là nước đi lớn nhất trên bàn.',
    stones: { '2,2': 'b', '2,4': 'b', '2,6': 'b', '4,2': 'b', '4,6': 'b', '6,6': 'w', '7,7': 'w' },
    marks: [[4, 4]],
    boardHint: 'Khung đất lớn của đen còn hở ở giữa'
  },

  /* ---------- CẤP 7 — NÂNG CAO ---------- */
  'joseki': {
    kind: 'Đọc biến',
    title: 'Joseki — trình tự đã được nghiên cứu',
    paras: [
      'Joseki là những chuỗi nước đi ở góc mà cả hai bên đều được coi là chơi hợp lý và kết quả cân bằng. Chúng được tích luỹ qua hàng trăm năm ván cờ chuyên nghiệp.',
      'Joseki không phải luật. Nó là kết quả cân bằng trong điều kiện góc đó độc lập với phần còn lại của bàn. Khi phần còn lại của bàn thay đổi, joseki "đúng" cũng thay đổi.',
      'Vì vậy học joseki mà không hiểu lý do từng nước là cách nhanh nhất để chơi tệ hơn: bạn sẽ đi đúng trình tự vào sai thế cờ.'
    ],
    instruction: 'Bấm "Tiến" để xem một joseki cơ bản ở góc 4-4.',
    why: 'Có một lời khuyên cổ điển: "học joseki mất hai cấp". Ý là nếu bạn học thuộc mà không hiểu, sức chơi giảm. Cách dùng joseki đúng là học một vài joseki thật kỹ — biết mỗi nước đang đáp lại điều gì, và biết khi nào lệch khỏi nó.',
    size: 13,
    stones: { '3,9': 'b' },
    moves: [
      { color: 'w', r: 5, c: 9, text: 'Trắng approach thấp', coord: 'J8' },
      { color: 'b', r: 5, c: 7, text: 'Đen kẹp từ bên trái', coord: 'H8' },
      { color: 'w', r: 3, c: 11, text: 'Trắng vào góc lấy đất', coord: 'L10' },
      { color: 'b', r: 2, c: 10, text: 'Đen chắn phía trên', coord: 'K11' },
      { color: 'w', r: 4, c: 11, text: 'Trắng sống nhỏ ở góc, đen được bức tường ngoài', coord: 'L9' }
    ],
    boardHint: 'Bàn 13×13 — góc trên-phải'
  },
  'tesuji': {
    kind: 'Đọc biến',
    title: 'Tesuji — nước đi khéo',
    paras: [
      'Tesuji là nước đi cục bộ đạt kết quả tốt hơn hẳn nước đi "bình thường" ở cùng vị trí. Nó thường phá vỡ trực giác: đặt quân vào chỗ có vẻ vô lý, hy sinh một quân, hoặc đi vào giữa vòng vây đối phương.',
      'Các tesuji hay gặp: throw-in để phá mắt, nose tesuji ở đầu nhóm quân, và nước "kẹp" bắt hai quân cùng lúc.',
      'Tesuji không đến từ cảm hứng. Nó đến từ việc bạn đã nhìn thấy hình đó nhiều lần và nhận ra nó.'
    ],
    instruction: 'Bấm "Tiến" để xem một tesuji kẹp bắt quân trắng.',
    why: 'Điều làm tesuji đáng học không phải bản thân các nước đi, mà việc nó dạy bạn nhìn hình. Sau vài trăm bài tập, bạn không còn "tính toán" nữa: bạn thấy hình và biết ngay chỗ yếu ở đâu. Đó là cách người chơi mạnh thực sự đọc bàn cờ.',
    stones: { '4,3': 'w', '4,5': 'w', '3,4': 'b', '5,4': 'b', '3,3': 'b', '5,5': 'b' },
    moves: [
      { color: 'b', r: 4, c: 4, text: 'Đen kẹp vào giữa hai quân trắng', coord: 'E5' },
      { color: 'w', r: 4, c: 2, text: 'Trắng cố cứu quân bên trái', coord: 'C5' },
      { color: 'b', r: 4, c: 6, text: 'Đen bắt quân bên phải — trắng không cứu được cả hai', coord: 'G5' }
    ],
    boardHint: 'Một nước, hai mục tiêu'
  },
  'ko-nang-cao': {
    kind: 'Lý thuyết',
    title: 'Ko nâng cao và ko threat',
    paras: [
      'Trong ván thật, ko ít khi là chuyện của riêng một góc. Giá trị của ko phụ thuộc vào số ko threat mà mỗi bên còn: những nước đe doạ đủ lớn để buộc đối phương đáp.',
      'Bên có nhiều ko threat hơn sẽ thắng ko. Vì vậy trước khi bắt đầu một cuộc chiến ko, người chơi mạnh đếm ko threat của cả hai bên.',
      'Có những loại ko đặc biệt: ko sinh tử (bên thua ko thì cả nhóm chết), ko hoa (một bên gần như không mất gì nếu thua), và ko vĩnh viễn dẫn tới ván hoà kỹ thuật.'
    ],
    why: 'Ko là phần duy nhất của cờ vây nơi một khu vực nhỏ có thể quyết định toàn bộ ván. Điều đó khiến ko trở thành công cụ của bên đang thua: tạo ra một ko lớn là cách hợp pháp để biến ván cờ thành cuộc đánh cược, khi chơi bình thường thì không còn cơ hội.',
    stones: { '3,4': 'b', '4,3': 'b', '5,4': 'b', '3,5': 'w', '4,6': 'w', '5,5': 'w', '4,5': 'w', '1,6': 'b', '1,7': 'w' },
    marks: [[4, 4]],
    boardHint: 'Ko ở giữa, ko threat ở góc trên-phải'
  },
  'life-death': {
    kind: 'Bài tập',
    title: 'Life & Death nâng cao',
    paras: [
      'Bài tập sinh tử (tsumego) là cách luyện tập hiệu quả nhất trong cờ vây. Mỗi bài đặt một câu hỏi duy nhất: nhóm này sống hay chết, và nước nào quyết định?',
      'Ba điểm cần nhìn ở mỗi hình: hình dạng khoảng trống bên trong, số khí bên ngoài, và các điểm sinh tử.',
      'Nhóm trắng dưới đây ở góc, với khoảng trống hình chữ L gồm ba điểm. Hình này sống hay chết phụ thuộc hoàn toàn vào ai đi trước.'
    ],
    instruction: 'Đen đi. Tìm nước giết nhóm trắng ở góc.',
    why: 'Với khoảng trống ba điểm hình chữ L, điểm sinh tử là điểm ở chỗ gấp khúc. Đi vào đó, khoảng trống bị chia thành hai phần mà không phần nào thành mắt thật. Đây là lý do dân cờ vây nói "chỗ gấp của hình là chỗ yếu của hình" — nguyên tắc này lặp lại ở gần như mọi bài tsumego.',
    stones: { '0,2': 'w', '1,1': 'w', '1,2': 'w', '2,0': 'w', '2,1': 'w', '0,3': 'b', '1,3': 'b', '2,2': 'b', '3,1': 'b', '3,0': 'b' },
    answer: [[0, 0]], single: true,
    hints: ['Khoảng trống của trắng gồm ba điểm hình chữ L ở góc.', 'Điểm quyết định nằm ở chỗ gấp khúc của hình chữ L — chính là điểm góc.'],
    okText: 'Đen chiếm điểm gấp khúc. Trắng không thể tạo hai mắt và cả nhóm chết.',
    badText: 'Nước này để trắng tạo được hai mắt. Hãy tìm điểm ở chỗ gấp khúc của khoảng trống hình chữ L.',
    boardHint: 'Góc trên-trái'
  },
  'tan-cuoc': {
    kind: 'Lý thuyết',
    title: 'Tàn cuộc — chơi đúng thứ tự',
    paras: [
      'Tàn cuộc (yose) là giai đoạn đóng biên giới. Không còn nhóm nào để bắt, chỉ còn việc lấy từng điểm — nhưng đây là nơi người mới mất nhiều điểm nhất, thường 10 đến 20 điểm mỗi ván.',
      'Thứ tự đúng: các nước sente đôi (cả hai bên đều sente) trước, rồi sente của mình, rồi gote lớn nhất, cuối cùng là các dame không có giá trị.',
      'Một nước tàn cuộc trị giá 6 điểm gote thường tương đương một nước 3 điểm sente — vì sente cho bạn đi tiếp ở nơi khác.'
    ],
    why: 'Tàn cuộc là phần dễ cải thiện nhất trong cờ vây vì nó gần như là số học: bạn tính được giá trị từng nước, và chỉ cần đi theo thứ tự giảm dần. Không cần trực giác, không cần đọc sâu — chỉ cần kỷ luật đếm trước khi đi.',
    stones: { '0,2': 'b', '1,2': 'b', '2,2': 'b', '2,1': 'b', '0,6': 'w', '1,6': 'w', '2,6': 'w', '2,7': 'w', '6,2': 'w', '6,6': 'b' },
    marks: [[3, 2], [3, 6]],
    boardHint: 'Các biên giới còn chưa đóng'
  },
  'doc-bien': {
    kind: 'Đọc biến',
    title: 'Đọc biến — tính trước trong đầu',
    paras: [
      'Đọc biến là khả năng hình dung chuỗi nước đi trước khi đặt quân: nếu tôi đi đây, họ đáp thế nào, rồi tôi làm gì. Không có kỹ năng nào trong cờ vây quan trọng hơn.',
      'Cách luyện đúng không phải đọc thật sâu, mà đọc thật rõ. Ba nước chính xác giá trị hơn mười nước mơ hồ.',
      'Kỹ thuật thực dụng: với mỗi thế, tìm hai hoặc ba nước ứng viên, và với mỗi nước chỉ đọc nước đáp mạnh nhất của đối phương.'
    ],
    instruction: 'Bấm "Tiến" để đọc một biến ngắn: đen tấn công, trắng đáp, đen kết thúc có lợi.',
    why: 'Người mới hay nghĩ người mạnh đọc được hai mươi nước. Thực tế, họ đọc ít nước hơn bạn tưởng nhưng chọn ứng viên tốt hơn nhiều — kinh nghiệm giúp họ loại bỏ ngay những nước không đáng đọc. Vì vậy cách nâng khả năng đọc không phải cố đọc sâu hơn, mà là làm nhiều tsumego để nhận ra hình nhanh hơn.',
    stones: { '2,2': 'w', '2,3': 'w', '3,2': 'b', '3,3': 'b', '1,2': 'b' },
    moves: [
      { color: 'b', r: 1, c: 3, text: 'Đen đóng phía trên — trắng còn hai khí', coord: 'D8' },
      { color: 'w', r: 2, c: 4, text: 'Trắng chạy sang phải', coord: 'E7' },
      { color: 'b', r: 3, c: 4, text: 'Đen theo dưới, giữ trắng ở đường hai', coord: 'E6' },
      { color: 'w', r: 2, c: 5, text: 'Trắng bò tiếp, nhưng đất thì không có', coord: 'F7' },
      { color: 'b', r: 3, c: 5, text: 'Đen dựng xong bức tường dày hướng ra giữa bàn', coord: 'F6' }
    ],
    boardHint: 'Đọc trước ba đến năm nước'
  },
  'danh-gia': {
    kind: 'Lý thuyết',
    title: 'Đánh giá thế cờ',
    paras: [
      'Đánh giá thế cờ là dừng lại giữa ván và trả lời hai câu: ai đang dẫn, và bao nhiêu điểm. Từ câu trả lời đó mới chọn được chiến lược.',
      'Cách đếm thực dụng: cộng đất chắc của mỗi bên, cộng tù binh, cộng komi, rồi tính một nửa cho các khu vực còn tranh chấp.',
      'Nếu bạn dẫn, chọn nước an toàn: đóng biên, nối quân, xoá chỗ yếu. Nếu bạn kém, phải tạo biến: xâm nhập, bắt đầu ko, tấn công nhóm lớn.'
    ],
    why: 'Không đếm nghĩa là chơi mù. Rất nhiều ván thua vì người dẫn 15 điểm vẫn xâm nhập một khu vực không cần thiết, hoặc người kém 15 điểm vẫn đi những nước an toàn cho đến khi hết bàn. Cùng một nước đi có thể là nước đúng hay nước sai, tuỳ vào bạn đang dẫn hay đang kém.',
    stones: { '2,2': 'b', '2,3': 'b', '3,2': 'b', '6,6': 'w', '6,5': 'w', '5,6': 'w', '2,6': 'w', '6,2': 'b', '4,4': 'b' },
    boardHint: 'Đếm đất hai bên trước khi chọn nước'
  }
};

export const FLAT: string[] = LEVELS.reduce<string[]>((acc, lv) => acc.concat(lv.lessons.map((l) => l.k)), []);

export const LESSON_META: Record<string, LessonMeta> = LEVELS.reduce<Record<string, LessonMeta>>((acc, lv) => {
  lv.lessons.forEach((l, i) => {
    acc[l.k] = { level: lv.n, levelName: lv.name, idx: i, total: lv.lessons.length, color: lv.color };
  });
  return acc;
}, {});
