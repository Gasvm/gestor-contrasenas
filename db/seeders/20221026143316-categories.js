'use strict';

const { faker } = require('@faker-js/faker');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const iconos = ['📱', '💼', '🎮', '🎬', '🛒', '❤️', '✉️', '☁️', '⚙️', '🏠'];
    
    let categories = Array(10).fill(0).map( (v,idx) => ({
      name: faker.company.bsNoun(),
      icon: iconos[idx % iconos.length],
      createdAt: new Date(),
      updatedAt: new Date(),
    }))

    await queryInterface.bulkInsert('Categories', categories)
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Categories', null, {});
  }
};