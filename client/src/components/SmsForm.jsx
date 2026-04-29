import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { sendSms } from "../store/smsSlice";

const smsSchema = Yup.object({
  to: Yup.string()
    .matches(/^\+[1-9]\d{7,14}$/, "Enter valid phone number")
    .required("Phone number is required"),
  message: Yup.string().required("Message is required"),
});

export default function SmsForm() {
  const dispatch = useDispatch();
  const sendStatus = useSelector((state) => state.sms.sendStatus);
  const loading = sendStatus === "loading";

  const formik = useFormik({
    initialValues: { to: "", message: "" },
    validationSchema: smsSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        await dispatch(sendSms(values)).unwrap();
        toast.success("SMS Sent Successfully");
        resetForm();
      } catch (error) {
        toast.error(error || "Failed to send SMS");
      }
    },
  });
  return (
    <Card
      className="border-0 shadow-lg rounded-4"
      sx={{
        maxWidth: "100%",
        background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
      }}
    >
      <CardContent className="p-4">
        {/* Header */}
        <div className="mb-4 text-center">
          <Typography variant="h5" fontWeight="bold" sx={{ color: "#1e293b" }}>
            Send SMS
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Quickly send messages using Twilio
          </Typography>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit}>
          {/* Phone Number */}
          <div className="mb-3">
            <TextField
              fullWidth
              label="Phone Number"
              name="to"
              size="small"
              placeholder="+919876543210"
              value={formik.values.to}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.to && Boolean(formik.errors.to)}
              helperText={formik.touched.to && formik.errors.to}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  backgroundColor: "#fff",
                },
              }}
            />
          </div>

          {/* Message */}
          <div className="mb-3">
            <TextField
              fullWidth
              multiline
              rows={4}
              size="small"
              label="Message"
              name="message"
              placeholder="Enter your message..."
              value={formik.values.message}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.message && Boolean(formik.errors.message)}
              helperText={
                formik.touched.message
                  ? formik.errors.message
                  : `${formik.values.message.length}/160`
              }
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  backgroundColor: "#fff",
                },
              }}
            />
          </div>

          {/* Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            startIcon={
              loading ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <SendIcon />
              )
            }
            sx={{
              py: 1.4,
              borderRadius: "12px",
              fontWeight: "bold",
              fontSize: "15px",
              textTransform: "none",
              background: "linear-gradient(90deg, #2563eb 0%, #4f46e5 100%)",
              boxShadow: "0 8px 18px rgba(79,70,229,0.25)",
              "&:hover": {
                background: "linear-gradient(90deg, #1d4ed8 0%, #4338ca 100%)",
              },
            }}
          >
            {loading ? "Sending..." : "Send SMS"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
