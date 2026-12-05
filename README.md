# Clifford Nelson portfolio

The existing React portfolio, including the editorial case studies and animated route transitions.

## Local setup

Use Node.js 22 or 24 and npm. Run `npm install`, then `npm start`.

The home, About, editorial case studies and December 2026 vetted resume (including a local PDF) work without Contentful. Legacy project pages and CMS imagery still need read-only Content Delivery API configuration:

1. Copy `.env.example` to `.env.local`.
2. Set `REACT_APP_CONTENTFUL_SPACE_ID` and `REACT_APP_CONTENTFUL_DELIVERY_TOKEN` to the existing space and **read-only delivery** token.
3. Restart the development server after changing environment variables.

These values are bundled into the browser application. Never supply a management token, preview token, or other private credential. Do not commit `.env.local`.

If you previously used the ignored `src/services/config.js`, move its existing `space` and `accessToken` values into `.env.local`. Deployment builds must set these two environment variables before building to retain live CMS content. No Contentful data changes are required.

## Verification

- `CI=true npm test -- --watchAll=false --runInBand`
- `npm run build`
- `npm start` for desktop/mobile checks

Before publishing, verify the configured CMS resume and legacy projects, direct links, rapid navigation/Back/Forward, and the mobile menu across the 768px breakpoint. Also review case-study copy and resume dates with the owner.

## Release lanes

- Feature work merges into `mad` for preview and owner review.
- GitHub Pages is the **review lane** at https://commander-clifford.github.io/portfolio_2022/. `npm run preview:pages` makes a subpath-aware, noindex build with direct route entry pages and no CNAME. `npm run publish:preview` is restricted to the MAD branch and updates only the existing `gh-pages` publishing branch.
- `main` remains the production source; production is manually deployed to clifford.codes after owner approval. Build from the approved main commit with the normal production build command, never run the MAD publishing command.
- Pages currently uses its existing branch-source publishing configuration; no repository setting or production DNS change is needed. Automated GitHub Actions deployments remain a separately reviewed future change.

The current preview contains publicly reviewable career copy, latest PDF, existing public artifacts and a grouped public-safe archive. Internal case materials, private links and application drafts remain excluded.

---

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

Private review deployment: after a successful build, run `node scripts/prepare-review-routes.mjs` for direct navigation to the selected SPA routes. Review artifacts remain private; public clifford.codes is not replaced.
