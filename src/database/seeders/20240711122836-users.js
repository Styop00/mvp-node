'use strict';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const emails = [
      'club_manager@test.com',
      'ref_responsible@test.com',
      'officials_responsible@test.com',
      'other_club_role@test.com',
      'head_coach@test.com',
      'assistant_coach@test.com',
      'team_manager@test.com',
      'player@test.com',
      'parent@test.com',
      'volunteer@test.com',
      'referee@test.com',
      'club_chairman@test.com',
      'club_finance@test.com',
      'association_admin@test.com',
      'association_ref_admin@test.com',
      'association_coach_admin@test.com',
    ];
    let data = [];
    const password = await bcrypt.hash('mvpadmin123', 10);
    for (const element of emails) {
      data.push({
        email: element,
        password: password,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
    await queryInterface.bulkInsert('users', data);
    const fields = {
      userRoleApprovedByUserId: 1,
      clubId: null,
      teamId: null,
      seasonSportId: null,
      userRoleSpec: '',
    };

    const users = await queryInterface.sequelize.query(
      `SELECT id FROM users WHERE email IN (${emails.map((email) => `'${email}'`).join(', ')})`,
      {
        type: Sequelize.QueryTypes.SELECT,
      },
    );

    const roles = await queryInterface.sequelize.query('SELECT id FROM roles', {
      type: Sequelize.QueryTypes.SELECT,
    });
    const userRoles = users.map((user, index) => ({
      userId: user.id,
      roleId: roles[index].id,
      ...fields,
    }));
    await queryInterface.bulkInsert('user_roles', userRoles);
  },

  async down(queryInterface) {
    return queryInterface.bulkDelete('users', null, {});
  },
};
