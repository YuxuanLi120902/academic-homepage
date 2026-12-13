# Yuxuan Li · 李宇轩

Academic homepage for Yuxuan Li, Tsinghua University.

## Preview

Open `dist/index.html` in a browser. The page, fonts, illustrations, and local PDFs work offline. External links require an internet connection.

## Update the site

- Edit `dist/index.html` to update the biography, publication list, notes, or talks. To add an entry, copy an existing `<article>` in the relevant section.
- Keep research papers under **Publications and Preprints** and AI-generated expository material under **AI-Generated Notes**.
- Put new PDFs in `dist/files/` and link to them using paths such as `files/paper.pdf`. To update the CV, replace `dist/files/yuxuan-li-cv.pdf`.
- Edit `dist/style.css` for layout and typography. The navigation behavior lives in `dist/navigation.js`.

## Check changes

Run the following command with Node.js from the repository root. It checks local files, anchors, PDF signatures, and the placement of papers and notes.

```sh
node tools/check.mjs
```
