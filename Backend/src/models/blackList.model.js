const mongoose = require("mongoose");

const tokenBlackListSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required"],
      unique: true,
    },
  },
  {
    timestamps: true,
  },
);

tokenBlackListSchema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 });

const tokenBlackListModel = mongoose.model(
  "tokenBlackList",
  tokenBlackListSchema,
);

module.exports = tokenBlackListModel;
