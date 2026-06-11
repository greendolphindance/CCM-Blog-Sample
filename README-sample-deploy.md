# Sample Blog Deployment

This is the HR-safe sample copy of the blog. It keeps the original Hexo theme,
styles, assets, and music player, while replacing private content with sample
posts and placeholder page data.

## Vercel setup

1. Push this `blog-sample` directory to a new GitHub repository, for example
   `green-dolphin-dance-sample`.
2. In Vercel, import that repository as a new project.
3. Use these settings:
   - Framework Preset: Other
   - Install Command: `npm ci`
   - Build Command: `npm run build`
   - Output Directory: `public`
4. Set the Vercel project name to `green-dolphin-dance-sample` if available.
   The default free domain will then be:
   `https://green-dolphin-dance-sample.vercel.app`

If Vercel assigns a different free domain, update `url` in `_config.yml` to
that final `https://*.vercel.app` URL and redeploy.

## Local verification

```sh
npm run clean
npm run build
npm run server -- -p 4010
```
