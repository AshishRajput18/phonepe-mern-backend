const Transaction = require('../models/Transaction');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// @desc    Send Money
// @route   POST /api/transactions/send
// @access  Private

const sendMoney = async (req, res) => {
  try {
    const { receiverIdentifier, amount, mpin } = req.body;

    const senderId = req.user._id;

    if (!receiverIdentifier) {
      return res.status(400).json({
        success: false,
        message: 'Receiver phone number or UPI ID is required'
      });
    }

    if (!mpin) {
      return res.status(400).json({
        success: false,
        message: 'MPIN is required'
      });
    }

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than 0'
      });
    }

    // Find Sender
    const sender = await User.findById(senderId);

    if (!sender) {
      return res.status(404).json({
        success: false,
        message: 'Sender not found'
      });
    }

    // Check MPIN Setup
    if (!sender.mpin) {
      return res.status(400).json({
        success: false,
        message: 'Please setup your MPIN first'
      });
    }

    // Verify MPIN
    const isMpinCorrect = await bcrypt.compare(
      mpin.toString(),
      sender.mpin
    );

    if (!isMpinCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Incorrect MPIN'
      });
    }

    // Find Receiver by Phone OR UPI ID
    const receiver = await User.findOne({
      $or: [
        { phone: receiverIdentifier },
        { upiId: receiverIdentifier }
      ]
    });

    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: 'Receiver not found (Invalid Phone/UPI)'
      });
    }

    // Self Transfer Check
    if (sender._id.toString() === receiver._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot send money to yourself'
      });
    }

    // Balance Check
    if (sender.balance < amount) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient balance'
      });
    }

    // Transfer Money
    sender.balance -= Number(amount);
    receiver.balance += Number(amount);

    await sender.save();
    await receiver.save();

    // Save Transaction
    const transaction = await Transaction.create({
      sender: sender._id,
      receiver: receiver._id,
      type: 'TRANSFER',
      amount,
      status: 'SUCCESS'
    });

    // Response
    res.status(200).json({
      success: true,
      message: 'Money Transfer Successful',
      data: {
        transactionId: transaction._id,
        amount: transaction.amount,
        status: transaction.status,

        sender: {
          id: sender._id,
          name: sender.name,
          phone: sender.phone,
          balance: sender.balance
        },

        receiver: {
          id: receiver._id,
          name: receiver.name,
          phone: receiver.phone,
          upiId: receiver.upiId,
          balance: receiver.balance
        },

        createdAt: transaction.createdAt
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get Transaction History
// @route   GET /api/transactions/history
// @access  Private

const getTransactionHistory = async (req, res) => {
  try {
    const userId = req.user._id;

    const transactions = await Transaction.find({
      $or: [
        { sender: userId },
        { receiver: userId }
      ]
    })
      .populate('sender', 'name phone upiId')
      .populate('receiver', 'name phone upiId')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: transactions.length,
      transactions
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  sendMoney,
  getTransactionHistory
};