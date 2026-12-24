# Edison Malasan

A React and TypeScript portfolio built with Vite. The site pairs a native scrolling document with an interactive SVG print. No remote fonts or animation runtimes are required.

## Local development

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` to check the code and generate the static site in `dist/`. Run `npm run preview` to inspect that build.

## Working on the site

- [Content](src/content.ts) holds projects, technologies, credentials and contact destinations. Keep private repository links out of the rendered interface. Assets live in [public](public).
- [Print geometry](src/print.ts) samples each shape at matching points. [Opening](src/Opening.tsx) interpolates the resulting cubic curves and positions the print as the O in WORK.
- [Motion](src/motion.ts) reads each scene’s bounds once per frame and skips offscreen work. The system motion preference removes the pin, loop and scroll transforms. The pause button controls the opening rotation independently.
- [Viewer](src/Viewer.tsx) uses a native modal dialog for projects, navigation, résumé and booking. The external frames load on demand and have direct links.

## Interaction checks

Scroll forward and backward during the opening reveal. Switch shapes before the previous morph finishes. Try each project filter, open a cover, press Escape during expansion and immediately open another. Check focus restoration and the contact links with the keyboard. Repeat at a narrow viewport and with reduced motion enabled.
