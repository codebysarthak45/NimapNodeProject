let express=require("express");
let router=express.Router();
let catctrl=require("../controller/categorycontroller.js")
router.get("/",catctrl.homePage)
router.get("/addcate",catctrl.addCategory)
router.post("/addcat",catctrl.addcategory)
router.get("/addProduct",catctrl.addProduct)
router.post("/saveProduct",catctrl.saveProduct);
router.get("/viewProduct",catctrl.viewProduct)
router.get("/deleteProduct",catctrl.deleteProductById)
router.get("/updateProduct",catctrl.updateProductPage) 
router.post("/updateProductById/:id",catctrl.updateProductById)
module.exports=router;