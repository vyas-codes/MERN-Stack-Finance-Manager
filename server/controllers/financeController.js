const Finance = require('../models/Finance');
const mongoose = require('mongoose');

// CREATE FINANCE ENTRY
const createFinance = async (req, res) => {
    try {

        const { title, amount, category, date } = req.body;
        if (amount <= 0) {
            return res.status(400).json({
            message: 'Amount must be greater than 0',
        });
}

        const finance = await Finance.create({
            title,
            amount,
            category,
            date,
            user: req.user.id,
        });

        res.status(201).json({
            message: 'Finance entry created successfully',
            finance,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Server Error',
        });
    }
};
/*const getFinances = async (req, res) => {
    try {

        const finances = await Finance.find({
            user: req.user.id,
        });

        res.status(200).json(finances);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Server Error',
        });
    }
};*/
const getFinances = async (req, res) => {
    try {

        // Query Parameters
        const {
            category,
            sort,
            page = 1,
            limit = 5,
        } = req.query;

        // Base Query
        const query = {
            user: req.user.id,
        };

        // Filtering
        if (category) {
            query.category = category;
        }

        // Sorting
        let sortBy = {};

        if (sort) {

            // Descending Sort
            if (sort.startsWith('-')) {

                const field = sort.substring(1);

                sortBy[field] = -1;

            } else {

                // Ascending Sort
                sortBy[sort] = 1;
            }
        }

        // Pagination Calculations
        const pageNumber = parseInt(page);

        const limitNumber = parseInt(limit);

        const skip = (pageNumber - 1) * limitNumber;

        // Final Query
        const finances = await Finance.find(query)
            .sort(sortBy)
            .skip(skip)
            .limit(limitNumber);

        res.status(200).json(finances);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Server Error',
        });
    }
};

/*const updateFinance = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req?.user?.id;

        // 1. Guard Clause: Authenticated check
        if (!userId) {
            return res.status(401).json({ message: 'Unauthorized: Missing user token' });
        }

        // 2. Fetch the document
        const finance = await Finance.findById(id);
        if (!finance) {
            return res.status(404).json({ message: 'Finance entry not found' });
        }

        // 3. Guard Clause: Ownership check
        if (finance.user.toString() !== userId) {
            return res.status(403).json({ message: 'Forbidden: You do not own this resource' }); 
        }

        // 4. Safely extract and assign fields (Using Nullish Coalescing `??` instead of `||`)
        const { title, amount, category, date } = req.body;
        
        finance.title = title ?? finance.title;
        finance.amount = amount ?? finance.amount;
        finance.category = category ?? finance.category;
        finance.date = date ?? finance.date;

        // 5. Persist updates
        const updatedFinance = await finance.save();

        return res.status(200).json({
            message: 'Finance entry updated successfully',
            updatedFinance,
        });

    } catch (error) {
        console.error('Update Finance Error:', error.message);
        return res.status(500).json({ message: 'Server Error' });
    }
};*/
const updateFinance = async (req, res) => {
    try {

        const finance = await Finance.findById(req.params.id);

        // Check if finance exists
        if (!finance) {
            return res.status(404).json({
                message: 'Finance entry not found',
            });
        }

        // Ownership check
        if (finance.user.toString() !== req.user.id) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        const { title, amount, category, date } = req.body;

        // Update fields
        finance.title = title || finance.title;
        finance.amount = amount || finance.amount;
        finance.category = category || finance.category;
        finance.date = date || finance.date;

        const updatedFinance = await finance.save();

        res.status(200).json({
            message: 'Finance entry updated successfully',
            updatedFinance,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Server Error',
        });
    }
};
const deleteFinance = async (req, res) => {
    try {

        const finance = await Finance.findById(req.params.id);

        // Check if finance entry exists
        if (!finance) {
            return res.status(404).json({
                message: 'Finance entry not found',
            });
        }

        // Ownership check
        if (finance.user.toString() !== req.user.id) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        // Delete finance entry
        await finance.deleteOne();

        res.status(200).json({
            message: 'Finance entry deleted successfully',
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Server Error',
        });
    }
};
const getFinanceSummary = async (req, res) => {
    try {

        // Total Expense
        const totalExpenseResult = await Finance.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id)
                },
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: '$amount',
                    },
                },
            },
        ]);

        // Category-wise Totals
        const categoryTotals = await Finance.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id)
                },
            },
            {
                $group: {
                    _id: '$category',
                    total: {
                        $sum: '$amount',
                    },
                },
            },
        ]);

        res.status(200).json({
            totalExpense:
                totalExpenseResult.length > 0
                    ? totalExpenseResult[0].total
                    : 0,

            categoryTotals,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Server Error',
        });
    }
};
module.exports = {
    createFinance,
    getFinances,
    updateFinance,
    deleteFinance,
    getFinanceSummary,
};