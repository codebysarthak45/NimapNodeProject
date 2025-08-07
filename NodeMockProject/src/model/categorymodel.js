let db=require("../../db.js")
exports.addCate=(catname)=>{
    return new Promise((resolve, reject) => {
        db.query("INSERT INTO Category VALUES('0', ?)", [catname], (err, result) => {
            if (err) {
                reject("Category not Saved");
            } else {
                resolve("Category Saved Successfully.");
            }
        });
    });
}
exports.selectCategory=()=>{
    return new Promise((resolve,reject)=>{
        db.query("select * from Category",(err,result)=>{
            if(err){
                reject(err);
            }
            else{
                resolve(result);
            }
        })
    })
}
exports.saveProduct=(productname,catid,price,status)=>{
    return new Promise((resolve, reject) => {
        db.query("INSERT INTO product VALUES('0',?,?,?,?)", [productname,catid,price,status], (err, result) => {
            if (err) {
                reject("Product not Saved");
            } else {
                resolve("Product Saved Successfully.");
            }
        });
    });
}
exports.viewProduct=()=>{
    return new Promise((resolve,reject)=>{
        db.query("select f.id,f.name,c.category_name,f.price from Product f join Category c on f.category_id=c.category_id",(err,result)=>{
            if(err)
            {
                reject(err);
            }
            else{
                resolve(result)
            }
        })
    })
}
exports.countProducts = () => {
    return new Promise((resolve, reject) => {
        db.query("SELECT COUNT(*) AS total FROM Product", (err, result) => {
            if (err) reject(err);
            else resolve(result[0].total);
        });
    });
};

exports.paginatedProductList = (limit, offset) => {
    return new Promise((resolve, reject) => {
        db.query(`
            SELECT f.id, f.name, c.category_name, c.category_id, f.price
            FROM Product f
            JOIN Category c ON f.category_id = c.category_id
            LIMIT ? OFFSET ?`,
            [limit, offset],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};

exports.deleteProductById=(pid)=>{
    return new Promise((resolve,reject)=>{
        db.query("delete from Product where id=?",[pid],(err,result)=>{
            if(err)
            {
                reject(err);
            }
            else{
                resolve("Product Deleted Successfully");
            }
        })
    })
}
exports.updateProductPage=(pid)=>{
    return new Promise((resolve,reject)=>{
        db.query("select * from Product where id=?",[pid],(err,result)=>{
            if(err)
            {
                reject(err);
            }
            else{
                resolve(result)
            }
        })
    })
}
exports.updateProductById=(id,productname,catid,price,status)=>{
    return new Promise((resolve,reject)=>{
        db.query("update Product set name=?,category_id=?,price=?,status=? where id=?",[productname,catid,price,status,id],(err,result)=>{
            if(err)
            {
                reject(err);
            }
            else{
                resolve("Product Updated Successfully");
            }
        })
    })
}