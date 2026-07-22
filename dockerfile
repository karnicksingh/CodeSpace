FROM node:20-alpine as frontend-builder

COPY ./Frontend  /app

WORKDIR /app

RUN npm install

RUN npm run build

#Build backend

FROM node:20-alpine

COPY ./Backend  /app

WORKDIR /app

COPY --from=frontend-builder /app/dist /app/public

RUN npm install

CMD ["node" , "server.js"]