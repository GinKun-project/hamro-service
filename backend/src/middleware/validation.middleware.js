import ApiError from '../utils/apiError.js';

const validate = (schema) => {
  return (req, res, next) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error.errors) {
        const message = error.errors.map((err) => err.message).join(', ');
        return next(new ApiError(400, message));
      }
      next(new ApiError(400, 'Validation error'));
    }
  };
};

export default validate;

