let catemodel=require("../model/categorymodel.js")
exports.homePage=(req,res)=>{
    res.render("HomePage.ejs");
}
exports.addCategory=(req,res)=>{
    res.render("AddCategory.ejs",{msg:""});
}
exports.addcategory=(req,res)=>{
    let{name}=req.body;
    let promise=catemodel.addCate(name);
    promise.then((result)=>{
       res.render("AddCategory.ejs",{msg:result});
    }).catch((err)=>{
      res.render("AddCategory.ejs",{msg:err});
    })

}
exports.addProduct=(req,res)=>{
    let promise=catemodel.selectCategory();
    promise.then((cateResult)=>{
        res.render("AddProduct.ejs",{cateList:cateResult});
    })
}
exports.saveProduct=(req,res)=>{
    let{productname,catid,price,status}=req.body;
    
    let promise=catemodel.saveProduct(productname,catid,price,status);

    promise.then((result)=>{
        let p=catemodel.selectCategory();
        p.then((cateResult)=>{
        res.render("AddProduct.ejs",{cateList:cateResult,msg:result});
       })
    }).catch((err)=>{
        let p=catemodel.selectCategory();
        p.then((cateResult)=>{
        res.render("AddProduct.ejs",{cateList:cateResult,msg:err});
        })
    })
}

exports.viewProduct = (req, res) => {
    let page = parseInt(req.query.page) || 1;
    let limit = 10;
    let offset = (page - 1) * limit;

    catemodel.countProducts().then(totalCount => {
        catemodel.paginatedProductList(limit, offset).then(result => {
            let totalPages = Math.ceil(totalCount / limit);
            res.render("viewProduct.ejs", {
                productList: result,
                currentPage: page,
                totalPages: totalPages
            });
        }).catch(err => res.send(err));
    }).catch(err => res.send(err));
};

exports.deleteProductById = (req, res) => {
    let pid = parseInt(req.query.pid);
    let page = parseInt(req.query.page) || 1;
    let limit = 10;
    let offset = (page - 1) * limit;

    catemodel.deleteProductById(pid)
        .then(() => {
            catemodel.countProducts().then(totalCount => {
                let totalPages = Math.ceil(totalCount / limit);
                if (page > totalPages && totalPages > 0) {
                    page = totalPages;
                    offset = (page - 1) * limit;
                }

                catemodel.paginatedProductList(limit, offset)
                    .then(result => {
                        res.render("viewProduct.ejs", {
                            productList: result,
                            currentPage: page,
                            totalPages: totalPages
                        });
                    })
                    .catch(err => res.send(err));
            });
        })
        .catch(err => res.send(err));
};

exports.updateProductPage=(req,res)=>{
    let pid=parseInt(req.query.pid);
    let promise=catemodel.updateProductPage(pid);
    promise.then((result)=>{
        let p=catemodel.selectCategory();
        p.then((cateResult)=>{
            res.render("UpdateProduct.ejs",{product:result[0],cateList:cateResult});
        })
    }).catch((err)=>{
        res.send(err);
    })
}
exports.updateProductById = (req, res) => {
    let id = parseInt(req.params.id);
    let { name, category_id, price, status } = req.body;
    let page = parseInt(req.query.page) || 1;
    let limit = 10;
    let offset = (page - 1) * limit;

    console.log(id, name, category_id, price, status);

    catemodel.updateProductById(id, name, category_id, price, status)
        .then(() => {
            catemodel.countProducts()
                .then(totalCount => {
                    let totalPages = Math.ceil(totalCount / limit);

                    catemodel.paginatedProductList(limit, offset)
                        .then(productList => {
                            res.render("viewProduct.ejs", {
                                productList: productList,
                                currentPage: page,
                                totalPages: totalPages
                            });
                        })
                        .catch(err => res.send(err));
                })
                .catch(err => res.send(err));
        })
        .catch(err => res.send(err));
};
