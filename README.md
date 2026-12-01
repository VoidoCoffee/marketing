# Voido KPI Tracker

Web theo dõi KPI Marketing theo ngày, tuần, tháng với bảng KPI, kế hoạch, hoàn thành, %. Thêm hoặc xóa đầu mục và thành viên ngay trên giao diện. Không cần cài đặt hay build, chỉ một file `index.html`.

## Đưa lên GitHub Pages

1. Tạo repo mới trên GitHub, ví dụ `voido-kpi-tracker`.
2. Tải `index.html`, `README.md`, `apps-script.gs` lên repo (nút Add file, Upload files).
3. Vào Settings, Pages, chọn Deploy from a branch, nhánh `main`, thư mục `/ (root)`, bấm Save.
4. Sau 1 đến 2 phút, web chạy tại `https://<tên-github>.github.io/voido-kpi-tracker/`.

Repo public thì ai cũng thấy mã nguồn. Dữ liệu KPI không nằm trong repo, chỉ nằm trên trình duyệt hoặc Google Drive của bạn.

## Bật dữ liệu dùng chung (cả team thấy cùng số liệu)

Mặc định dữ liệu lưu trên trình duyệt của từng người. Để cả team dùng chung:

1. Vào script.google.com, tạo dự án mới, dán nội dung `apps-script.gs`.
2. Bấm Deploy, New deployment, loại Web app. Execute as: Me. Who has access: Anyone. Bấm Deploy và cho phép quyền truy cập Drive.
3. Sao chép Web app URL (kết thúc bằng `/exec`).
4. Mở web, bấm Đồng bộ, dán URL. Mọi người trong team làm tương tự với cùng URL.

Web tự cập nhật mỗi 30 giây. Bất kỳ ai có URL đều đọc và ghi được dữ liệu, nên chỉ chia sẻ URL trong nội bộ team. Nếu hai người sửa cùng lúc, bản lưu sau cùng được giữ.

## Cách dùng

- Chọn Ngày, Tuần hoặc Tháng và chọn ngày cần xem.
- Ở chế độ Ngày, nhập số vào cột Hoàn thành. Tuần và Tháng tự cộng dồn hoặc lấy trung bình.
- Cột Kế hoạch gốc là kế hoạch mỗi tuần. Kế hoạch ngày, tuần, tháng tính theo số ngày làm việc (thứ Hai đến thứ Bảy).
- Thêm đầu mục ở form phía dưới bảng. Chọn Cộng dồn cho số lượng (bài đăng, mess, lead) và Trung bình cho tỷ lệ, chi phí trên đơn vị. Tỷ lệ nhập số phần trăm, ví dụ 90.
- Đầu mục có chiều Thấp hơn là tốt (CPMess, CPL, số vòng sửa) tính % bằng kế hoạch chia hoàn thành.
- Tab **Tổng quan** hiện % trung bình của từng người và cả team, số hạng mục hoàn thành và chi tiết từng đầu mục theo kỳ đang xem.
- Mục **Hạng mục đã hoàn thành** ở mỗi thành viên: nhập tên hạng mục, ngày, số lượng. Gắn vào đầu mục cộng dồn thì số lượng tự cộng vào cột Hoàn thành.
- Xuất JSON để sao lưu, Nhập JSON để khôi phục.

Các kế hoạch có sẵn của Hạnh và Anh là đề xuất khởi điểm, cần Marketing Manager xác nhận. Các kế hoạch còn trống cần nhập số thực.
