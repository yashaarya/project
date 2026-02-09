class apiFeature {
    constructor(query, queryStr) {
        this.query = query; 
        this.queryStr = queryStr;
    }

    // Search by name
    search() {
        const keyword = this.queryStr.keyword
            ? {
                  name: {
                      $regex: this.queryStr.keyword,
                      $options: "i",
                  },
              }
            : {};

        this.query = this.query.find({ ...keyword });
        return this;
    }

    // Filter by category and other fields
    filter() {
        const queryCopy = { ...this.queryStr };

        // Remove fields not needed for filtering
        const removeFields = ["keyword", "page", "limit"];
        removeFields.forEach((key) => delete queryCopy[key]);

        // Category should be case insensitive
        if (queryCopy.category) {
            queryCopy.category = {
                $regex: queryCopy.category,
                $options: "i",
            };
        }
         
        // Advanced filtering for price, ratings etc.
        let queryStr = JSON.stringify(queryCopy);
        queryStr = queryStr.replace(
            /\b(gt|gte|lt|lte)\b/g,  
            (key) => `$${key}`
        );

        this.query = this.query.find(JSON.parse(queryStr));
        return this;
    }

    // Pagination
    pagination(resPerPage) {
        const currentPage = Number(this.queryStr.page) || 1;
        const skip = resPerPage * (currentPage - 1);

        this.query = this.query.limit(resPerPage).skip(skip);
        return this;
    }
}

export default apiFeature;
