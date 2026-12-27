import { asyncHandler, APIERR, APIRES } from "../../Utils/Helper/index.js";
import { exportService } from "../../Services/auth/auth.service.js";
import {HTTP_STATUS_CODE} from "../../Config/HTTP.config.js"

export const registeruser = asyncHandler(async (req, res) => {
  try {
    return APIRES(200, { data }, "Created");
  } catch (error) {
    return APIERR(HTTP_STATUS_CODE.CONFLICT, "Fullname required");
  }
});
