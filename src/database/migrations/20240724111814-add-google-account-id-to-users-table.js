'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'googleAccountId', {
      type: Sequelize.DataTypes.STRING,
      nullable: true,
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('users', 'googleAccountId');
  },
};
