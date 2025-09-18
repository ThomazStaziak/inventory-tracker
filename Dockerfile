FROM node:alpine

WORKDIR /usr/src/app

COPY --chown=node:node package.json ./
COPY --chown=node:node package-lock.json ./
COPY --chown=node:node prisma ./prisma/

RUN npm ci

COPY --chown=node:node . .

ENV NEXT_TELEMETRY_DISABLED 1

USER node

CMD [  "npm", "run", "dev:migrate" ]