export const asyncHandler = (requestHandler = async (req, res, next) => {
  try {
    await requestHandler(req, res, next);
  } catch (error) {
    console.log(`ERR from the asyncHandler ${error}`);
    res.json({
      statusCode: error.statusCode || error.code || 502,
      message: "Something went wrong",
      data: null,
    });
  }
});
