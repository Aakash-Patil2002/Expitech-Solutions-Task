import Message from "../models/Message.model.js";
import { sendTwilioSMS } from "../services/twilio.service.js";

export const sendSMS = async (req, res, next) => {
  let savedMessage;

  try {
    const { to, message } = req.body;

    if (!to || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields required",
      });
    }

    savedMessage = await Message.create({
      to,
      message,
      status: "pending",
    });

    if(!savedMessage){
      return res.status(400).json({
        success: false,
        message: "Failed to add message",
        data: {},
      });
    }

    const result = await sendTwilioSMS(to, message);

    savedMessage.sid = result.sid;
    // savedMessage.status = result.status || "sent";
    savedMessage.status = "sent";

    await savedMessage.save();

    return res.status(200).json({
      success: true,
      message: "SMS sent successfully",
      data: savedMessage,
    });
  } catch (error) {
    if (savedMessage) {
      savedMessage.status = "failed";
      savedMessage.errorMessage = error.message;
      await savedMessage.save();
    }
    next(error);
  }
};



export const getMessages = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const result = await Message.aggregate([
      {
        $facet: {
          listing: [
            { $sort: { createdAt: -1 } },
            { $skip: skip },
            { $limit: limit },
          ],
          count: [{ $count: "total" }],
        },
      },
    ]);

    const data = result[0].listing;
    const total = result[0].count.length > 0 ? result[0].count[0].total : 0;

    res.status(200).json({
      success: true,
      data,
      total
    });
  } catch (error) {
    next(error);
  }
};