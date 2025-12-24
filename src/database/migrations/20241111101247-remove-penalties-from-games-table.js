'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    return queryInterface.sequelize.transaction((t) => {
      return Promise.all([
        queryInterface.removeColumn('games', 'homePenalty1', {
          transaction: t,
        }),
        queryInterface.removeColumn('games', 'homePenalty2', {
          transaction: t,
        }),
        queryInterface.removeColumn('games', 'homePenalty3', {
          transaction: t,
        }),
        queryInterface.removeColumn('games', 'homePenalty4', {
          transaction: t,
        }),
        queryInterface.removeColumn('games', 'awayPenalty1', {
          transaction: t,
        }),
        queryInterface.removeColumn('games', 'awayPenalty2', {
          transaction: t,
        }),
        queryInterface.removeColumn('games', 'awayPenalty3', {
          transaction: t,
        }),
        queryInterface.removeColumn('games', 'awayPenalty4', {
          transaction: t,
        }),
      ]);
    });
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction((t) => {
      return Promise.all([
        queryInterface.addColumn(
          'games',
          'homePenalty1',
          {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: true,
          },
          { transaction: t },
        ),
        queryInterface.addColumn(
          'games',
          'homePenalty2',
          {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: true,
          },
          { transaction: t },
        ),
        queryInterface.addColumn(
          'games',
          'homePenalty3',
          {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: true,
          },
          { transaction: t },
        ),
        queryInterface.addColumn(
          'games',
          'homePenalty4',
          {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: true,
          },
          { transaction: t },
        ),
        queryInterface.addColumn(
          'games',
          'awayPenalty1',
          {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: true,
          },
          { transaction: t },
        ),
        queryInterface.addColumn(
          'games',
          'awayPenalty2',
          {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: true,
          },
          { transaction: t },
        ),
        queryInterface.addColumn(
          'games',
          'awayPenalty3',
          {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: true,
          },
          { transaction: t },
        ),
        queryInterface.addColumn(
          'games',
          'awayPenalty4',
          {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: true,
          },
          { transaction: t },
        ),
      ]);
    });
  },
};
