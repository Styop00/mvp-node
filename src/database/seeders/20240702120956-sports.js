'use strict';

/** @type {import("sequelize-cli").Migration} */
module.exports = {
  async up(queryInterface) {
    return queryInterface.bulkInsert('sports', [
      {
        id: 1,
        name: 'Basketball',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        name: 'Volleyball',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        name: 'Floorball',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 4,
        name: 'American Football',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    return queryInterface.bulkDelete('sports', null, {});
  },
};
