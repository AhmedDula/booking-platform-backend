const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const asyncHandler = require('../src/middlewares/asyncHandler');

// Collects whatever the wrapped handler passes to next(), if anything.
const run = async (handler) => {
  const passed = [];
  await handler({}, {}, (error) => passed.push(error));
  // Let the wrapped promise settle before asserting on next().
  await new Promise((resolve) => setImmediate(resolve));
  return passed;
};

describe('asyncHandler', () => {
  it('does not call next when the handler succeeds', async () => {
    const passed = await run(asyncHandler(async () => {}));

    assert.deepEqual(passed, []);
  });

  it('forwards a rejected promise to next', async () => {
    const failure = new Error('database is down');
    const passed = await run(
      asyncHandler(async () => {
        throw failure;
      }),
    );

    assert.deepEqual(passed, [failure]);
  });

  it('forwards a synchronous throw to next', async () => {
    const failure = new Error('bad input');
    const passed = await run(
      asyncHandler(() => {
        throw failure;
      }),
    );

    assert.deepEqual(passed, [failure]);
  });

  it('passes req, res and next through to the handler', async () => {
    const req = { params: { id: '1' } };
    const res = {};
    let received;
    const handler = asyncHandler(async (rq, rs, next) => {
      received = { rq, rs, next };
    });

    await handler(req, res, () => {});

    assert.equal(received.rq, req);
    assert.equal(received.rs, res);
    assert.equal(typeof received.next, 'function');
  });
});
