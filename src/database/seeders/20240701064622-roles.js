'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    return queryInterface.bulkInsert('roles', [
      {
        id: 1,
        value: 'role_1',
        description: 'Club Manager',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        value: 'role_2',
        description: 'Ref Responsible',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        value: 'role_3',
        description: 'Officials Responsible',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 4,
        value: 'role_4',
        description: 'Other Club Role',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 5,
        value: 'role_5',
        description: 'Head Coach',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 6,
        value: 'role_6',
        description: 'Assistant Coach',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 7,
        value: 'role_7',
        description: 'Team Manager',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 8,
        value: 'role_8',
        description: 'Player',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 9,
        value: 'role_9',
        description: 'Parent',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 10,
        value: 'role_10',
        description: 'Volunteer',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 11,
        value: 'role_11',
        description: 'Referee',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 12,
        value: 'role_12',
        description: 'Club Chairman',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 13,
        value: 'role_13',
        description: 'Club Finance',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 100,
        value: 'role_100',
        description: 'Association Admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 101,
        value: 'role_101',
        description: 'Association Ref Admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 102,
        value: 'role_102',
        description: 'Association Coach Admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 1000,
        value: 'role_1000',
        description: 'Super Admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    return queryInterface.bulkDelete('roles', null, {});
  },
};
