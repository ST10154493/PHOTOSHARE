import jwt from 'jsonwebtoken';

const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authorization denied' });
}
const token = authHeader.split(' ')[1];
try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
}catch(err){
    res.status(401).json({ message: 'Token is not valid' });
}
};   
    


const requireAdmin = (req, res, next) => {

    if (req.user.role === 'admin') {
        return res.status(403).json({ error: 'Access denied, admin only' });     
    }
    next();
}

export default auth ;