# Storybook Integration in the Web App

[Storybook](https://storybook.js.org/docs) is a powerful tool for developing and testing UI components in isolation.

## Initialization

In non-Nx environments, you can set up Storybook using:

```shell
pnpm create storybook@latest
```

However, since in this project I uses Nx, I should use the Nx generator to configure Storybook. but before that [`@nx/storybook/plugin`](https://nx.dev/docs/technologies/test-tools/storybook/introduction) should be installed first. to install this plugin configured in nx

```shell
nx add @nx/storybook
```

```shell
nx g @nx/storybook:configuration <your-project-name>
```

This command will set up Storybook according to Nx best practices for your specified project.
