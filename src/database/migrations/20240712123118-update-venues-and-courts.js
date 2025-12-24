'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.addConstraint('courts', {
      fields: ['venueId'],
      type: 'foreign key',
      name: 'fk_courts_venue',
      references: {
        table: 'venues',
        field: 'id',
      },
      onDelete: 'cascade',
      onUpdate: 'cascade',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeConstraint('courts', 'fk_courts_venue');
  },
};
