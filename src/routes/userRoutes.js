const { Router } = require('express');
const ctrl = require('../controllers/userController');
const { userRules, validate } = require('../middlewares/validateUser');

const router = Router();

router.get('/',         ctrl.index);
router.get('/:id',      ctrl.show);
router.post('/',        userRules, validate, ctrl.store);
router.put('/:id',      userRules, validate, ctrl.update);
router.delete('/:id',   ctrl.destroy);

module.exports = router;
