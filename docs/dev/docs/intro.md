---
sidebar_position: 1
---

# Introduction

This is dev docs for Myglish App. how I have built it. which technologies I have used and everything about this personal project.

Myglish is an app to practice english with cool features like auto card generation using AI.

## Source Code

This is an open source project to make it available for everybody also as my showcase.
github: [rrosnik/myglish](https:github.com/rrosnik/myglish)

## Monorepo project

this is a mono repo project which means all the source code for app, admin panel, docs and everything related to this Myglish project is maintaning in one repository. I have used Nx as mono repo management package.
packages:

- lib/schema
- libs/types
- apps/web
- apps/ admin

and so on.

> instead of importing types in each file that I need those types I just deined the type package to the tsconfig so all the types were available in entire project

## Development stack

- UI

  - Material UI
  - Storyybook

- typescript
- react
- zod
- nx
- firebase:
  - for storage
  - authentication
  - OAuth
  - Push Notification
- and so on
