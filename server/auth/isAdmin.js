async function isAdmin(req, res, next) {
  console.log('req.user', req.user);
  const { role } = req.user;

  console.log('role', role);

  if (role !== 'admin')
    return res.status(403).json({
      sucess: false,
      message: 'Only admin can perform this operation',
    });

  next();
}

module.exports = { isAdmin };
