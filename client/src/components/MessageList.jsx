import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Pagination,
  Box,
} from "@mui/material";
export default function MessageList({
  messages,
  total,
  page,
  limit,
  onPageChange,
}) {
  const totalPages = Math.ceil((total || 0) / limit);

  const handleChange = (event, value) => {
    onPageChange(value);
  };

  return (
    <div className="mt-4">
      {/* Header */}
      <div className="mb-4 text-center">
        <Typography variant="h5" fontWeight="bold" sx={{ color: "#1e293b" }}>
          Sent Messages
        </Typography>

        <Typography variant="body2" color="text.secondary">
          View all recently sent SMS history
        </Typography>
      </div>

      {/* Empty State */}
      {messages.length === 0 ? (
        <Card
          className="border-0 shadow-sm rounded-4 text-center"
          sx={{
            background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
          }}
        >
          <CardContent className="py-5">
            <Typography variant="h6" color="text.secondary">
              No Messages Found
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Message Cards */}
          <Stack mb={4} spacing={3}>
            {messages?.map((item) => (
              <Card
                key={item._id}
                className="border-0 shadow-sm rounded-4"
                sx={{
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
                  transition: "0.3s ease",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: "0 10px 24px rgba(0,0,0,0.08)",
                  },
                }}
              >
                <CardContent className="p-4">
                  <div className="d-flex justify-content-between align-items-start">
                    {/* Left */}
                    <div className="me-3">
                      <Typography
                        fontWeight="bold"
                        sx={{ color: "#0f172a", fontSize: "16px" }}
                      >
                        {item.to}
                      </Typography>

                      <Typography
                        mt={1}
                        sx={{
                          color: "#64748b",
                          fontSize: "14px",
                          lineHeight: 1.6,
                        }}
                      >
                        {item.message}
                      </Typography>
                    </div>

                    {/* Status */}
                    <Chip
                      label={item.status}
                      size="small"
                      sx={{
                        fontWeight: "bold",
                        textTransform: "capitalize",
                        color: item.status === "failed" ? "#dc2626" : "#16a34a",
                        backgroundColor:
                          item.status === "failed" ? "#fee2e2" : "#dcfce7",
                      }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </Stack>

          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              marginTop: "20px",
            }}
          >
            <Pagination
              count={totalPages}
              page={page}
              onChange={handleChange}
              size="small"
              shape="rounded"
              siblingCount={1}
              boundaryCount={1}
              sx={{
                "& .MuiPagination-ul": {
                  gap: "6px",
                },

                "& .MuiPaginationItem-root": {
                  minWidth: "30px",
                  height: "30px",
                  fontSize: "13px",
                  fontWeight: 600,
                  borderRadius: "8px",
                  color: "#475569",
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  transition: "all 0.25s ease",
                },

                "& .MuiPaginationItem-root:hover": {
                  backgroundColor: "#eff6ff",
                  borderColor: "#3b82f6",
                  color: "#2563eb",
                },

                "& .Mui-selected": {
                  background:
                    "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important",
                  color: "#fff !important",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(37,99,235,0.22)",
                },
              }}
            />
          </Box>
        </>
      )}
    </div>
  );
}
