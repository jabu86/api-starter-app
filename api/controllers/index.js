const { Op, literal, fn, col } = require("sequelize");
const logger = require("../utils/logger");
const {
  Category,
  Brand,
  product_images,
  Products,
  Sizes,
  Colors,
  Reviews,
  OrderItem,
  Order,
  sub_category_product,
  SubCategory,
  Contact,
} = require("../models");
const sequelize = require("../config/database");

exports.index = async (req, res) => {
  try {
    logger.info("Index page requested");
    res.status(200).json({ message: "Index Page Like the Home Page" });
  } catch (err) {
    logger.error("Failed to fetch index page", {
      message: err.message,
      stack: err.stack,
    });
    return res.status(500).json({
      success: false,
      message: "Unable to fetch index page",
    });
  }
};

exports.home = (req, res) => {
  try {
    logger.info("Home page requested");
    res.status(200).json({ message: "Home api contoller" });
  } catch (err) {
    logger.error("Failed to fetch home page", {
      message: err.message,
      stack: err.stack,
    });
    return res.status(500).json({
      success: false,
      message: "Unable to fetch home page",
    });
  }
};

exports.about = (req, res) => {
  try {
    logger.info("About page requested");
    res.status(200).json({ message: "About api contoller" });
  } catch (err) {
    logger.error("Failed to fetch about page", {
      message: err.message,
      stack: err.stack,
    });
    return res.status(500).json({
      success: false,
      message: "Unable to fetch about page",
    });
  }
};

exports.contact = async (req, res) => {
  try {
    logger.info("Creating contact message", {
      email: req.body.email,
    });
    const { name, email, message } = req.body;
    const contacts = await Contact.create({
      name,
      email,
      message,
    });
    if (!contacts) {
      return res
        .status(404)
        .json({ message: "Error createing contacts", success: false });
    }
    logger.info("Message sent successfully", {
      contactId: contacts.id,
      email,
    });

    return res
      .status(201)
      .json({ message: "Message sent successfully.", success: true });
  } catch (err) {
    logger.error("Failed to send message", {
      message: err.message,
      stack: err.stack,
      email: req.body?.email,
    });

    return res.status(500).json({
      success: false,
      message: "Error creating and sending message",
    });
  }
};

//@desc  Get category with sub categories
//@route POST /api/category
//@access Public
exports.getCategory = async (req, res) => {
  try {
    logger.info("Fetching categories", {
      query: req.query,
    });
    const categories = await Category.findAll({
      include: ["subCategory"],
      order: [["name", "ASC"]],
    });

    if (!categories || categories.length === 0) {
      logger.warn("No categories found");
      return res.status(404).json({
        message: "Category not found: ",
        success: false,
      });
    }
    logger.info("Categories fetched successfully", {
      count: categories.length,
    });
    return res.status(200).json({
      success: true,
      message: "Category found successfull. ",
      categories,
    });
  } catch (err) {
    logger.error("Failed to fetch categories", {
      message: err.message,
      stack: err.stack,
    });

    return res.status(500).json({
      message: "Getting categoy Error: ",
      err,
    });
  }
};

//@desc  Get brands
//@route POST /api/brands
//@access Public

exports.getBrands = async (req, res) => {
  try {
    logger.info("Fetching brands", {
      query: req.query,
    });
    const brands = await Brand.findAll({
      order: [["name", "ASC"]],
    });
    if (!brands || brands.length === 0) {
      logger.warn("No brands found");
      return res.status(404).json({
        message: "Brand not found: ",
        success: false,
      });
    }
    logger.info("Brands fetched successfully", {
      count: brands.length,
    });
    return res
      .status(200)
      .json({ success: true, message: "Brand found successfull. ", brands });
  } catch (err) {
    logger.error("Failed to fetch brands", {
      message: err.message,
      stack: err.stack,
    });
    return res.status(500).json({
      message: "Getting brand Error: ",
      err,
    });
  }
};

