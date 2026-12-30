window.E23CN01 = [
  {
    "prompt": "Thay vì phát cả window thành một burst, sender giãn đều gói theo tốc độ cwnd/RTT (pacing). Lợi ích chính là gì?",
    "options": [
      "Cho phép dùng sequence number ngắn hơn trước",
      "Giảm số byte header trên mỗi gói",
      "Tránh burst làm tràn buffer của router",
      "Loại bỏ nhu cầu gửi ACK từ receiver"
    ],
    "correct": [
      "C"
    ],
    "explanation": "Pacing dàn đều việc gửi dữ liệu theo tốc độ phù hợp với cửa sổ tắc nghẽn và RTT, thay vì phát thành một burst. Nhờ giảm đột biến lưu lượng, nó hạn chế tràn bộ đệm và mất gói.",
    "chapter": 4
  },
  {
    "prompt": "RTO đặt quá nhỏ so với RTT thực tế gây ra những hệ quả nào?",
    "options": [
      "Phục hồi chậm khi gói bị mất thật",
      "Giảm độ trễ đầu cuối mà không có tác dụng phụ",
      "Receiver nhận nhiều gói trùng lặp hơn",
      "Retransmit giả (spurious retransmission), lãng phí băng thông"
    ],
    "correct": [
      "C",
      "D"
    ],
    "explanation": "Khi RTO nhỏ hơn RTT, bộ định thời hết hạn trước khi ACK kịp về nên sender gửi lại cả những gói đã đến nơi. Hệ quả là lãng phí băng thông và receiver nhận nhiều gói trùng lặp. RTO quá lớn mới làm chậm quá trình phục hồi khi mất gói thật.",
    "chapter": 5
  },
  {
    "prompt": "Những nguyên nhân nào có thể khiến receiver nhận gói DATA trùng lặp?",
    "options": [
      "ACK bị mất nên sender timeout và gửi lại",
      "Mạng hoặc thiết bị trung gian nhân bản datagram",
      "UDP checksum phát hiện lỗi và kernel tự gửi lại gói",
      "RTO đặt nhỏ hơn RTT thực tế khiến sender retransmit sớm"
    ],
    "correct": [
      "A",
      "B",
      "D"
    ],
    "explanation": "ACK bị mất hoặc RTO quá ngắn có thể khiến sender gửi lại DATA dù receiver đã nhận bản trước; mạng cũng có thể nhân bản datagram. UDP checksum chỉ phát hiện lỗi, không kích hoạt kernel gửi lại gói.",
    "chapter": 5
  },
  {
    "prompt": "Cơ chế ARQ nào gửi một gói rồi chờ ACK của gói đó mới gửi gói tiếp theo?",
    "options": [
      "Fast Retransmit",
      "Stop-and-Wait",
      "Go-Back-N",
      "Selective Repeat"
    ],
    "correct": [
      "B"
    ],
    "explanation": "Stop-and-Wait chỉ gửi một gói rồi chờ ACK của gói đó trước khi truyền gói tiếp theo. Cách này đơn giản nhưng không tận dụng đường truyền tốt khi độ trễ lớn.",
    "chapter": 4
  },
  {
    "prompt": "Vai trò chính của sequence number trong một giao thức reliable UDP là gì?",
    "options": [
      "Giới hạn số hop mà gói tin được phép đi qua",
      "Phát hiện bit lỗi trong payload thay cho checksum",
      "Xác định port đích để kernel chuyển datagram tới đúng socket",
      "Phát hiện mất gói, loại bỏ gói trùng và sắp xếp lại đúng thứ tự"
    ],
    "correct": [
      "D"
    ],
    "explanation": "Sequence number do giao thức tin cậy trên UDP quy định giúp nhận biết gói thiếu hoặc trùng và sắp xếp dữ liệu về đúng thứ tự.",
    "chapter": 5
  },
  {
    "prompt": "IGMPv2 bổ sung gì so với IGMPv1?",
    "options": [
      "Cơ chế quản lý nhóm cho địa chỉ multicast IPv6",
      "Thông điệp Leave Group khi thành viên rời nhóm",
      "Cơ chế lọc theo địa chỉ nguồn INCLUDE/EXCLUDE",
      "Cơ chế mã hóa các thông điệp membership"
    ],
    "correct": [
      "B"
    ],
    "explanation": "IGMPv2 bổ sung Leave Group để host báo rời nhóm, giúp router truy vấn và ngừng chuyển tiếp lưu lượng sớm hơn nếu không còn thành viên trên link.",
    "chapter": 6
  },
  {
    "prompt": "So sánh phản hồi NACK-based và ACK-based trong multicast. Chọn các phát biểu đúng.",
    "options": [
      "NACK-based cho sender biết chắc chắn mọi receiver đã nhận đủ dữ liệu",
      "NACK-based giảm phản hồi vì chỉ receiver bị mất gói mới gửi",
      "NACK-based không phân biệt được receiver im lặng do đã lỗi",
      "ACK-based mở rộng tốt hơn khi có hàng nghìn receiver"
    ],
    "correct": [
      "B",
      "C"
    ],
    "explanation": "NACK-based phản hồi chủ yếu từ receiver bị mất gói, nên giảm lưu lượng phản hồi khi receiver đông. Vì im lặng không chứng minh receiver đã nhận đủ dữ liệu, cần cơ chế bổ sung như heartbeat/flush hoặc ACK tùy chọn.",
    "chapter": 6
  },
  {
    "prompt": "Một số host cũ chỉ hỗ trợ IGMPv2 nhưng cần nhận channel SSM. Giải pháp phía mạng phổ biến là gì?",
    "options": [
      "SSM mapping: router đổi report (*,G) sang (S,G)",
      "Tăng TTL của nguồn để vượt qua yêu cầu IGMPv3",
      "Đổi nhóm sang dải 224.0.0.0/24 để không cần IGMP",
      "Cấu hình một RP tĩnh cho dải 232.0.0.0/8"
    ],
    "correct": [
      "A"
    ],
    "explanation": "SSM cần receiver chỉ định cả nguồn S và nhóm G. Với host chỉ hỗ trợ IGMPv2, router có thể ánh xạ báo cáo (*,G) sang (S,G) bằng cấu hình hoặc DNS-based SSM mapping.",
    "chapter": 6
  },
  {
    "prompt": "Giao thức nào được host IPv4 dùng để báo cho router biết mình muốn nhận một nhóm multicast?",
    "options": [
      "ICMP Redirect",
      "ARP",
      "IGMP",
      "OSPF"
    ],
    "correct": [
      "C"
    ],
    "explanation": "IGMP cho phép host IPv4 báo với router trên mạng cục bộ việc tham gia hoặc rời một nhóm multicast. ARP phân giải địa chỉ lớp liên kết, còn OSPF là giao thức định tuyến unicast.",
    "chapter": 6
  },
  {
    "prompt": "Trong SSM, một channel được định danh bởi gì?",
    "options": [
      "Địa chỉ của Rendezvous Point",
      "Cặp địa chỉ nguồn S và nhóm G",
      "Địa chỉ nhóm G và giá trị TTL",
      "Cặp địa chỉ nhóm G và port UDP"
    ],
    "correct": [
      "B"
    ],
    "explanation": "Trong Source-Specific Multicast (SSM), luồng multicast được xác định bởi cặp (S, G): nguồn gửi S và địa chỉ nhóm G. Nhờ vậy receiver đăng ký nhận từ một nguồn cụ thể.",
    "chapter": 6
  },
  {
    "prompt": "Chọn các cặp ánh xạ đúng giữa ICMPv4 và ICMPv6.",
    "options": [
      "Echo Request: Type 8 ↔ Type 128",
      "Destination Unreachable: Type 3 ↔ Type 1",
      "Type 3/Code 4 ↔ Type 2 (Packet Too Big)",
      "Time Exceeded: Type 11 ↔ Type 11"
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Echo Request là Type 8 ở ICMPv4 và Type 128 ở ICMPv6; Type 3/Code 4 (Fragmentation Needed) tương ứng Type 2 (Packet Too Big); Destination Unreachable đổi từ Type 3 sang Type 1. Time Exceeded là Type 11 ở ICMPv4 nhưng là Type 3 ở ICMPv6.",
    "chapter": 1
  },
  {
    "prompt": "Path MTU Discovery (RFC 1191) trên IPv4 hoạt động như thế nào?",
    "options": [
      "Nguồn đặt TTL = 1 lần lượt để hỏi MTU của từng hop",
      "Gửi gói nhỏ dần đến khi mọi router trên đường trả Echo Reply",
      "Router tự phân mảnh gói và báo giá trị MTU về nguồn qua IP option",
      "Gửi gói với DF = 1 và giảm kích thước khi nhận Type 3/Code 4"
    ],
    "correct": [
      "D"
    ],
    "explanation": "IPv4 Path MTU Discovery gửi gói với cờ DF; nếu router không thể chuyển tiếp vì vượt MTU, nó trả ICMP Type 3 Code 4 kèm Next-Hop MTU khi hỗ trợ. Nguồn dùng thông tin này để giảm kích thước gói.",
    "chapter": 5
  },
  {
    "prompt": "Linux ping in ra dòng 'PING host 56(84) bytes of data'. Giá trị 84 gồm những thành phần nào?",
    "options": [
      "56 byte payload + 20 byte TCP header + 8 byte UDP header",
      "56 byte payload + 8 byte ICMP header + 20 byte IPv4 header",
      "56 byte payload + 28 byte Ethernet header",
      "84 byte là MTU tối thiểu mà ping yêu cầu trên đường truyền"
    ],
    "correct": [
      "B"
    ],
    "explanation": "Linux ping mặc định gửi 56 byte dữ liệu ICMP; tổng 84 byte được hiển thị gồm payload 56 byte, ICMP header 8 byte và IPv4 header 20 byte. Con số này không tính header Ethernet.",
    "chapter": 1
  },
  {
    "prompt": "Trong congestion avoidance, cách tăng cwnd phổ biến khi nhận mỗi ACK là gì?",
    "options": [
      "cwnd += MSS × MSS / cwnd",
      "cwnd = cwnd × 1,25",
      "cwnd += MSS",
      "cwnd += cwnd × cwnd / MSS"
    ],
    "correct": [
      "A"
    ],
    "explanation": "Trong congestion avoidance kiểu TCP Reno, mỗi ACK tăng cwnd xấp xỉ MSS²/cwnd. Khi cộng dồn ACK trong một RTT, mức tăng xấp xỉ một MSS mỗi RTT.",
    "chapter": 4
  },
  {
    "prompt": "Mô phỏng trên link 100 Mbps buffer lớn: khi tải với CUBIC, RTT ping tăng từ 20 ms lên ~300 ms; với BBR, RTT chỉ ~25 ms. Giải thích đúng là gì?",
    "options": [
      "BBR ưu tiên gói ICMP nên ping phản hồi nhanh hơn",
      "BBR tự giảm MTU để gói đi qua nhanh hơn",
      "CUBIC gây mất gói nhiều hơn nên ping bị retransmit",
      "CUBIC lấp đầy buffer, BBR giữ in-flight quanh BDP"
    ],
    "correct": [
      "D"
    ],
    "explanation": "CUBIC tăng cửa sổ tắc nghẽn theo cơ chế dựa trên mất gói và có thể lấp đầy buffer lớn, làm tăng độ trễ hàng đợi (bufferbloat). BBR ước lượng băng thông và RTT tối thiểu để giữ lượng dữ liệu đang bay quanh BDP, thường hạn chế hàng đợi hơn.",
    "chapter": 4
  },
  {
    "prompt": "Ở trạng thái ổn định, BBR thiết lập pacing rate và cwnd như thế nào?",
    "options": [
      "pacing theo BtlBw, cwnd theo BtlBw × RTprop",
      "pacing = line rate của NIC, cwnd = Wmax",
      "pacing = cwnd/SRTT, cwnd tăng 1 MSS mỗi RTT",
      "pacing = rwnd/RTT, cwnd = ssthresh"
    ],
    "correct": [
      "A"
    ],
    "explanation": "BBR điều khiển tốc độ gửi bằng pacing_gain nhân với băng thông nút thắt ước lượng (BtlBw). Cửa sổ được đặt xấp xỉ cwnd_gain × BtlBw × RTprop để cho phép lượng dữ liệu phù hợp với BDP.",
    "chapter": 4
  },
  {
    "prompt": "Trong Twisted, cơ chế flow control khi ghi lượng lớn dữ liệu tới transport của client chậm là gì?",
    "options": [
      "Gọi transport.flush() liên tục cho đến khi gửi xong",
      "Dùng reactor.callLater(0) cho mỗi byte cần được gửi",
      "Tăng kích thước của Deferred để chứa thêm dữ liệu chờ gửi",
      "Producer/consumer API với pauseProducing/resumeProducing"
    ],
    "correct": [
      "D"
    ],
    "explanation": "Khi đăng ký producer bằng registerProducer, transport gọi pauseProducing lúc buffer ghi đầy vì client chậm và gọi resumeProducing khi có thể ghi tiếp. Nhờ vậy dữ liệu không tích tụ vô hạn trong bộ nhớ.",
    "chapter": 15
  },
  {
    "prompt": "Code gọi asyncio.create_task(job()) mà không lưu kết quả trả về; thỉnh thoảng task biến mất giữa chừng. Nguyên nhân và cách khắc phục là gì?",
    "options": [
      "Task không còn tham chiếu nên bị GC; cần lưu lại task",
      "Event loop ưu tiên task cũ; cần tăng độ ưu tiên cho task",
      "job() phải là hàm đồng bộ; cần bỏ từ khóa async",
      "create_task chỉ chạy một lần mỗi giây; cần thêm sleep()"
    ],
    "correct": [
      "A"
    ],
    "explanation": "Event loop chỉ giữ tham chiếu yếu tới task, nên nếu chương trình không giữ tham chiếu mạnh nào, task có thể bị garbage collector thu hồi khi chưa chạy xong. Cần lưu task vào một set và xóa khi hoàn tất, hoặc dùng TaskGroup để giữ và chờ các task con.",
    "chapter": 12
  },
  {
    "prompt": "Trong chuỗi Deferred, nếu một callback ném exception thì điều gì xảy ra?",
    "options": [
      "Lỗi được chuyển tới errback kế tiếp trong chuỗi",
      "Chuỗi dừng hẳn và reactor cũng tắt theo ngay sau đó",
      "Exception bị bỏ qua, callback kế tiếp nhận None",
      "Deferred tự động gọi lại callback đó thêm một lần"
    ],
    "correct": [
      "A"
    ],
    "explanation": "Khi callback ném exception, Deferred gói lỗi thành Failure và chuyển sang errback kế tiếp trong chuỗi. Nếu errback đó trả về giá trị bình thường, lỗi coi như đã được xử lý và chuỗi quay lại nhánh callback.",
    "chapter": 12
  },
  {
    "prompt": "Demo so sánh ba biến thể server có handler gọi backend blocking mất 50 ms, 10.000 client đồng thời: fixed pool 200 platform thread, thread-per-connection platform thread, virtual thread per task. Biến thể nào thường đạt throughput cao nhất mà vẫn giữ code tuần tự?",
    "options": [
      "Virtual thread per task",
      "Thread-per-connection với platform thread",
      "Cả ba tương đương vì bị giới hạn bởi backend",
      "Fixed pool 200 platform thread"
    ],
    "correct": [
      "A"
    ],
    "explanation": "Với handler chủ yếu chờ backend blocking, virtual thread per task cho phép nhiều tác vụ chờ đồng thời mà không cần một platform thread riêng cho mỗi kết nối. Trong các lựa chọn, đây thường là phương án đạt throughput cao nhất khi backend chịu được tải.",
    "chapter": 3
  },
  {
    "prompt": "Handler lưu thông tin user của request vào ThreadLocal nhưng không xóa. Trong thread pool, lỗi nào có thể xảy ra?",
    "options": [
      "Mọi thread trong pool chia sẻ cùng một giá trị ThreadLocal",
      "Request sau có thể đọc nhầm dữ liệu user của request trước",
      "JVM ném IllegalStateException khi thread được tái sử dụng",
      "ThreadLocal tự bị xóa sau mỗi task nên không có lỗi nào"
    ],
    "correct": [
      "B"
    ],
    "explanation": "ThreadLocal giữ giá trị theo thread, không tự xóa sau mỗi task. Vì thread pool tái sử dụng thread, request sau có thể đọc nhầm dữ liệu user còn sót lại nếu handler không gọi remove().",
    "chapter": 3
  },
  {
    "prompt": "Server dùng mô hình producer-consumer: accept thread đưa socket vào BlockingQueue, các worker lấy ra xử lý. Chọn các phát biểu đúng.",
    "options": [
      "Worker gọi take() sẽ busy-wait tiêu tốn CPU khi hàng đợi rỗng",
      "put() trên hàng đợi đầy sẽ chặn accept thread, tạo backpressure",
      "Hàng đợi có giới hạn giúp kiểm soát bộ nhớ khi có burst kết nối",
      "Accept thread đóng vai trò producer đưa socket vào hàng đợi"
    ],
    "correct": [
      "B",
      "C",
      "D"
    ],
    "explanation": "Accept thread sinh ra socket và đưa vào hàng đợi nên là producer, còn worker là consumer. Hàng đợi có giới hạn chặn số socket chờ nên kiểm soát được bộ nhớ, và khi đầy thì put() chặn accept thread, tạo backpressure ngược về phía client. take() đưa worker vào trạng thái chờ, không tiêu tốn CPU khi hàng đợi rỗng.",
    "chapter": 3
  },
  {
    "prompt": "Mô hình Reactor (event loop) xử lý nhiều kết nối như thế nào?",
    "options": [
      "Một vài thread dùng selector theo dõi nhiều socket cùng lúc",
      "Mỗi kết nối được một platform thread chặn trên read()",
      "Dùng Fork/Join để chia nhỏ từng request thành subtask",
      "Tạo một process riêng cho mỗi kết nối được chấp nhận"
    ],
    "correct": [
      "A"
    ],
    "explanation": "Reactor dùng một hoặc vài thread cùng selector để theo dõi sự kiện trên nhiều socket non-blocking, rồi xử lý các socket sẵn sàng.",
    "chapter": 10
  },
  {
    "prompt": "Cấu trúc nào phù hợp thay cho HashMap khi nhiều worker cùng đọc/ghi bảng session?",
    "options": [
      "HashMap với khóa String bất biến",
      "ConcurrentHashMap",
      "LinkedHashMap",
      "TreeMap"
    ],
    "correct": [
      "B"
    ],
    "explanation": "ConcurrentHashMap hỗ trợ truy cập đồng thời an toàn khi nhiều worker đọc và ghi bảng session. Khóa String bất biến không làm HashMap an toàn trước các thao tác ghi đồng thời.",
    "chapter": 3
  },
  {
    "prompt": "Quy trình graceful shutdown cho backend phía sau LB đúng là gì?",
    "options": [
      "Báo not ready, hoàn tất request đang xử lý rồi mới thoát",
      "Thoát tiến trình ngay lập tức khi nhận được SIGTERM",
      "Tắt health check trước, sau đó vẫn tiếp tục nhận request mới",
      "Khởi động lại backend ngay để LB tự cập nhật trạng thái"
    ],
    "correct": [
      "A"
    ],
    "explanation": "Khi nhận SIGTERM, backend nên báo not ready để load balancer ngừng gửi traffic mới, sau đó hoàn tất các request đang xử lý rồi mới thoát. Thoát ngay lập tức sẽ làm đứt các request đang dở và khiến client nhận lỗi.",
    "chapter": 12
  },
  {
    "prompt": "Thuật toán Power of Two Choices (P2C) hoạt động như thế nào?",
    "options": [
      "Chọn ngẫu nhiên hai backend và gửi tới backend ít tải hơn",
      "Gửi mỗi request tới hai backend và lấy phản hồi nhanh hơn",
      "Luôn chọn hai backend mạnh nhất và chia đôi request",
      "Chỉ dùng hai backend đầu tiên trong danh sách"
    ],
    "correct": [
      "A"
    ],
    "explanation": "P2C chọn ngẫu nhiên hai backend, so sánh tải của chúng rồi gửi request tới backend ít tải hơn. Cách này thường phân tải tốt hơn chọn một backend ngẫu nhiên đơn lẻ.",
    "chapter": 12
  },
  {
    "prompt": "Dịch vụ gRPC (HTTP/2) đặt sau L4 LB nhưng một backend nhận phần lớn request. Nguyên nhân và cách khắc phục là gì?",
    "options": [
      "L4 LB dùng IP hash làm mặc định; cần đổi round-robin",
      "gRPC không hỗ trợ cân bằng tải; cần chuyển sang dùng REST",
      "Backend đó có CPU mạnh hơn; cần đặt lại trọng số cho đều",
      "L4 chỉ chia theo kết nối dài; cần L7 LB chia theo request"
    ],
    "correct": [
      "D"
    ],
    "explanation": "HTTP/2 ghép nhiều request trên một kết nối lâu dài, trong khi L4 LB thường phân phối theo kết nối nên một backend có thể nhận phần lớn request. L7 LB có thể cân bằng theo request, hoặc client-side LB phân phối các kết nối tới nhiều backend.",
    "chapter": 12
  },
  {
    "prompt": "Trình duyệt phát hiện server hỗ trợ HTTP/3 bằng cách nào?",
    "options": [
      "Đọc trường version trong certificate TLS",
      "Qua header Alt-Svc hoặc bản ghi DNS HTTPS",
      "Thử kết nối TCP tới port 3 của server",
      "Gửi ICMP Echo tới port UDP 443 của server"
    ],
    "correct": [
      "B"
    ],
    "explanation": "Trình duyệt phát hiện server hỗ trợ HTTP/3 thông qua header Alt-Svc (từ kết nối HTTP/1.1 hoặc HTTP/2 trước đó) hoặc bản ghi DNS HTTPS (SVCB)."
  },
  {
    "prompt": "Demo trên LAN 1 Gbps, RTT 0,2 ms, không mất gói: tải một file 2 GB bằng QUIC chậm hơn TCP. Diễn giải đúng là gì?",
    "options": [
      "Chi phí handshake tăng theo số byte của cùng một file",
      "QUIC phải mở lại stream mới sau mỗi 1 GB dữ liệu",
      "Trên LAN ít mất gói, chi phí CPU có thể lấn át lợi ích",
      "TCP bỏ qua handshake vì hai máy nằm trong cùng mạng LAN"
    ],
    "correct": [
      "C"
    ],
    "explanation": "Trên LAN có RTT thấp và không mất gói, lợi ích giảm độ trễ bắt tay, head-of-line giữa các luồng và hỗ trợ migration của QUIC ít ảnh hưởng đến truyền một file lớn. Chi phí xử lý QUIC ở user space có thể khiến TCP nhanh hơn trong phép đo này.",
    "chapter": 7
  },
  {
    "prompt": "Flow control trong QUIC được tổ chức như thế nào?",
    "options": [
      "Một cấp: chỉ giới hạn stream, không giới hạn số byte",
      "Một cấp: chỉ có một cửa sổ cho toàn kết nối như TCP",
      "Không có flow control vì UDP bên dưới không hỗ trợ",
      "Hai cấp: giới hạn theo từng stream và theo cả kết nối"
    ],
    "correct": [
      "D"
    ],
    "explanation": "QUIC áp dụng flow control theo từng stream bằng MAX_STREAM_DATA và trên toàn kết nối bằng MAX_DATA; MAX_STREAMS giới hạn số stream có thể mở.",
    "chapter": 7
  },
  {
    "prompt": "Những thành phần nào sau đây thuộc về chuẩn WS-Security để bảo vệ thông điệp SOAP?",
    "options": [
      "UsernameToken để mang thông tin xác thực người dùng",
      "XML Digital Signature để đảm bảo tính toàn vẹn dữ liệu",
      "UDDI registry để mã hóa và lưu trữ nội dung thông điệp",
      "XML Encryption để bảo vệ tính bảo mật của dữ liệu"
    ],
    "correct": [
      "A",
      "B",
      "D"
    ],
    "explanation": "Chuẩn WS-Security bảo vệ thông điệp SOAP ở tầng ứng dụng bằng cách kết hợp UsernameToken (xác thực), XML Encryption (bảo mật nội dung) và XML Digital Signature (toàn vẹn dữ liệu). UDDI chỉ là thư mục tra cứu dịch vụ web.",
    "chapter": 9
  },
  {
    "prompt": "Những phát biểu nào sau đây đúng về MTOM trong SOAP Web Service?",
    "options": [
      "MTOM giúp truyền dữ liệu nhị phân mà không cần mã hóa Base64 toàn bộ trong XML",
      "MTOM giúp giảm chi phí CPU cho việc encode/decode dữ liệu nhị phân lớn",
      "MTOM là cơ chế bắt buộc phải sử dụng trong mọi thông điệp SOAP dù có hay không có dữ liệu nhị phân",
      "MTOM có thể được cấu hình thông qua annotation hoặc BindingType trong JAX-WS"
    ],
    "correct": [
      "A",
      "B",
      "D"
    ],
    "explanation": "MTOM tách dữ liệu nhị phân lớn khỏi phần XML để truyền dưới dạng MIME, tránh Base64 toàn bộ và giảm chi phí mã hóa, giải mã. JAX-WS cho phép bật MTOM bằng annotation hoặc cấu hình binding.",
    "chapter": 9
  },
  {
    "prompt": "Vai trò của XML Schema (XSD) trong một SOAP Web Service là gì?",
    "options": [
      "Thay thế hoàn toàn vai trò của giao thức HTTP trong truyền tải dữ liệu",
      "Mã hóa toàn bộ nội dung thông điệp để bảo mật",
      "Quản lý việc đăng ký và tìm kiếm dịch vụ trong registry",
      "Định nghĩa cấu trúc và kiểu dữ liệu hợp lệ của thông điệp"
    ],
    "correct": [
      "D"
    ],
    "explanation": "XSD mô tả cấu trúc XML và các kiểu dữ liệu hợp lệ, giúp xác định nội dung SOAP có đúng khuôn dạng hay không. Nó không thay thế giao thức truyền tải HTTP hay chức năng bảo mật.",
    "chapter": 9
  },
  {
    "prompt": "Công cụ như wsimport (Java) hay wsdl2java (Apache CXF) được dùng để làm gì trong quy trình phát triển SOAP Web Service?",
    "options": [
      "Đăng ký dịch vụ vào UDDI registry một cách tự động",
      "Mã hóa toàn bộ thông điệp SOAP trước khi gửi qua mạng",
      "Chuyển đổi WSDL thành file JSON Schema tương đương",
      "Sinh mã nguồn client/server tự động từ file WSDL có sẵn"
    ],
    "correct": [
      "D"
    ],
    "explanation": "wsimport và wsdl2java đọc WSDL rồi sinh mã nguồn hỗ trợ tích hợp SOAP, như client stub và các lớp phía server. Chúng không mã hóa thông điệp hay đăng ký dịch vụ vào UDDI.",
    "chapter": 9
  },
  {
    "prompt": "Những phát biểu nào sau đây đúng về WS-Addressing?",
    "options": [
      "Thay thế hoàn toàn vai trò xác thực và mã hóa của WS-Security",
      "Hữu ích khi giao tiếp bất đồng bộ nhờ mang sẵn thông tin định tuyến",
      "Chỉ có thể sử dụng khi giao tiếp hoàn toàn đồng bộ và không hỗ trợ bất đồng bộ",
      "Cung cấp Endpoint Reference (EPR) để định danh một endpoint"
    ],
    "correct": [
      "B",
      "D"
    ],
    "explanation": "WS-Addressing cung cấp Endpoint Reference (EPR) để định danh một endpoint. Các trường như To, ReplyTo và MessageID nằm ngay trong SOAP Header nên thông điệp mang sẵn thông tin định tuyến, giúp gửi và ghép cặp phản hồi bất đồng bộ. Việc xác thực và mã hóa thuộc về WS-Security.",
    "chapter": 9
  },
  {
    "prompt": "Những phát biểu nào sau đây đúng về hai phương pháp phát triển JAX-WS?",
    "options": [
      "Top-down bắt đầu từ WSDL có sẵn rồi sinh mã Java tương ứng",
      "Top-down luôn nhanh hơn Bottom-up trong mọi tình huống phát triển",
      "Cả hai phương pháp đều có thể tạo ra một SOAP Web Service hoạt động đúng chuẩn",
      "Bottom-up bắt đầu từ mã Java đã annotate rồi sinh WSDL tương ứng"
    ],
    "correct": [
      "A",
      "C",
      "D"
    ],
    "explanation": "Bottom-up viết lớp Java có annotation trước rồi sinh WSDL, ví dụ bằng wsgen; top-down có WSDL trước rồi sinh mã Java, ví dụ bằng wsimport. Hai cách chỉ khác điểm bắt đầu nên đều tạo được dịch vụ SOAP đúng chuẩn. Tốc độ phát triển còn tùy dự án.",
    "chapter": 9
  },
  {
    "prompt": "Những phát biểu nào sau đây đúng về dynamic class loading trong RMI?",
    "options": [
      "Codebase chỉ hoạt động khi ứng dụng chạy trong cùng một JVM duy nhất, không cần mạng",
      "Dynamic class loading luôn an toàn tuyệt đối vì Java tự động kiểm tra mọi mã nguồn",
      "RMIClassLoader chịu trách nhiệm tải bytecode từ codebase khi cần",
      "Nếu không kiểm soát cẩn thận, dynamic class loading có thể trở thành vector tấn công"
    ],
    "correct": [
      "C",
      "D"
    ],
    "explanation": "RMIClassLoader có thể nạp lớp từ codebase khi cần giải tuần tự các kiểu chưa có sẵn cục bộ. Nạp bytecode từ xa cần được kiểm soát vì mã độc hoặc nguồn không đáng tin có thể tạo rủi ro bảo mật.",
    "chapter": 8
  },
  {
    "prompt": "Những exception/lỗi nào sau đây thường gặp trong vòng đời vận hành thực tế của một ứng dụng RMI?",
    "options": [
      "ConnectException khi server chưa khởi động hoặc không thể truy cập mạng",
      "SQLException khi client chưa cài driver cơ sở dữ liệu của server",
      "NotBoundException khi tên tra cứu chưa được đăng ký trên Registry",
      "UnmarshalException khi lớp của dữ liệu trả về không khớp phiên bản"
    ],
    "correct": [
      "A",
      "C",
      "D"
    ],
    "explanation": "ConnectException thường báo không kết nối được server, NotBoundException báo tên chưa có trong Registry, còn UnmarshalException có thể xảy ra khi giải mã dữ liệu trả về thất bại, chẳng hạn do không tương thích lớp.",
    "chapter": 8
  },
  {
    "prompt": "Các đối tượng được truyền làm tham số cho phương thức remote (không phải chính remote object) cần thỏa mãn điều kiện gì?",
    "options": [
      "Không cần điều kiện gì, mọi đối tượng Java đều truyền được mặc định",
      "Phải implement java.io.Serializable để có thể marshal qua mạng",
      "Phải là kiểu dữ liệu nguyên thủy (int, double...) mới truyền được",
      "Phải implement java.rmi.Remote như đối tượng chính"
    ],
    "correct": [
      "B"
    ],
    "explanation": "Đối tượng Java thông thường truyền làm tham số hoặc kết quả RMI phải triển khai Serializable để được marshal qua mạng. Remote object được truyền theo cơ chế tham chiếu từ xa riêng.",
    "chapter": 8
  },
  {
    "prompt": "Những đặc điểm nào sau đây là điểm khác biệt cốt lõi giữa RMI và REST API?",
    "options": [
      "REST không có khái niệm tương đương với Remote interface bắt buộc như RMI",
      "REST bắt buộc phải sử dụng cùng cơ chế serialization nhị phân như RMI",
      "RMI và REST hoàn toàn giống nhau về mô hình dữ liệu và giao thức truyền tải",
      "RMI mang tính hướng đối tượng, cho phép gọi trực tiếp phương thức trên đối tượng từ xa"
    ],
    "correct": [
      "A",
      "D"
    ],
    "explanation": "RMI cho client gọi phương thức trên đối tượng từ xa thông qua Remote interface dùng chung. REST xoay quanh tài nguyên, định danh bằng URI và thao tác bằng phương thức HTTP, nên không bắt buộc có interface kiểu này. REST thường dùng JSON hoặc XML qua HTTP, khác với Java serialization qua JRMP của RMI.",
    "chapter": 8
  },
  {
    "prompt": "Những đặc điểm nào sau đây đúng với RMI Activation Framework?",
    "options": [
      "ActivationGroup tạo các đối tượng thuộc nhóm của mình",
      "Bắt buộc phải tắt SecurityManager thì mới sử dụng được framework",
      "Cho phép đối tượng được khởi tạo theo yêu cầu (on-demand)",
      "Activatable là lớp cơ sở cho đối tượng có thể kích hoạt"
    ],
    "correct": [
      "A",
      "C",
      "D"
    ],
    "explanation": "Activation Framework khởi tạo remote object khi có lời gọi cần đến nó thay vì giữ nó chạy thường trực. Lớp triển khai có thể kế thừa Activatable để trở thành đối tượng kích hoạt được, còn ActivationGroup chịu trách nhiệm tạo các đối tượng thuộc nhóm của mình khi được yêu cầu kích hoạt. Framework không yêu cầu tắt SecurityManager.",
    "chapter": 8
  },
  {
    "prompt": "Khi client gọi một phương thức remote, thứ tự xử lý nào sau đây là chính xác nhất?",
    "options": [
      "Client gọi stub → stub tải đối tượng về → client thực thi cục bộ",
      "Client gọi stub → stub gửi tham số → server thực thi → trả kết quả",
      "Client gọi registry → registry tạo stub → registry thực thi phương thức",
      "Client gọi stub → stub gửi tham số → registry thực thi → trả kết quả"
    ],
    "correct": [
      "B"
    ],
    "explanation": "Trong RMI/RPC, client gọi phương thức trên stub cục bộ; stub tuần tự hóa (marshal) tham số và gửi tới server; server thực thi phương thức trên đối tượng thật rồi trả kết quả về."
  },
  {
    "prompt": "Người chơi mất kết nối giữa trận RTS. Thiết kế state machine phù hợp là gì?",
    "options": [
      "Dừng cả trận cho đến khi người đó quay lại",
      "Xóa ngay người chơi và toàn bộ unit khỏi trận",
      "Thêm trạng thái DISCONNECTED có thời gian chờ kết nối lại",
      "Chuyển người chơi sang IN_LOBBY và bắt đầu trận mới"
    ],
    "correct": [
      "C"
    ],
    "explanation": "Trạng thái DISCONNECTED kèm thời hạn cho phép người chơi kết nối lại bằng session token và khôi phục phiên. Khi hết thời gian, hệ thống có thể áp dụng chính sách đã định như giao điều khiển cho AI hoặc xử thua.",
    "chapter": 15
  },
  {
    "prompt": "Bản đồ thế giới lớn có quá nhiều người chơi cho một server. Kiến trúc phù hợp là gì?",
    "options": [
      "Tăng RAM và CPU cho server hiện tại",
      "Giảm tick rate của server xuống 1 Hz",
      "Phân vùng bản đồ cho nhiều server",
      "Mỗi client tự mô phỏng vùng của mình"
    ],
    "correct": [
      "C"
    ],
    "explanation": "Chia không gian thành các vùng do nhiều server quản lý giúp phân tán tải. Khi entity qua ranh giới, cần chuyển quyền quản lý và đồng bộ vùng chồng lấn để trạng thái ở biên nhất quán.",
    "chapter": 15
  },
  {
    "prompt": "Client prediction kết hợp server reconciliation hoạt động thế nào?",
    "options": [
      "Client chờ server xác nhận rồi mới hiển thị mọi input",
      "Client gửi state đã tính, server chấp nhận nguyên vẹn",
      "Server dự đoán input của client để gửi trước",
      "Client áp input ngay, rồi chỉnh lại theo state từ server"
    ],
    "correct": [
      "D"
    ],
    "explanation": "Client-side prediction áp dụng input ngay lập tức để giảm độ trễ cảm nhận; khi nhận state có thẩm quyền (authoritative) từ server, client đối chiếu và điều chỉnh lại (server reconciliation)."
  },
  {
    "prompt": "Thiết kế pipeline thu log từ 10.000 thiết bị IoT, có burst gấp 5 lần bình thường trong vài phút. Chọn các quyết định đúng.",
    "options": [
      "Thiết bị retry với exponential backoff và jitter",
      "Tăng buffer bộ nhớ của gateway lên mức không giới hạn",
      "Giới hạn kích thước buffer trong bộ nhớ ở từng service",
      "Dùng hàng đợi bền vững như Kafka để hấp thụ burst"
    ],
    "correct": [
      "A",
      "C",
      "D"
    ],
    "explanation": "Hàng đợi bền vững có thể hấp thụ burst và giữ dữ liệu để xử lý sau; giới hạn buffer bộ nhớ tránh cạn tài nguyên. Exponential backoff kèm jitter giúp thiết bị retry phân tán thay vì đồng loạt dồn tải lại server.",
    "chapter": 15
  },
  {
    "prompt": "Pipeline Reactor dùng publishOn và onBackpressureBuffer() không tham số, bị OutOfMemoryError khi tải cao. Chọn các nhận định đúng.",
    "options": [
      "onBackpressureBuffer() có giới hạn nhỏ an toàn theo mặc định",
      "Thêm subscribeOn vào pipeline sẽ giải quyết được lỗi OOM",
      "Cần giới hạn kích thước buffer và chọn chiến lược tràn",
      "Nguồn phát không theo demand cần chiến lược tràn rõ ràng"
    ],
    "correct": [
      "C",
      "D"
    ],
    "explanation": "Giới hạn buffer và chọn hành vi khi tràn như drop hoặc error giúp chặn tăng bộ nhớ không giới hạn. Nguồn nóng không tuân theo demand cần chính sách tràn rõ ràng; onBackpressureBuffer() không tham số không tạo giới hạn nhỏ an toàn.",
    "chapter": 15
  },
  {
    "prompt": "Khi hệ thống chậm, client timeout và retry ngay khiến tải tăng gấp đôi; hệ thống không thể tự phục hồi dù nguyên nhân ban đầu đã hết. Biện pháp đúng là gì?",
    "options": [
      "Tắt hoàn toàn timeout ở phía client khi gọi server",
      "Giới hạn số lần retry, dùng backoff kèm jitter",
      "Giảm timeout của client xuống chỉ còn 10 ms",
      "Tăng số lần retry để request chắc chắn thành công"
    ],
    "correct": [
      "B"
    ],
    "explanation": "Đây là retry storm: request timeout bị gửi lại ngay làm tải tăng thêm và giữ hệ thống trong trạng thái quá tải. Giới hạn số lần retry chặn việc khuếch đại tải, backoff giãn các lần thử lại, còn jitter tránh để nhiều client retry cùng lúc. Giảm timeout, tăng retry hoặc tắt timeout đều không giảm được tải hoặc còn làm tình trạng nặng hơn.",
    "chapter": 15
  },
  {
    "prompt": "8 consumer cùng cập nhật bộ đếm trong ConcurrentHashMap cho một vài key rất nóng; thêm consumer không tăng throughput. Hướng xử lý đúng là gì?",
    "options": [
      "Tăng dung lượng hàng đợi đầu vào của các consumer",
      "Thêm Thread.sleep() vào consumer để giảm tranh chấp",
      "Đếm cục bộ ở từng consumer rồi gộp lại định kỳ",
      "Đổi sang HashMap để tránh chi phí đồng bộ của map"
    ],
    "correct": [
      "C"
    ],
    "explanation": "Key nóng gây tranh chấp cập nhật dù ConcurrentHashMap an toàn luồng. LongAdder, gom cục bộ rồi merge, hoặc phân vùng key giúp giảm cạnh tranh trên cùng điểm ghi.",
    "chapter": 15
  },
  {
    "prompt": "Hàng đợi tự cài dùng một monitor chung, producer và consumer đều chờ bằng wait() và đánh thức bằng notify(). Thỉnh thoảng toàn bộ hệ thống treo. Nguyên nhân và cách sửa là gì?",
    "options": [
      "Hàng đợi có kích thước quá nhỏ; cần tăng thêm capacity",
      "notify() đánh thức nhầm thread cùng loại; cần notifyAll()",
      "JVM giới hạn số thread chờ trên monitor; cần giảm số thread",
      "Thiếu từ khóa volatile; cần thêm vào khai báo mảng dữ liệu"
    ],
    "correct": [
      "B"
    ],
    "explanation": "notify() chỉ đánh thức một thread bất kỳ đang chờ trên monitor, nên có thể đánh thức producer thay vì consumer (hoặc ngược lại) và để mọi thread tiếp tục chờ. Dùng notifyAll() để các thread kiểm tra lại điều kiện, hoặc tách điều kiện bằng hai Condition notFull/notEmpty.",
    "chapter": 3
  }
].map(({ options, correct, ...question }, index) => ({
  ...question,
  id: 'e23cn01-' + (index + 1),
  options: options.map((text, i) => ({ id: 'ABCD'[i], label: 'ABCD'[i], text })),
  correctOptionIds: correct,
}));
