import User from '../models/user.model.js';
import DoctorProfile  from '../models/doctor.model.js';
import GroomerProfile from '../models/groomer.model.js';
import jwt from 'jsonwebtoken';



// Utility to generate JWT
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
export const registerUser = async (req, res) => {
    // Destructure common fields
    const { name, email, password, phone, role, ...profileData } = req.body;

    try {
        // 1. Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // 2. Create the new user
        const user = new User({ name, email, password, phone, role });
        await user.save();

        let profile;
        // 3. Create a role-specific profile if applicable
        if (role === 'doctor') {
            const { licenseNumber, clinic } = profileData;
            if (!licenseNumber) {
                return res.status(400).json({ message: 'Doctor license number is required' });
            }
            // if (!clinic) {
            //     return res.status(400).json({ message: 'Clinic ID is required for doctors' });
            // }

            profile = new DoctorProfile({
                userId: user._id,
                ...profileData
            });
            await profile.save();

        } else if (role === 'groomer') {
            profile = new GroomerProfile({
                userId: user._id,
                ...profileData
            });
            await profile.save();
        }

        // 4. Generate token and send response
        const token = generateToken(user._id, user.role);

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
            profile,
        });

    } catch (error) {
        console.error('Registration Error:', error);
        // In case of error, attempt to delete the created user to avoid orphaned data
        const user = await User.findOne({ email });
        if(user) {
            await User.deleteOne({ email });
        }
        res.status(500).json({ message: 'Server error during registration' });
    }
};