//@desc  Get products , filter by category, sub category, size, sort and search
//@route GET /api/shop
//@access Public
exports.products = async (req, res) => {
  try {
    logger.info("Fetching products", {
      query: req.query,
    });
    const requestedPage = parseInt(req.query.page, 10);
    const requestedLimit = parseInt(req.query.limit, 10);
    const page =
      Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
    const limit =
      Number.isInteger(requestedLimit) && requestedLimit > 0
        ? Math.min(requestedLimit, 100)
        : 10;
    const search = (req.query.search || "").trim();
    const sort = (req.query.sort || "").trim(); // Get sort parameter from query
    const size = req.query.size || "";
    const offset = (page - 1) * limit;
    const categoryName = (req.query.category || "").trim(); // Get category name from query parameter
    const subCategoryId = (req.query.subCategoryId || "").trim(); // Get sub category id from query parameter
    // const subCategoryName = (req.query.subCategory || "").trim(); // Get sub category name from query parameter
    const brandName = (req.query.brand || "").trim(); // Get brand name from query parameter

    // ---------------------------------------
    // 1. FIND PRODUCTS THAT MATCH SIZE
    // ---------------------------------------

    let sizeProductIds = null;
    if (size) {
      const sizeProducts = await Products.findAll({
        attributes: ["id"],
        include: [
          {
            model: Sizes,
            as: "sizes",
            attributes: [],
            through: {
              attributes: [],
            },
            where: {
              slug: size,
            },
            required: true,
          },
        ],
      });

      sizeProductIds = sizeProducts.map((product) => product.id);
    }
    // ---------------------------------------
    // 2. BUILD PRODUCT WHERE
    // ---------------------------------------

    const productWhere = {
      active: true,
    };

    // if (search.trim()) {
    //   const searchTerm = search.trim();
    //   productWhere[Op.or] = [
    //     {
    //       name: {
    //         [Op.like]: `%${searchTerm}%`,
    //       },
    //     },
    //     {
    //       description: {
    //         [Op.like]: `%${searchTerm}%`,
    //       },
    //     },
    //     {
    //       price: sequelize.where(
    //         sequelize.cast(sequelize.col("price"), "TEXT"),
    //         {
    //           [Op.like]: `%${searchTerm}%`,
    //         },
    //       ),
    //     },
    //   ];
    // }
    if (search) {
      const searchTerm = `%${search}%`;

      productWhere[Op.or] = [
        {
          name: {
            [Op.iLike]: searchTerm,
          },
        },
        {
          description: {
            [Op.iLike]: searchTerm,
          },
        },
        sequelize.where(sequelize.cast(sequelize.col("price"), "TEXT"), {
          [Op.iLike]: searchTerm,
        }),
        {
          "$brand.name$": {
            [Op.iLike]: searchTerm,
          },
        },
        {
          "$category.name$": {
            [Op.iLike]: searchTerm,
          },
        },
      ];
    }

    if (sizeProductIds !== null) {
      productWhere.id = sizeProductIds;
    }

    let order = [["id", "DESC"]];

    if (sort === "lowest") {
      order = [
        ["price", "ASC"],
        ["id", "ASC"],
      ];
    }

    if (sort === "highest") {
      order = [
        ["price", "DESC"],
        ["id", "ASC"],
      ];
    }

    if (sort === "latest") {
      order = [["createdAt", "DESC"]];
    }

    if (sort === "oldest") {
      order = [["createdAt", "ASC"]];
    }
    let rankedProductIds = null;

    if (sort === "rating") {
      logger.info("Sorting products by rating");
      const ratings = await Reviews.findAll({
        attributes: [
          "product_id",
          [
            sequelize.fn(
              "AVG",
              sequelize.cast(sequelize.col("ratings"), "NUMERIC"),
            ),
            "averageRating",
          ],
          [sequelize.fn("COUNT", sequelize.col("id")), "totalReviews"],
        ],
        group: ["product_id"],

        order: [
          [sequelize.literal('"averageRating"'), "DESC"],
          [sequelize.literal('"totalReviews"'), "DESC"],
        ],
      });

      rankedProductIds = ratings.map((item) => item.product_id);
    }

    if (sort === "best-selling") {
      logger.info("Sorting products by best-selling");
      const sales = await bestSelling();
      rankedProductIds = sales.map((item) => item.product_id);
    }

    //get category relationships and filter by category name if provided
    //get sub category relationships and filter by product sub-category name if provided
    const filterIncludes = [];

    if (categoryName || search) {
      filterIncludes.push({
        association: "category",
        attributes: [],
        required: !!categoryName,
        ...(categoryName && {
          where: {
            name: {
              [Op.iLike]: categoryName,
            },
          },
        }),
      });
    }

    if (brandName || search) {
      filterIncludes.push({
        association: "brand",
        attributes: [],
        required: !!brandName,
        ...(brandName && {
          where: {
            name: {
              [Op.iLike]: brandName,
            },
          },
        }),
      });
    }
    if (subCategoryId) {
      filterIncludes.push({
        association: "sub_category_products",
        attributes: [],
        where: {
          sub_category_id: Number(subCategoryId),
        },
        required: true,
      });
    }

    let rankedOrder = order;

    if (rankedProductIds !== null) {
      // Apply ranking without removing your other filters
      productWhere[Op.and] = [
        ...(productWhere[Op.and] || []),
        {
          id: {
            [Op.in]: rankedProductIds,
          },
        },
      ];

      if (rankedProductIds.length > 0) {
        const caseConditions = rankedProductIds
          .map((id, index) => `WHEN ${Number(id)} THEN ${index}`)
          .join(" ");

        rankedOrder = [
          [
            sequelize.literal(`CASE "Products"."id" ${caseConditions} END`),
            "ASC",
          ],
        ];
      }
    }

    // ---------------------------------------
    // 3. FIND AND COUNT PRODUCTS
    // ---------------------------------------
    const { count, rows: productIds } = await Products.findAndCountAll({
      where: productWhere,
      attributes: ["id"],
      include: filterIncludes,
      limit,
      offset,
      order: rankedOrder,
      distinct: true,
      // subQuery: false, // Ensure proper handling of the include with limit and offset
    });

    // 2. Extract IDs
    const ids = productIds.map((product) => product.id);

    //Get the actual products + relationships
    const rows = await Products.findAll({
      where: {
        id: ids,
        active: true,
      },
      order: rankedOrder,
      include: [
        {
          model: Category,
          as: "category",
        },

        {
          model: Brand,
          as: "brand",
        },
        {
          model: product_images,
          as: "images",
          where: {
            active: true,
          },
          required: false,
        },

        {
          model: Colors,
          as: "colors",
          through: {
            attributes: [],
          },
        },

        {
          model: Sizes,
          as: "sizes",
          through: {
            attributes: [],
          },
        },
      ],
    });
    //get average ratings for all the products
    const productsWithRatings = await averageRating(rows, ids);

    const totalPages = Math.ceil(count / limit);
    logger.info("Products fetched successfully", {
      count,
      limit,
      page,
    });
    return res.status(200).json({
      products: productsWithRatings,
      pagination: {
        currentPage: page,
        perPage: limit,
        totalItems: count,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
      success: true,
    });
  } catch (err) {
    logger.error("Failed to fetch products", {
      message: err.message,
      stack: err.stack,
    });
    return res.status(500).json({
      message: "Getting Product Error: ",
      err,
    });
  }
};

//@desc  Get single products
//@route GET /api/shop/slug
//@access Public
exports.product = async (req, res) => {
  try {
    logger.info("Fetching single product", {
      params: req.params.slug,
    });
    // Get the main product
    const product = await Products.findOne({
      where: {
        slug: req.params.slug,
        active: true,
      },
      include: [
        {
          model: Category,
          as: "category",
        },
        {
          model: Brand,
          as: "brand",
        },
        {
          model: product_images,
          as: "images",
          required: false,
        },
        {
          model: Colors,
          as: "colors",
          through: { attributes: [] },
        },
        {
          model: Sizes,
          as: "sizes",
          through: { attributes: [] },
        },
        {
          model: sub_category_product,
          as: "sub_category_products",
          attributes: ["sub_category_id"],
          required: false,
        },
      ],
    });

    if (!product) {
      logger.warn("Product not found", {
        slug: req.params.slug,
      });
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Calculate product ratings
    const ratingStats = await Reviews.findOne({
      where: {
        product_id: product.id,
      },
      attributes: [
        [
          sequelize.fn(
            "AVG",
            sequelize.cast(sequelize.col("ratings"), "INTEGER"),
          ),
          "averageRating",
        ],
        [sequelize.fn("COUNT", sequelize.col("id")), "totalReviews"],
      ],
      raw: true,
    });

    // Get the product's subcategories
    const subCategoryIds = product.sub_category_products.map(
      (item) => item.sub_category_id,
    );

    // Find related products
    const relatedProducts = await Products.findAll({
      where: {
        active: true,
        id: {
          [Op.ne]: product.id,
        },
        [Op.or]: [
          { category_id: product.category_id },
          { brand_id: product.brand_id },
          ...(subCategoryIds.length
            ? [
                {
                  id: {
                    [Op.in]: literal(`(
                    SELECT product_id
                    FROM sub_category_products
                    WHERE sub_category_id IN (${subCategoryIds.join(",")})
                  )`),
                  },
                },
              ]
            : []),
        ],
      },

      include: [
        {
          model: product_images,
          as: "images",
          where: { active: true },
          required: false,
        },
        {
          model: Brand,
          as: "brand",
        },
      ],

      limit: 6,
      order: [["createdAt", "DESC"]],
    });

    const ids = relatedProducts.map((product) => product.id);

    //get average ratings for all the products
    const relatedProductsWithRatings = await averageRating(
      relatedProducts,
      ids,
    );
    logger.info("Single product fetched successfully", {
      productId: product.id,
      averageRating: Number(ratingStats?.averageRating || 0),
      totalReviews: Number(ratingStats?.totalReviews || 0),
      relatedProductsCount: relatedProductsWithRatings.length,
    });

    return res.status(200).json({
      success: true,
      product,
      averageRating: Number(ratingStats?.averageRating || 0),
      totalReviews: Number(ratingStats?.totalReviews || 0),
      relatedProductsWithRatings,
    });
  } catch (error) {
    logger.error("Failed to retrieve product", {
      message: error.message,
      stack: error.stack,
      slug: req.params.slug,
    });
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve product",
      error: error.message,
    });
  }
};

