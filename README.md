# Noctra

A minimal OLED black theme for Visual Studio Code with vivid syntax colors.

![Noctra theme preview](assets/screenshot.png)

## Install

Open Quick Open (`Ctrl+P` / `Cmd+P`), run `ext install jonasdias10.noctra-theme`, then pick **Noctra** in **Preferences: Color Theme**.

## Palette

| Role | Color |
| --- | --- |
| Background | `#000000` |
| Foreground | `#E6E8EE` |
| Comment | `#6E7AAE` |
| Keyword | `#FF4FB8` |
| Function | `#36F97A` |
| Type | `#4DE3FF` |
| Constant | `#B58CFF` |
| Parameter | `#FFA24A` |
| String | `#F6FF6B` |
| Error | `#FF4D62` |

## Development

```sh
yarn install
yarn lint
yarn package
```

Press `F5` to open a window with the theme loaded.

## Publishing

1. Create the publisher `jonasdias10` at https://marketplace.visualstudio.com/manage.
2. For the first release, run `yarn package` and upload the `.vsix` on that page.
3. For later releases, add a GitHub Actions Trusted Publishing policy to the publisher for this repository and the `publish.yml` workflow. Then run **Actions > Release** on GitHub and pick `patch`, `minor` or `major`. It bumps the version, updates the changelog, publishes and creates the GitHub release.

See the [publishing guide](https://code.visualstudio.com/api/working-with-extensions/publishing-extension) for details.
