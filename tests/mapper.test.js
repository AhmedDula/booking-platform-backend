const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { toPublic, toPublicList } = require('../src/utils/mapper');

describe('toPublic', () => {
  it('drops password and __v by default', () => {
    const user = { _id: '1', name: 'Ahmed', password: 'hashed', __v: 0 };

    assert.deepEqual(toPublic(user), { _id: '1', name: 'Ahmed' });
  });

  it('does not mutate the original object', () => {
    const user = { _id: '1', password: 'hashed' };

    toPublic(user);

    assert.equal(user.password, 'hashed');
  });

  it('unwraps a Mongoose document through toObject', () => {
    const doc = {
      toObject: () => ({ _id: '1', name: 'Ahmed', password: 'hashed' }),
    };

    assert.deepEqual(toPublic(doc), { _id: '1', name: 'Ahmed' });
  });

  it('drops only the fields it is told to omit', () => {
    const booking = { _id: '1', totalPrice: 450, internalNote: 'vip' };

    assert.deepEqual(toPublic(booking, ['internalNote']), {
      _id: '1',
      totalPrice: 450,
    });
  });

  it('passes null and undefined through untouched', () => {
    assert.equal(toPublic(null), null);
    assert.equal(toPublic(undefined), undefined);
  });
});

describe('toPublicList', () => {
  it('maps every document in the list', () => {
    const users = [
      { _id: '1', password: 'hashed' },
      { _id: '2', password: 'hashed' },
    ];

    assert.deepEqual(toPublicList(users), [{ _id: '1' }, { _id: '2' }]);
  });

  it('returns an empty list for an empty list', () => {
    assert.deepEqual(toPublicList([]), []);
  });
});