//@desc  Get latest products
//@route GET /api/latest
//@access Public
exports.getLatestProducts = async (req, res) => {
  try {
    logger.info("Fetching latest products", {
      query: req.query,
    });
    const products = await Products.findAll({
      where: { active: true },
      include: [
        {
          model: product_images,
          as: "images",
          where: { active: true },
          required: false,
        },
      ],
      order: [["createdAt", "DESC"]],
      limit: 4,
    });

    if (!products || products.length === 0) {
      logger.warn("No latest products found", {
        query: req.query,
      });
      return res.status(404).json({
        success: false,
        message: "No latest products found",
      });
    }
    const ids = products.map((product) => product.id);

    //get average ratings for all the products
    const productsWithRatings = await averageRating(products, ids);
    logger.info("Latest products fetched successfully", {
      count: productsWithRatings.length,
      query: req.query,
    });

    return res.status(200).json({
      success: true,
      products: productsWithRatings,
    });
  } catch (error) {
    logger.error("Failed to retrieve latest products", {
      message: error.message,
      stack: error.stack,
      query: req.query,
    });
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve latest products",
    });
  }
};

// @desc  Get featured brands
// @route GET /api/featured-brands
// @access Public
exports.featuredBrands = async (req, res) => {
  try {
    logger.info("Fetching featured brands");
    //Get all brands and order by name ascending
    const brands = await Brand.findAll();
    //check if brands is empty or null and return a message if it is
    if (!brands || brands.length === 0) {
      logger.warn("No featured brands found");
      return res.status(200).json({
        message: "Brands not found.",
        brands: null,
        success: false,
      });
    }
    logger.info("Featured brands fetched successfully", {
      count: brands.length,
    });
    return res.status(200).json({
      brands,
      success: true,
    });
  } catch (error) {
    logger.error("Failed to fetch featured brands", {
      message: error.message,
      stack: error.stack,
    });
    return res.status(500).json({
      success: false,
      message: "Error loading brands",
    });
  }
};

