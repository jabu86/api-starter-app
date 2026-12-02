'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */

      await queryInterface.bulkInsert('product_images', [{
          product_id: 1,
          image:'/images/products/dummy/image.png',
          thumbnail: '/images/products/dummy/thumbnail.png',
          active: true,
          createdAt: new Date(),
          updatedAt: new Date(),
      },{
          product_id: 1,
          image:'/images/products/dummy/image2.png',
          createdAt: new Date(),
          updatedAt: new Date(),
          thumbnail: '/images/products/dummy/thumbnail.png',
          active: false,
      },{
          product_id: 1,
          image:'/images/products/dummy/image3.png',

          createdAt: new Date(),
          updatedAt: new Date(),
          thumbnail: '/images/products/dummy/thumbnail.png',
          active: false,
      },{
          product_id: 1,
          image:'/images/products/dummy/image4.png',
          createdAt: new Date(),
          updatedAt: new Date(),
          thumbnail: '/images/products/dummy/thumbnail.png',
          active: false,
      },{
          product_id: 2,
          image:'/images/products/dummy/image.png',
          createdAt: new Date(),
          updatedAt: new Date(),
          thumbnail: '/images/products/dummy/thumbnail.png',
          active: true,
      },{
          product_id: 2,
          image:'/images/products/dummy/image1.png',
          createdAt: new Date(),
          updatedAt: new Date(),
          thumbnail: '/images/products/dummy/thumbnail.png',
          active: false,
      },{
          product_id: 2,
          image:'/images/products/dummy/image2.png',
          createdAt: new Date(),
          updatedAt: new Date(),
          thumbnail: '/images/products/dummy/thumbnail.png',
          active: false,
      }], {});
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('product_images', null, {});
  }
};
