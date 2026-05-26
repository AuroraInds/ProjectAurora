<p align="center">
  <img src="public/banner_v1.jpg" alt="Project Aurora" width="100%">
</p>

# Project Aurora

<p align="center">
  <a href="#"><img src="https://img.shields.io/badge/Version-1.0.0-FF0000?style=for-the-badge" alt="Version"></a>
  <a href="#"><img src="https://img.shields.io/badge/Status-Development-FF2?style=for-the-badge" alt="In development"></a>
  <a href="#"><img src="https://img.shields.io/badge/Lang-Vietnamese-red?style=for-the-badge" alt="Vietnamese"></a>
  <a href="#"><img src="https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord"></a>
</p>

> Dự án được cá nhân duy trì nên cập nhật thường xuyên rất khó xảy ra.

Link tới các trang:

<table>
<tr><th>Link</th><th>Mô tả</th></tr>
<tr><td><a href="#">ALVNG-FE</a></td><td>Frontend của dự án</td></tr>
<tr><td><a href="#">ALVNG-Data</a></td><td>Github repo chứa dữ liệu AL dưới dạng JSON</td></tr>
</table>

## Project Aurora là gì?

<p align="center">
<img src="./public/Aurora.png" width="50%">
</p>

Dự án Aurora là dự án website lai giữa wiki và guide vietsub mã nguồn mở cho game gacha wibu thuần lọ "Azur Lane" được phát triển bởi Manjuu và Yongshi. Dự án bắt đầu từ cuối tháng 9/2024, do vấn đề cá nhân nên dự án bị bỏ và được bắt đầu lại vào đầu năm 2026.

Tên dự án ban đầu là Artemis (từ Danmachi) sau được đổi thành Aurora (Tuần dương hạm hạng nhẹ lớp Arethusa), mi wifi.

Codebase được viết lại dưới sự trợ giúp của AI nhưng đây không phải vibe code.

<table>
<tr><th>Model</th><th>Publisher</th><th>Role</th></tr>
<tr><td>negentropy-claude-opus-4.7-9b</td>
<td>Jackrong</td>
<td>Local reasoning/planning</td></tr>
<tr><td>GLM 5.1</td>
<td>Z.ai</td>
<td>Cloud reasoning/planning/agent (BE)</td></tr>
<tr><td>Kimi K2.6</td>
<td>Moonshot AI</td>
<td>Cloud agent (FE)</td></tr>
<tr><td>Qwopus3.5-9b-coder-mtp</td>
<td>Jackrong</td>
<td>Local coding assistant</td></tr>
<tr><td>MiMo-V2.5-Pro</td>
<td>Xiaomi</td>
<td>Cloud agent (BE, FE)</td></tr>
<tr><td>nemotron-3-super</td>
<td>Nvidia</td>
<td>Cloud agent (BE, FE)</td></tr>
<tr><td>Hy-MT2-1.8b</td>
<td>Tencent</td>
<td>Translation</td></tr>
<tr><td>Hy-MT2-7b</td>
<td>Tencent</td>
<td>Translation</td></tr>
</table>

Đối tượng dự án này hướng đến là người mới chơi, khách du lịch, người mù tiếng Anh và skip hướng dẫn.

## Dữ liệu từ đâu mà có ?

Dữ liệu được đào ra từ repo data thô [Azur Lane Raw Data](https://github.com/AzurLaneTools/AzurLaneData) bằng parser và formatter nhà trồng. Sử dụng dữ liệu từ [Azur Lane English Wiki](azurlane.koumakan.jp/wiki/Azur_Lane_Wiki) và [MrLar's AzurLaneData](https://github.com/MrLar/AzurLaneData) để đối chiếu tính chính xác.  
Cấu trúc và tính đầy đủ của dữ liệu được tối giản, gọn và nhẹ hơn dữ liệu của MrLar. Chi tiết vui lòng đọc tài liệu từ repo ALVNG-Data.

> [!CAUTION]
> Dữ liệu được xây dựng không nhằm mục đích thay thế Wiki/Database

## Tech Stack

MERN Stack (phiên bản người nghèo):

- Vite + React 19 (no Typescript)
- Mongodb Atlas M0 cluster
- Nodejs server

<sub>Typescript is overrated lol</sub>

## Services

Các dịch vụ được sử dụng:

<table>
<tr><th>Dịch vụ</th><th>Mô tả</th><th>Miễn phí ?</th></tr>
<tr><td>Vercel</td>
<td>Frontend hosting</td><td>Có</td></tr>
<tr><td>Vercel</td>
<td>Backend hosting</td><td>Có</td></tr>
<tr><td>Mongodb Atlas</td>
<td>Cloud database</td><td>Có</td></tr>
<tr><td>Cloudinary</td>
<td>Image storage</td><td>Có</td></tr>
</table>

## Credits

- Tôi - Teka
- Nhân cách khác của tôi - GoonKingSaiGon
- Dev của Azur Lane
- Dev của các trang được đính kèm link sau:
  - [Azur Lane English Wiki](https://azurlane.koumakan.jp/wiki/Azur_Lane_Wiki)
  - [Azur Lane Japanese Wiki](https://azurlane.wikiru.jp/)
  - [Azur Lane Chinese Wiki](https://azurlane.wikiru.jp/)
  - [Slaimuda's EN Community Tier List](https://slaimuda.github.io/ectl/#/home)
  - [Samheart564's EN Community Guide](https://samheart564.github.io/ECGC/)
  - [Nagami's AL Utility](https://azurlane.nagami.moe/)
  - [Suchiguma's Guide](https://suchiguma.github.io/home/home-page)

<b>Honorable mention:</b>  
Xiaomi tài trợ cho Gitlawb Opengateway cung cấp vô hạn token miễn phí sử dụng mimo-v2.5-pro cho cả thế giới trong 14 ngày.

## Miễn trừ trách nhiệm

> [!IMPORTANT]
> Dữ liệu và hình ảnh được sử dụng cho dự án này thuộc về các công ty sau:
>
> © Manjuu Co.,Ltd. & YongShi Co.,Ltd.
>
> © Yostar, Inc.
>
> Tôi không sở hữu bất kỳ hình ảnh hay dữ liệu trong dự án này.

> [!CAUTION]
> Nội dung của dự án này cũng như game Azur Lane không liên quan đến chính trị thế giới thực.
>
> Dự án không có bất kỳ chức năng thu thập và lưu trữ thông tin cá nhân nào.
>
> Dự án không chứa quảng cáo để kiếm lợi nhuận cá nhân.

## License

MIT