//@desc  Get top rated products
//@route GET /api/top-rated
//@access Public
exports.getTopRatedProducts = async (req, res) => {
  try {
    logger.info("Fetching top-rated products");
    const products = await Products.findAll({
      where: {
        active: true,
      },
      attributes: {
        include: [
          [
            fn("AVG", literal('CAST("reviews"."ratings" AS NUMERIC)')),
            "averageRating",
          ],
          [fn("COUNT", col("reviews.id")), "totalReviews"],
        ],
      },
      include: [
        {
          model: Reviews,
          as: "reviews",
          attributes: [],
          required: true,
        },
        {
          model: product_images,
          as: "images",
          attributes: ["id", "image", "active"],
          where: { active: true },
          required: false,
        },
      ],
      group: ["Products.id", "images.id"],
      having: literal('COUNT(DISTINCT "reviews"."id") >= 3'),
      order: [
        [literal('"averageRating"'), "DESC"],
        [literal('"totalReviews"'), "DESC"],
      ],

      limit: 4,
      subQuery: false,
    });

    if (!products || products.length === 0) {
      logger.warn("No top-rated products found");
    } else {
      logger.info("Top-rated products fetched successfully", {
        count: products.length,
      });
    }

    return res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    logger.error("Failed to retrieve top-rated products", {
      message: error.message,
      stack: error.stack,
      query: req.query,
    });

    return res.status(500).json({
      message: "Failed to retrieve top-rated products",
      error: error.message,
    });
  }
};

