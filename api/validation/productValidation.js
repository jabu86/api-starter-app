const { body, validationResult } = require("express-validator");
const fs = require("fs");

const validateProduct = [
    body("name")
        .notEmpty()
        .withMessage("Product name is required")
        .trim()
        .isLength({ min: 4, max: 50 })
        .withMessage(
      "Product can't be less than 4 characters and can't be longer than 50 characters.",
        ),
    body("category_id")
        .notEmpty()
    .withMessage("Category is required")
        .trim(),
    body("sub_category_id")
        .notEmpty()
    .withMessage("Subcategory is required")
        .trim(),
  body("brand_id")
    .optional({ values: "falsy" })
    .trim(),
    body("description")
        .notEmpty()
    .withMessage("Description is required")
        .trim(),
    body("price")
        .notEmpty()
    .withMessage("Price is required")
        .trim(),
    body("quantity")
        .notEmpty()
    .withMessage("Quantity is required")
        .trim(),
    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            // delete uploaded images if validation fails
            if (req.productImageFolder) {
                const folderPath = `public/images/products/${req.productImageFolder}`;
        fs.rm(folderPath, { recursive: true, force: true }, (err) => {
                    if (err) console.error(err);
                });
            }

            return res.status(400).json({
                errors: errors.array(),
            });
        }

        next();
    },
];

module.exports = validateProduct;