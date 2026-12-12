# Astro Starter Kit: Minimal

## GitHub Pages deployment

The site is configured for `https://GralastairBean.github.io/really-really/`.
To publish it:

1. Create an empty GitHub repository named `really-really` under `GralastairBean`.
   Do not initialize it with a README, license, or `.gitignore`.
2. In that repository, open **Settings > Pages** and set **Source** to
   **GitHub Actions**.
3. From this project's terminal, commit your changes and push the `main` branch:

   ```sh
   git add .
   git commit -m "Configure GitHub Pages deployment"
   git branch -M main
   git remote add origin https://github.com/GralastairBean/really-really.git
   git push -u origin main
   ```

4. Check the **Actions** tab for the deployment result. Each subsequent push to
   `main` deploys automatically; the workflow can also be run manually.

The current checkout is the Astro starter, not the blog: it has no content
collection, post layout, or post route yet. Links and public asset URLs added
later must include `import.meta.env.BASE_URL` for the `/really-really` base.

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
