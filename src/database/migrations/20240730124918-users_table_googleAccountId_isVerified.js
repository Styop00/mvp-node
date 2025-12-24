'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    queryInterface.addColumn("users", "isVerified",{
      type: Sequelize.DataTypes.BOOLEAN,
      nullable: true,
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('users', 'isVerified');
  }
};
