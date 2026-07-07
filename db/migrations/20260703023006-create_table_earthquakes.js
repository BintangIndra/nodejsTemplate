'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('earthquakes', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      event_id: {
        type: Sequelize.STRING(50), 
        allowNull: false,
        unique: true
      },
      tanggal: {
        type: Sequelize.STRING(20), 
        allowNull: false
      },
      jam: {
        type: Sequelize.STRING(20), 
        allowNull: false
      },
      magnitude: {
        type: Sequelize.DECIMAL(3, 1), 
        allowNull: false
      },
      koordinat: {
        type: Sequelize.STRING(30), 
        allowNull: false
      },
      kedalaman: {
        type: Sequelize.STRING(30), 
        allowNull: false
      },
      wilayah: {
        type: Sequelize.TEXT, 
        allowNull: false
      },
      potensi: {
        type: Sequelize.TEXT, 
        allowNull: false
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('earthquakes');
  }
};