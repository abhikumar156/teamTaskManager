// module.exports = (roles) => {
//     return (req, res, next) => {
//         try {
//             const userRole = req.user.role;
//
//             if (!roles.includes(userRole)) {
//                 return res.status(403).json({
//                     success: false,
//                     message: "Access denied: You do not have permission"
//                 });
//             }
//
//             next();
//         } catch (error) {
//             return res.status(500).json({
//                 success: false,
//                 message: "Role check error"
//             });
//         }
//     };
// };



module.exports = (roles) => {
    return (req, res, next) => {
        try {
            if (!req.user || !roles.includes(req.user.role)) {
                return res.status(403).json({
                    success: false,
                    message: "Access denied: You do not have permission"
                });
            }

            next();
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Role check error"
            });
        }
    };
};