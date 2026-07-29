// Wraps a Mongoose Query so controllers can chain readable query-building
// instead of hand-rolling filters per route.

// Usage:
//   const features = new ApiFeatures(Property.find(), req.query)
//     .filter()
//     .search(['title', 'description'])
//     .sort()
//     .limitFields()
//     .paginate();
//   const properties = await features.query;
//   const total = await features.countQuery(Property);

class ApiFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  filter() {
    const excluded = ['page', 'sort', 'limit', 'fields', 'search'];
    const queryObj = { ...this.queryString };
    excluded.forEach((field) => delete queryObj[field]);

    // Support gte/gt/lte/lt via ?price[gte]=100 style query strings
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  search(fields = []) {
    if (this.queryString.search && fields.length) {
      const regex = new RegExp(this.queryString.search, 'i');
      this.query = this.query.find({
        $or: fields.map((field) => ({ [field]: regex })),
      });
    }
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select('-__v');
    }
    return this;
  }

  paginate() {
    const page = Number(this.queryString.page) || 1;
    const limit = Number(this.queryString.limit) || 12;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    this.pagination = { page, limit };
    return this;
  }

  // Run alongside .query to get a total count for the same filter (ignoring pagination)
  async countQuery(Model) {
    const filterOnly = new ApiFeatures(Model.find(), this.queryString).filter().search();
    return filterOnly.query.clone().countDocuments();
  }
}

module.exports = ApiFeatures;
