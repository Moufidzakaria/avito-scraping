FROM apify/actor-node-playwright:20

WORKDIR /usr/src/app

COPY package*.json ./

ENV npm_config_unsafe_perm=true

RUN npm ci --omit=dev

COPY . ./

CMD ["npm", "start"]