const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Employee = require('../models/Employee');
const { uploadImage } = require('../utils/cloudinary');

const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, username: user.username, email: user.email },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '1d' }
    );
};

const resolvers = {
    Query: {
        login: async (_, { username, email, password }) => {
            if (!username && !email) {
                throw new Error('Please provide either username or email');
            }

            const user = await User.findOne({
                $or: [{ username }, { email }]
            });

            if (!user) {
                throw new Error('User not found');
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                throw new Error('Invalid credentials');
            }

            const token = generateToken(user);

            return {
                token,
                user
            };
        },

        getAllEmployees: async () => {
            return await Employee.find({});
        },

        searchEmployeeByEid: async (_, { eid }) => {
            const employee = await Employee.findById(eid);
            if (!employee) {
                throw new Error('Employee not found');
            }
            return employee;
        },

        searchEmployeeByDesignationOrDepartment: async (_, { designation, department }) => {
            if (!designation && !department) {
                throw new Error('Please provide either designation or department to search');
            }

            const query = {};
            if (designation) query.designation = designation;
            if (department) query.department = department;

            return await Employee.find(query);
        }
    },

    Mutation: {
        signup: async (_, { username, email, password }) => {
            const existingUser = await User.findOne({ $or: [{ username }, { email }] });
            if (existingUser) {
                throw new Error('User already exists with that username or email');
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const newUser = new User({
                username,
                email,
                password: hashedPassword
            });

            return await newUser.save();
        },

        addEmployee: async (_, args) => {
            const existingEmployee = await Employee.findOne({ email: args.email });
            if (existingEmployee) {
                throw new Error('Employee with this email already exists');
            }

            let employee_photo = args.employee_photo;
            if (employee_photo && employee_photo.startsWith('data:image')) {
                employee_photo = await uploadImage(employee_photo);
            }

            const newEmployee = new Employee({
                ...args,
                employee_photo
            });
            return await newEmployee.save();
        },

        updateEmployee: async (_, { eid, ...args }) => {
            let updateData = { ...args };

            if (updateData.employee_photo && updateData.employee_photo.startsWith('data:image')) {
                updateData.employee_photo = await uploadImage(updateData.employee_photo);
            }

            const updatedEmployee = await Employee.findByIdAndUpdate(
                eid,
                updateData,
                { new: true, runValidators: true }
            );

            if (!updatedEmployee) {
                throw new Error('Employee not found');
            }

            return updatedEmployee;
        },

        deleteEmployee: async (_, { eid }) => {
            const deletedEmployee = await Employee.findByIdAndDelete(eid);
            if (!deletedEmployee) {
                throw new Error('Employee not found');
            }
            return { message: 'Employee deleted successfully.' };
        }
    }
};

module.exports = resolvers;
