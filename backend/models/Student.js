
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        college: {
            type: String,
            required: true,
            trim: true
        },

        branch: {
            type: String,
            required: true
        },

        year: {
            type: Number,
            required: true
        },

        skills: {
            type: [String],
            default: []
        },

        careerInterests: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Student", studentSchema);
