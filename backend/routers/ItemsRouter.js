const Router = require('express')
const ItemsController = require('../controllers/ItemsController')
const authenticateToken = require('../middlewares/authenticateToken')

const ItemsRouter = new Router()

ItemsRouter.get('/items/', ItemsController.getAllItems)
ItemsRouter.get('/items-splitted', ItemsController.getAllItemsSplitted)
ItemsRouter.get(
  '/items/without-images',
  ItemsController.getAllItemsWithoutImages
)
ItemsRouter.get('/items/:category_url', ItemsController.getItemsFromUrl)

ItemsRouter.get(
  '/items/without-images/:category_url',
  ItemsController.getItemsWithoutImages
)
ItemsRouter.get('/countries', ItemsController.getCountries)
ItemsRouter.get('/search', ItemsController.searchItems)

ItemsRouter.get('/item/id/:id', ItemsController.getItem)
ItemsRouter.get('/item/code', authenticateToken, ItemsController.isCodeFree)
ItemsRouter.get('/item/:item_url', ItemsController.getItemFromUrl)
ItemsRouter.get('/item/images/:item_id', ItemsController.getItemImages)

ItemsRouter.post(
  '/item/images/:item_id',
  // authenticateToken,
  ItemsController.loadImages
)
ItemsRouter.post('/item/', authenticateToken, ItemsController.addItem)
ItemsRouter.post(
  '/item/:id/copy',
  authenticateToken,
  ItemsController.copyItem,
)
ItemsRouter.put('/item/', authenticateToken, ItemsController.changeItem)
ItemsRouter.put('/item/image-main/', authenticateToken, ItemsController.putMain)

ItemsRouter.delete(
  '/item/:id',
  authenticateToken,
  ItemsController.deleteItemById
)
ItemsRouter.delete(
  '/item/delete/image',
  authenticateToken,
  ItemsController.deleteImage
)

module.exports = ItemsRouter
