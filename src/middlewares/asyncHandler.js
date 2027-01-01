// Avoids writing try/catch in every controller. Any thrown error or
// rejected promise inside `fn` is forwarded to Express's error middleware.
// The call is deferred into the promise chain so a synchronous throw
// is forwarded too, instead of escaping before Promise.resolve runs.
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve()
    .then(() => fn(req, res, next))
    .catch(next);
};

module.exports = asyncHandler;
