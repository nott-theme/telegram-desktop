# NOTT for Telegram Desktop

Nótt, Rökkr and Dagr, the dark, graphite and light variants of [NOTT theme](https://github.com/nott-theme/nott), for Telegram Desktop.

<!-- screenshots -->
<p><img src="images/nott.png" alt="NOTT Nótt in Telegram Desktop"></p>

<p><img src="images/rokkr.png" alt="NOTT Rökkr in Telegram Desktop"></p>

<p><img src="images/dagr.png" alt="NOTT Dagr in Telegram Desktop"></p>
<!-- /screenshots -->

## Install

Download [`NOTT Nótt.tdesktop-theme`](./NOTT%20Nótt.tdesktop-theme), [`NOTT Rökkr.tdesktop-theme`](./NOTT%20Rökkr.tdesktop-theme) or [`NOTT Dagr.tdesktop-theme`](./NOTT%20Dagr.tdesktop-theme) and open it with Telegram Desktop. Click **Apply this theme** in the preview, then **Keep changes**.

### Chat background

The theme sets colours only, not a picture. For the picture behind the chats, download **Shift** from [nott-theme/wallpapers](https://github.com/nott-theme/wallpapers) or [nottlab.org/theme](https://nottlab.org/theme#wallpapers): `nott/shift-desktop.png` for Nótt, `rokkr/shift-desktop.png` for Rökkr, `dagr/shift-desktop.png` for Dagr. Then set it in **Settings → Chat Settings → Choose from file**.

## Manual install

1. Download the `.tdesktop-theme` file for the variant you want.
2. In Telegram Desktop, open **Settings → Chat Settings**.
3. In the chat background section, click **Choose from file** and select the downloaded file. Telegram accepts theme files there as well as pictures.
4. Click **Keep changes**. To go back, choose another theme in **Chat Settings**.

The theme sets a flat chat background. Pictures drawn for NOTT are in [nott-theme/wallpapers](https://github.com/nott-theme/wallpapers).

## Contributing

Issues and pull requests are welcome. The colours come from the palette in [nott-theme/nott](https://github.com/nott-theme/nott), so a colour change starts there.

With Node.js 18 or later, run `node scripts/build.mjs` to rebuild the three themes and the contrast table. Run `node scripts/build.mjs --check` to check them without writing files. No packages are needed.

## License

[MIT](./LICENSE)
