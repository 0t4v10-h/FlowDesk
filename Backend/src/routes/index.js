const { Router } = require("express");
const router = Router();

router.get('/health', (req, res) => {
    return res.json({ status: 'ok' });
});

module.exports = router;