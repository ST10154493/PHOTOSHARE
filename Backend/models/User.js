import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true,
        trim: true,

    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true,
    //    match:[/^[a-zA-Z0-9._%+-]+@gmail\.com$/, 'Please fill a valid gmail address']
       match:[/.+@+\..+/, 'Please fill a valid email address']
    },
    password:{
        type: String,
        required: true,
        minlength: 6,


    },
    role:{
        type: String,
        required: true,
        enum: ['user', 'admin'],
        default: 'user',
    }

   }
   ,{ timestamps: true });

// Hash password before saving the user on sign up 
userSchema.pre('save', async function(next) { 
    if (!this.isModified('password')) {
        return next()
    }  
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

// Method to compare password for login
userSchema.methods.comparePassword = function(candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;

