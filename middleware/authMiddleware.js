const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
  const authHeader = req.header('Authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).send('Access denied')
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, 'secretkey')
    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).send('Access denied')
  }
}

module.exports = authMiddleware
