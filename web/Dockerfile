# ----------- Builder ----------
FROM node:22-alpine AS builder

WORKDIR /usr/src/app

COPY package.json    .
COPY yarn.lock       .
COPY .env.production .
COPY src             src
COPY index.html     .
COPY vite.config.js .
COPY public          public

RUN yarn install --frozen-lockfile
RUN yarn build

# ----------- Production ----------
FROM nginx

COPY --from=builder /usr/src/app/build/ /usr/share/nginx/html
COPY                .version            /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
