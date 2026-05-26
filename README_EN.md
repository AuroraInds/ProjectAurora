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

> I have absolutely no idea why you would read this README. If you need English data, go see MrLar's data repo.  
> This repo rarely receives regular updates.

Link to another pages:

<table>
<tr><th>Link</th><th>Desc</th></tr>
<tr><td><a href="#">ALVNG-FE</a></td><td>Frontend of this repo</td></tr>
<tr><td><a href="#">ALVNG-Data</a></td><td>Github repo store data in JSON format (Vietsub)</td></tr>
</table>

## What is Project Aurora?

Project Aurora is an open-source Vietnamese wiki & guide website created specifically for the Chinese mobile gacha game "Azur Lane" developed by Manjuu and Yongshi. The project started in late September 2024, was abandoned due to personal issues, and restarted in early 2026.

The original project name was Artemis (from Danmachi), later changed to Aurora (Arethusa-class Bri'ish light cruiser), mi wifi.

The codebase was rewritten with AI assistance, but not vibe coding.

<table>
<tr><th>Model</th><th>Publisher</th><th>Role</th></tr>
<tr><td>negentropy-claude-opus-4.7-9b</td>
<td>Jackrong</td>
<td>Local reasoning/planning</td></tr>
<tr><td>GLM 5.1</td>
<td>Z.ai</td>
<td>Cloud reasoning/planning/agent</td></tr>
<tr><td>Qwopus3.5-9b-coder-mtp</td>
<td>Jackrong</td>
<td>Local coding assistant</td></tr>
<tr><td>mimo-v2.5-pro</td>
<td>Xiaomi</td>
<td>Cloud agent</td></tr>
<tr><td>nemotron-3-super</td>
<td>Nvidia</td>
<td>Cloud agent</td></tr>
<tr><td>Hy-MT2-1.8b</td>
<td>Tencent</td>
<td>Translation</td></tr>
<tr><td>Hy-MT2-7b</td>
<td>Tencent</td>
<td>Translation</td></tr>
</table>

This project targets beginners, tourists, people who don't speak English, and those who skip tutorials.

## Where does this data come from ?

Data was extracted from the raw data repository [Azur Lane Raw Data](https://github.com/AzurLaneTools/AzurLaneData) using homemade parser and formatter. Data from [Azur Lane English Wiki](azurlane.koumakan.jp/wiki/Azur_Lane_Wiki) and [MrLar's AzurLaneData](https://github.com/MrLar/AzurLaneData) were used for verification.

The data structure are simplified, lighter than MrLar's data suitable for building small-scale website. For details, please refer to the documentation from the ALVNG-Data repository.

> [!CAUTION]
> The data presented is not intended to replace Wikis/Databases; please consider this before using it.

## Tech Stack

MERN Stack (poor man version):

- Vite + React 19 (no Typescript)
- Mongodb Atlas M0 cluster
- Nodejs server

<sub>Typescript is overrated lol</sub>

## Services

Services used:

<table>
<tr><th>Services</th><th>Desc</th><th>Free ?</th></tr>
<tr><td>Vercel</td>
<td>Frontend hosting</td><td>YES</td></tr>
<tr><td>Vercel</td>
<td>Backend hosting</td><td>YES</td></tr>
<tr><td>Mongodb Atlas</td>
<td>Cloud database</td><td>YES</td></tr>
<tr><td>Cloudinary</td>
<td>Image storage</td><td>YES</td></tr>
</table>

## Credits

- Me - Teka
- My other personality - GoonKingSaiGon
- Azur Lane's developers
- Developers of the pages linked below:
  - [Azur Lane English Wiki](https://azurlane.koumakan.jp/wiki/Azur_Lane_Wiki)
  - [Azur Lane Japanese Wiki](https://azurlane.wikiru.jp/)
  - [Azur Lane Chinese Wiki](https://azurlane.wikiru.jp/)
  - [Slaimuda's EN Community Tier List](https://slaimuda.github.io/ectl/#/home)
  - [Samheart564's EN Community Guide](https://samheart564.github.io/ECGC/)
  - [Nagami's AL Utility](https://azurlane.nagami.moe/)
  - [Suchiguma's Guide](https://suchiguma.github.io/home/home-page)

Honorable mention:  
Sincere thanks to Xiaomi and Gitlawb Opengateway for providing unlimited free tokens to use mimo-v2.5-pro for 14 days.

## Disclaimer

> [!IMPORTANT]
> The data and images used for this project belong to the following companies:
>
> © Manjuu Co.,Ltd. & YongShi Co.,Ltd.
>
> © Yostar, Inc.
>
> I do not own any of the images or data in this project.

> [!CAUTION]
> The content of this project, as well as the game Azur Lane, is not related to real-world politics.
>
> The project does not have any function for collecting and storing personal information.
>
> The project does not contain advertisements for personal profit.

## License

MIT
