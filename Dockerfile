FROM 172.16.21.30:8082/node:22.12.0-alpine AS stage1

WORKDIR /usr/src/app

COPY . /usr/src/app

RUN npm config set registry http://upm/repository/npm3/

RUN npm install --loglevel verbose -g vite@8.2.2

RUN npm install --loglevel verbose --force

RUN npm run build

FROM scratch AS export-stage

COPY --from=stage1 /usr/src/app/dist  /dist