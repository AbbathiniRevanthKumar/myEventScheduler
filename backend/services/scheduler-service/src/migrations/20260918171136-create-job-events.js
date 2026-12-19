"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("job_events", {
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
      },

      job_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "jobs",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      event_type: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      metadata: {
        type: Sequelize.JSONB,
        allowNull: true,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });

    await queryInterface.addIndex("job_events", ["job_id"]);

    await queryInterface.addIndex(
      "job_events",
      ["job_id", "created_at"]
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable("job_events");
  },
};