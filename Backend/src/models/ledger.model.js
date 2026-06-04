// ye ledger model h isme account id, transaction id, amount, balance, type, status, createdAt, updatedAt hoga
// kitna paisa aaya kitna gya iska pura record rkhega
const mongoose = require("mongoose");

const ledgerSchema = new mongoose.Schema({
  account: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "account",
    required: [true, "Account id is required"],
    index: true, // debit kitna hua credit kitna hua, finally kitna balance bacha uske baare me pata chalega
    immutable: true, // account id change nhi hoga
  },
  amount: {
    type: Number,
    required: [true, "Amount is required"],
    min: [1, "Amount must be at least 1"],
    immutable: true, // amount change nhi hoga
  },
  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "transaction",
    required: [true, "Transaction is required"],
    index: true,
    immutable: true, // transaction change nhi hoga
  },
  type: {
    type: String,
    enum: {
      values: ["DEBIT", "CREDIT"],
      message: "Type must be DEBIT or CREDIT",
    },
    required: [true, "Type is required"],
    immutable: true, // type change nhi hoga
  },
}, { timestamps: true });

// create hook taki modification ko rok sake
function preventLedgerModification() {
  throw new Error("Ledger modification is not allowed or deleted");
}

ledgerSchema.pre("findOneAndUpdate", preventLedgerModification);
ledgerSchema.pre("updateOne", preventLedgerModification);
ledgerSchema.pre("deleteOne", preventLedgerModification);
ledgerSchema.pre("remove", preventLedgerModification);
ledgerSchema.pre("deleteMany", preventLedgerModification);
ledgerSchema.pre("updateMany", preventLedgerModification);
ledgerSchema.pre("findOneAndDelete", preventLedgerModification);
ledgerSchema.pre("findOneAndReplace", preventLedgerModification);

const ledgerModel = mongoose.model("ledger", ledgerSchema);

module.exports = ledgerModel;
