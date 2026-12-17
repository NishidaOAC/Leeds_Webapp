const { Op, Sequelize } = require('sequelize');
const User = require('../models/user');
const Role = require('../models/role');

exports.redeem = async (req, res) => {
  try {
    const code = String(req.body?.code || '');
    const exchangeUrl = process.env.AEROHR_SSO_REDEEM_URL;
    const secret = process.env.LEEDS_SSO_REDEEM_SECRET;
    const frontendUrl = process.env.FRONT_END;
    if (!exchangeUrl || !secret || secret.length < 32 || !frontendUrl) {
      return res.status(503).send('LeedsWebapp SSO is not configured.');
    }
    if (!/^[A-Za-z0-9_-]{40,50}$/.test(code)) return res.status(400).send('Invalid sign-in request.');

    const response = await fetch(exchangeUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-leeds-sso-secret': secret },
      body: JSON.stringify({ code }),
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return res.status(401).send('AeroHR sign-in could not be verified. Please retry from AeroHR.');
    const identity = await response.json();
    const empNo = String(identity.empNo || '').trim();
    const email = String(identity.email || '').trim().toLowerCase();
    if (!empNo || !email) return res.status(401).send('AeroHR account details are incomplete.');

    const user = await User.findOne({
      where: {
        [Op.and]: [
          Sequelize.where(Sequelize.fn('LOWER', Sequelize.col('empNo')), empNo.toLowerCase()),
          Sequelize.where(Sequelize.fn('LOWER', Sequelize.col('email')), email)
        ]
      },
      include: [{ model: Role, required: false }]
    });
    if (!user || user.isActive !== true || user.status !== 'approved' || user.separated === true) {
      return res.status(403).send('Your LeedsWebapp account must be active and approved before SSO sign-in.');
    }

    await user.update({ lastLogin: new Date(), failedLoginAttempts: 0, lockoutUntil: null });
    const role = user.Role || await Role.findByPk(user.roleId);
    const userData = user.toJSON();
    delete userData.password;
    const authData = {
      user: { ...userData, Role: role, role: role?.roleName || 'User', power: role?.power || 'Admin' },
      token: user.generateToken(role ? { roleName: role.roleName, power: role.power } : {}),
      refreshToken: user.generateRefreshToken()
    };
    const payload = Buffer.from(JSON.stringify(authData)).toString('base64url');
    const destination = new URL(frontendUrl);
    destination.hash = `sso=${payload}`;
    return res.redirect(303, destination.toString());
  } catch (error) {
    console.error('LeedsWebapp SSO failed:', error.message);
    return res.status(502).send('Could not complete LeedsWebapp sign-in. Please retry from AeroHR.');
  }
};
