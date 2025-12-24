'use strict';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const bcrypt = require('bcryptjs');

/** @type {import("sequelize-cli").Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('users', [
      {
        email: 'mvpadmin@admin.com',
        password: await bcrypt.hash('mvpadmin123', 10),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);

    const user = await queryInterface.sequelize.query(
      "SELECT id FROM users WHERE email like '%mvpadmin@admin.com%'",
      {
        type: Sequelize.QueryTypes.SELECT,
      },
    );

    return queryInterface.bulkInsert('user_roles', [
      {
        userId: user[0].id,
        roleId: 1000,
        userRoleApprovedByUserId: 1,
        clubId: null,
        teamId: null,
        seasonSportId: null,
        userRoleSpec: '',
      },
    ]);
  },

  async down(queryInterface) {
    return queryInterface.bulkDelete(
      'users',
      { email: 'mvpadmin@admin.com' },
      {},
    );
  },
};
