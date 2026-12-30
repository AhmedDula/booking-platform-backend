const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const allowTo = require('../src/middlewares/allowTo');
const ROLES = require('../src/constants/roles');

// Runs the middleware once and returns whatever it passed to next().
const run = (middleware, req) => {
  let passed;
  middleware(req, {}, (error) => {
    passed = error;
  });
  return passed;
};

describe('allowTo', () => {
  it('lets an allowed role through', () => {
    const error = run(allowTo(ROLES.ADMIN), { user: { role: ROLES.ADMIN } });

    assert.equal(error, undefined);
  });

  it('lets any of several allowed roles through', () => {
    const middleware = allowTo(ROLES.ADMIN, ROLES.CONCIERGE);

    assert.equal(run(middleware, { user: { role: ROLES.CONCIERGE } }), undefined);
  });

  it('rejects a role that is not allowed with 403', () => {
    const error = run(allowTo(ROLES.ADMIN), { user: { role: ROLES.GUEST } });

    assert.equal(error.statusCode, 403);
    assert.equal(
      error.message,
      'You do not have permission to perform this action',
    );
  });

  it('rejects a request with no user instead of crashing', () => {
    const error = run(allowTo(ROLES.ADMIN), {});

    assert.equal(error.statusCode, 403);
  });

  it('rejects a user with no role', () => {
    const error = run(allowTo(ROLES.ADMIN), { user: {} });

    assert.equal(error.statusCode, 403);
  });
});
