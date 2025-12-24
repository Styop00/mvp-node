// eslint-disable-next-line @typescript-eslint/no-var-requires
const env = require('dotenv');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const fs = require('fs');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const path = require('path');

module.exports = {
  username: env.config({ path: '.env' }).parsed.POSTGRES_USER,
  password: env.config({ path: '.env' }).parsed.POSTGRES_PASSWORD,
  database: env.config({ path: '.env' }).parsed.POSTGRES_DB,
  host: env.config({ path: '.env' }).parsed.POSTGRES_HOST,
  dialect: 'postgres',
  port: env.config({ path: '.env' }).parsed.POSTGRES_PORT,
  migrationStorageTableName: 'migrations',
  dialectOptions: {
    ssl:
      env.config({ path: '.env' }).parsed.NOD_ENV === 'prod' ||
      env.config({ path: '.env' }).parsed.NOD_ENV === 'staging'
        ? {
            require: true,
            rejectUnauthorized: false,
            ca: fs.readFileSync(path.resolve('certs/eu-west-1-bundle_1.pem')),
          }
        : false,
  },
};