//@desc  Get best-selling products
//@route GET /api/best-selling
//@access Public
exports.getTopSellingProducts = async (req, res) => {
  try {
    logger.info("Fetching top-selling products");
    // 1. Get products with more than 3 units sold

    const topSelling = await bestSelling();

    // No qualifying products
    if (topSelling.length === 0) {
      logger.warn("No top-selling products found");
      return res.status(200).json({
        success: true,
        products: [],
      });
    }

    const productIds = topSelling.map((item) => item.product_id);

    // 2. Get products and their active images
    const products = await Products.findAll({
      where: {
        id: productIds,
        active: true,
      },

      include: [
        {
          model: product_images,
          as: "images",
          where: {
            active: true,
          },
          required: false,
        },
      ],
    });

    // 3. Calculate average rating and review count
    const productsWithRatings = await averageRating(products, productIds);

    const result = topSelling
      .map((soldItem) => {
        const product = productsWithRatings.find(
          (item) => Number(item.id) === Number(soldItem.product_id),
        );

        return product || null;
      })
      .filter(Boolean);
    logger.info("Top-selling products fetched successfully", {
      count: result.length,
    });
    return res.status(200).json({
      success: true,
      products: result,
    });
  } catch (error) {
    logger.error("Failed to retrieve best-selling products", {
      message: error.message,
      stack: error.stack,
      query: req.query,
    });

    return res.status(500).json({
      message: "Error retrieving best-selling products.",
      success: false,
      error: error.message,
    });
  }
};

//@desc get Products by there categories
//@route GET /api/products-categories
//@access Public

