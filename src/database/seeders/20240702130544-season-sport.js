'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    return queryInterface.bulkInsert('season_sport', [
      {
        id: 1,
        seasonId: 1,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        seasonId: 2,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        seasonId: 3,
        sportId: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 4,
        seasonId: 4,
        sportId: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 5,
        seasonId: 5,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 6,
        seasonId: 6,
        sportId: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 7,
        seasonId: 7,
        sportId: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 8,
        seasonId: 8,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 9,
        seasonId: 9,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 10,
        seasonId: 10,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 11,
        seasonId: 11,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 12,
        seasonId: 12,
        sportId: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 13,
        seasonId: 13,
        sportId: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 14,
        seasonId: 14,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 15,
        seasonId: 15,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 16,
        seasonId: 16,
        sportId: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 17,
        seasonId: 17,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 18,
        seasonId: 18,
        sportId: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 19,
        seasonId: 19,
        sportId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 20,
        seasonId: 20,
        sportId: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    return queryInterface.bulkDelete('season_sport', null, {});
  },
};
