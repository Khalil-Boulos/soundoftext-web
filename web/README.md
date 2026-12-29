Sound of Text
---

[Sound of Text](https://soundoftext.com) is a website built to help language
learners convert text into audio using Google's TTS Engine.

This repository contains the Web App for soundoftext.com.

# Usage

You can pull this repository as a **docker image**:

```
docker pull soundoftext/web
```

When run, it will automatically connect to the official api. If you want to
connect to your own api, you will need to build your own docker image, as all
the files in the image are meant to be served as a static site.

# Development

## Enforced Standards

Using Prettier is enforced in this repository. If your commit fails, simply run
`yarn prettier` to auto-format all files in-place.

## Prerequisites

### Node

Node 22.22.2 or newer.

### Yarn Dependencies

```
yarn
```

### Configuration

You will likely need to change the development configuration file to meet your
own needs. Use your favorite editor to edit the `.env.development` file.

## Run Locally

To start the development server:

```
yarn start
```

Then open http://localhost:3000.

## Checks

```
yarn test
yarn build
```

# Deployment

## Configuration

You will likely need to change the production configuration file:
`.env.production`.

- `VITE_SOUNDS_API`: root api for sounds creation

The value is built into the site, so rebuild after changing it.

## Manual Deployment

You might want to deploy manually if you want to skip tests or do a major/minor
version bump.

To do a version bump and deployment:

```
yarn version --patch # other options: --minor, --major
yarn deploy
```
