'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    return queryInterface.bulkInsert('seasons', [
      {
        id: 1,
        name: '2019/2020',
        organizerId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        name: '2020/2021',
        organizerId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        name: '2020/2021',
        organizerId: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 4,
        name: '2020/2021',
        organizerId: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 5,
        name: '2021/2022',
        organizerId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 6,
        name: '2021/2022',
        organizerId: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 7,
        name: '2021/2022',
        organizerId: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 8,
        name: '2021/2022',
        organizerId: 5,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 9,
        name: '2021/2022',
        organizerId: 6,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 10,
        name: '2021/2022',
        organizerId: 7,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 11,
        name: '2022/2023',
        organizerId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 12,
        name: '2022/2023',
        organizerId: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 13,
        name: '2022/2023',
        organizerId: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 14,
        name: '2022/2023',
        organizerId: 6,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 15,
        name: '2022/2023',
        organizerId: 7,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 16,
        name: '2022/2023',
        organizerId: 8,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 17,
        name: '2023/2024',
        organizerId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 18,
        name: '2023/2024',
        organizerId: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 19,
        name: '2024/2025',
        organizerId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 20,
        name: '2024/2025',
        organizerId: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    return queryInterface.bulkDelete('seasons', null, {});
  },
};
