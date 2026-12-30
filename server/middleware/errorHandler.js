export function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.name === 'SequelizeUniqueConstraintError')
    return res.status(409).json({ message: 'This email is already registered' });
  const bad = err.name === 'SequelizeValidationError' || err.name === 'SequelizeDatabaseError';
  res.status(bad ? 400 : 500).json({ message: bad ? 'Please check the details you entered' : 'Server error' });
}