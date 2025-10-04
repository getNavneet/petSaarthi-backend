import User from '../models/user.model.js';
import DoctorProfile  from '../models/doctor.model.js';
import GroomerProfile from '../models/groomer.model.js';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};


export const registerUser = async (req, res) => {
    const { name, email, password, phone, role, ...profileData } = req.body;

    if (!name || !email || !password || !phone || !role) {
        return res.status(400).json({ message: 'Please provide all required fields for user registration.' });
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        // 1. Check if user already exists
        const userExists = await User.findOne({ email }).session(session);
        if (userExists) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: 'User with this email already exists.' });
        }

        // 2. Create the new user
        const user = new User({ name, email, password, phone, role });
        await user.save({ session });

        let profile;
        // 3. Create a role-specific profile if applicable
        if (role === 'doctor') {
            const { licenseNumber } = profileData;
            if (!licenseNumber) {
                 await session.abortTransaction();
                 session.endSession();
                 return res.status(400).json({ message: 'Doctor profile requires a license number.' });
            }
            const licenseExists = await DoctorProfile.findOne({ licenseNumber }).session(session);
            if(licenseExists) {
                await session.abortTransaction();
                session.endSession();
                return res.status(400).json({ message: 'A doctor with this license number already exists.' });
            }
            
            profile = new DoctorProfile({
                userId: user._id,
                ...profileData
            });
            await profile.save({ session });

        } else if (role === 'groomer') {
            profile = new GroomerProfile({
                userId: user._id,
                ...profileData
            });
            await profile.save({ session });
        }

        await session.commitTransaction();
        session.endSession();

        // 4. Respond with user info and token
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role),
            message: 'Registration successful.'
        });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        console.error('Registration Error:', error);
        // Provide more specific error messages
        if (error.name === 'ValidationError') {
             return res.status(400).json({ message: 'Validation Error', details: error.message });
        }
        res.status(500).json({ message: 'Server error during registration.' });
    }
};
