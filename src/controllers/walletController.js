const User = require('../models/User');
const Transaction = require('../models/Transaction');
const bcrypt = require('bcryptjs');

// ADD MONEY
const addMoney = async (req, res) => {
  try {
    let { amount } = req.body;
    const userId = req.user._id;

    amount = Number(amount);

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid amount'
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.balance += amount;
    await user.save();

    const transaction = await Transaction.create({
      sender: userId,
      type: 'ADD_MONEY',
      amount,
      status: 'SUCCESS'
    });

    res.status(200).json({
      success: true,
      message: `Successfully added ${amount} to wallet`,
      balance: user.balance,
      transaction
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// PAY BILL
const payBill = async (req, res) => {
  try {
    let { billerName, amount, mpin } = req.body;
    const userId = req.user._id;

    amount = Number(amount);

    if (!mpin) {
      return res.status(400).json({
        success: false,
        message: 'MPIN is required'
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (!user.mpin) {
      return res.status(400).json({
        success: false,
        message: 'Please setup MPIN first'
      });
    }

    const isMpinCorrect = await bcrypt.compare(
      mpin.toString(),
      user.mpin
    );

    if (!isMpinCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Incorrect MPIN'
      });
    }

    if (user.balance < amount) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient balance'
      });
    }

    user.balance -= amount;
    await user.save();

    const transaction = await Transaction.create({
      sender: userId,
      type: 'BILL_PAY',
      billerName: billerName || 'Unknown',
      amount,
      status: 'SUCCESS'
    });

    res.status(200).json({
      success: true,
      message: `Bill paid successfully for ${billerName}`,
      balance: user.balance,
      transaction
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { addMoney, payBill };