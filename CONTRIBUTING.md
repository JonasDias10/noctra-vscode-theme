# Contributing

## Development

```sh
yarn install
yarn lint
yarn package
```

Press `F5` to open a window with the theme loaded.

## Releasing

Run **Actions > Release** on GitHub and pick `patch`, `minor` or `major`. The workflow bumps the version, updates the changelog, publishes to the Marketplace and creates the GitHub release.

Publishing uses a [Trusted Publishing](https://code.visualstudio.com/api/working-with-extensions/publishing-extension) policy on the `jonasdias10` publisher, bound to this repository and `publish.yml`.