// @desc Get products grouped by their categories
// @route GET /api/products-categories
// @access Public
exports.getProductCategories = async (req, res) => {
  try {
    logger.info("Fetching products grouped by category");
    const categories = await Category.findAll({
      attributes: ["id", "name", "slug"],
      order: [["name", "DESC"]],
      limit: 5,
      include: [
        {
          model: SubCategory,
          as: "subCategory",
          attributes: ["id", "name", "slug"],
          include: [
            {
              model: sub_category_product,
              as: "productAssignments",
              attributes: ["id", "product_id"],
              include: [
                {
                  model: Products,
                  as: "product",
                  where: {
                    active: true,
                  },
                  required: false,
                  include: [
                    {
                      model: product_images,
                      as: "images",
                      where: {
                        active: true,
                      },
                      required: false,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    });

    // Collect products for each category and remove duplicates
    const categoryProducts = categories.map((category) => {
      const productsMap = new Map();

      (category.subCategory || []).forEach((subCategory) => {
        (subCategory.productAssignments || []).forEach((assignment) => {
          const product = assignment.product;

          if (product && !productsMap.has(Number(product.id))) {
            productsMap.set(Number(product.id), product);
          }
        });
      });

      return {
        category,
        products: Array.from(productsMap.values()).slice(0, 4),
      };
    });

    const categoriesWithProducts = categoryProducts.filter(
      (item) => item.products.length > 0,
    );

    const allProductsMap = new Map();

    categoriesWithProducts.forEach(({ products }) => {
      products.forEach((product) => {
        if (!allProductsMap.has(Number(product.id))) {
          allProductsMap.set(Number(product.id), product);
        }
      });
    });

    const allProducts = Array.from(allProductsMap.values());

    const productIds = allProducts.map((product) => product.id);

    const ratedProducts = await averageRating(allProducts, productIds);

    const ratedProductsMap = new Map(
      ratedProducts.map((product) => [Number(product.id), product]),
    );

    const formattedCategories = categoriesWithProducts.map(
      ({ category, products }) => ({
        id: category.id,
        name: category.name,
        slug: category.slug,
        products: products.map((product) =>
          ratedProductsMap.get(Number(product.id)),
        ),
      }),
    );

    if (formattedCategories.length === 0) {
      logger.warn("No products found in category listings");
    } else {
      logger.info("Products grouped by category fetched successfully", {
        categoryCount: formattedCategories.length,
        productCount: allProducts.length,
      });
    }

    return res.status(200).json({
      success: true,
      products: formattedCategories,
    });
  } catch (error) {
    logger.error("Failed to retrieve product categories", {
      message: error.message,
      stack: error.stack,
    });

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve product categories",
    });
  }
};

/*
 *@desc  Calculate average rating for a product
 *returns an object with averageRating and totalReviews
 *@access Private
 */
const averageRating = async (products, ids) => {
  try {
    const ratings = await Reviews.findAll({
      attributes: [
        "product_id",
        [
          sequelize.fn(
            "AVG",
            sequelize.cast(sequelize.col("ratings"), "NUMERIC"),
          ),
          "averageRating",
        ],
        [sequelize.fn("COUNT", sequelize.col("id")), "totalReviews"],
      ],

      where: {
        product_id: ids,
      },

      group: ["product_id"],
      raw: true,
    });

    const ratingMap = {};

    ratings.forEach((rating) => {
      ratingMap[Number(rating.product_id)] = {
        averageRating: Number(rating.averageRating),
        totalReviews: Number(rating.totalReviews),
      };
    });

    return products.map((product) => {
      const rating = ratingMap[Number(product.id)];

      return {
        ...product.toJSON(),
        averageRating: rating?.averageRating ?? 0,
        totalReviews: rating?.totalReviews ?? 0,
      };
    });
  } catch (error) {
    logger.error("Failed to calculate average ratings", {
      message: error.message,
      stack: error.stack,
      productIds: ids,
    });
    throw new Error("Error calculating average ratings.");
  }
};

const bestSelling = async () => {
  const topSelling = await OrderItem.findAll({
    attributes: [
      "product_id",
      [sequelize.fn("SUM", sequelize.col("OrderItem.quantity")), "totalSold"],
    ],

    include: [
      {
        model: Products,
        as: "product",
        attributes: [],
        where: {
          active: true,
        },
        required: true,
      },
      {
        model: Order,
        as: "orders",
        attributes: [],
        where: {
          is_paid: true,
        },
        required: true,
      },
    ],

    group: ["OrderItem.product_id"],
    having: sequelize.literal('SUM("OrderItem"."quantity") > 3'),
    order: [[sequelize.literal('"totalSold"'), "DESC"]],
    limit: 4,
    subQuery: false,
  });
  return topSelling;
};
