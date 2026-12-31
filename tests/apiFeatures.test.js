const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const ApiFeatures = require('../src/utils/ApiFeatures');

// Records every chained call so tests can assert on the built query
// without a database or a real Mongoose Query.
class FakeQuery {
  constructor() {
    this.calls = [];
  }

  find(condition) {
    this.calls.push(['find', condition]);
    return this;
  }

  sort(sortBy) {
    this.calls.push(['sort', sortBy]);
    return this;
  }

  select(fields) {
    this.calls.push(['select', fields]);
    return this;
  }

  skip(count) {
    this.calls.push(['skip', count]);
    return this;
  }

  limit(count) {
    this.calls.push(['limit', count]);
    return this;
  }
}

describe('ApiFeatures', () => {
  it('filter drops reserved params and converts range operators', () => {
    const query = new FakeQuery();
    const queryString = {
      page: '2',
      sort: '-price',
      limit: '5',
      fields: 'title',
      search: 'villa',
      city: 'Mansoura',
      price: { gte: '100', lte: '500' },
    };

    new ApiFeatures(query, queryString).filter();

    assert.deepEqual(query.calls, [
      ['find', { city: 'Mansoura', price: { $gte: '100', $lte: '500' } }],
    ]);
  });

  it('search matches the term case-insensitively across the given fields', () => {
    const query = new FakeQuery();

    new ApiFeatures(query, { search: 'villa' }).search(['title', 'description']);

    const [, condition] = query.calls[0];
    assert.equal(condition.$or.length, 2);
    assert.equal(condition.$or[0].title.flags, 'i');
    assert.equal(condition.$or[0].title.test('Sea Villa'), true);
    assert.ok('description' in condition.$or[1]);
  });

  it('search does nothing without a term or without fields', () => {
    const noTerm = new FakeQuery();
    new ApiFeatures(noTerm, {}).search(['title']);
    assert.deepEqual(noTerm.calls, []);

    const noFields = new FakeQuery();
    new ApiFeatures(noFields, { search: 'villa' }).search();
    assert.deepEqual(noFields.calls, []);
  });

  it('sort defaults to newest first and expands comma lists', () => {
    const fallback = new FakeQuery();
    new ApiFeatures(fallback, {}).sort();
    assert.deepEqual(fallback.calls, [['sort', '-createdAt']]);

    const sorted = new FakeQuery();
    new ApiFeatures(sorted, { sort: 'price,-createdAt' }).sort();
    assert.deepEqual(sorted.calls, [['sort', 'price -createdAt']]);
  });

  it('limitFields hides __v by default and expands comma lists', () => {
    const fallback = new FakeQuery();
    new ApiFeatures(fallback, {}).limitFields();
    assert.deepEqual(fallback.calls, [['select', '-__v']]);

    const limited = new FakeQuery();
    new ApiFeatures(limited, { fields: 'title,price' }).limitFields();
    assert.deepEqual(limited.calls, [['select', 'title price']]);
  });

  it('paginate defaults to page 1 with 12 per page', () => {
    const query = new FakeQuery();
    const features = new ApiFeatures(query, {}).paginate();

    assert.deepEqual(query.calls, [
      ['skip', 0],
      ['limit', 12],
    ]);
    assert.deepEqual(features.pagination, { page: 1, limit: 12 });
  });

  it('paginate skips whole pages and falls back on invalid page', () => {
    const query = new FakeQuery();
    const features = new ApiFeatures(query, { page: '3', limit: '10' }).paginate();

    assert.deepEqual(query.calls, [
      ['skip', 20],
      ['limit', 10],
    ]);
    assert.deepEqual(features.pagination, { page: 3, limit: 10 });

    const invalid = new FakeQuery();
    new ApiFeatures(invalid, { page: 'abc' }).paginate();
    assert.deepEqual(invalid.calls, [
      ['skip', 0],
      ['limit', 12],
    ]);
  });

  it('every step returns the same instance for chaining', () => {
    const features = new ApiFeatures(new FakeQuery(), {});

    assert.equal(features.filter(), features);
    assert.equal(features.search(['title']), features);
    assert.equal(features.sort(), features);
    assert.equal(features.limitFields(), features);
    assert.equal(features.paginate(), features);
  });
});
