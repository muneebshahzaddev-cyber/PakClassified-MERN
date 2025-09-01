const express = require('express');
const router = express.Router();

const Advertisement = require('../Controller/advertisment.controller');
const { upload } = require('../middleware/UploadImage');

router.get("/search", Advertisement.searchAdvertisements);
router.get('/category/:id', Advertisement.getAdvertismentbyCategoryId);
router.get('/latest', Advertisement.latestPost);
router.get('/user/:userId', Advertisement.getAdvertisementsByUser);

router.get('/:id', Advertisement.getByIdAdvertisment);
router.get('/', Advertisement.getAdvertisment);

router.post('/',upload.single('advImage'), Advertisement.creatAdvertisement);
router.put('/:id', Advertisement.UpdateAdvertisement);
router.delete('/:id', Advertisement.deletAdvertisment);

module.exports = router;
