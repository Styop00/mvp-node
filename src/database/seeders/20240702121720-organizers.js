'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    return queryInterface.bulkInsert('organizers', [
      {
        id: 1,
        name: 'DBBF',
        invoicePrefix: 'DBBF',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        name: 'DVBF',
        invoicePrefix: 'DVBF',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 4,
        name: 'DFF',
        invoicePrefix: 'DFF',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 5,
        name: 'LBA',
        invoicePrefix: 'LBA',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 6,
        name: 'OldboysDM',
        invoicePrefix: 'OBDM',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 7,
        name: 'Hørsholm Cup',
        invoicePrefix: 'HCUP',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 8,
        name: 'DAFF',
        invoicePrefix: 'DAFF',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    return queryInterface.bulkDelete('organizers', null, {});
  },
};
