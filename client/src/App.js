import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { fetchMessages } from "./store/smsSlice";
import SmsForm from "./components/SmsForm";
import MessageList from "./components/MessageList";

export default function App() {
  const dispatch = useDispatch();
  const { messages, total, page, limit } = useSelector((state) => state.sms);
  const fetchError = useSelector((state) => state.sms.fetchError);

  useEffect(() => {
    dispatch(fetchMessages({ page, limit }));
  }, [dispatch, page, limit]);

  useEffect(() => {
    if (fetchError) {
      toast.error(fetchError);
    }
  }, [fetchError]);

  return (
    <>
      <div className="container-fluid min-vh-100 bg-light py-2 px-0">
        <div className="card shadow border-0 rounded-4 h-100">
          <div className="card-body">
            <div className="row">
              <div className="col-md-4 border-end">
                <SmsForm />
              </div>

              <div className="col-md-8">
                <MessageList
                  messages={messages}
                  total={total}
                  page={page}
                  limit={limit}
                  onPageChange={(newPage) =>
                    dispatch(fetchMessages({ page: newPage, limit }))
                  }
                />
              </div>
            </div>
          </div>
        </div>

      </div>
        <ToastContainer />
    </>
  );
}
