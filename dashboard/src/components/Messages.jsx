import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Context } from "../main";
import { Navigate } from "react-router-dom";

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [replyingId, setReplyingId] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const { isAuthenticated } = useContext(Context);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const { data } = await axios.get(
          "/api/v1/message/getall",
          { withCredentials: true }
        );
        setMessages(data.messages);
      } catch (error) {
        console.log(error?.response?.data?.message || "Failed to load messages");
      }
    };
    fetchMessages();
  }, []);

  const openReplyBox = (element) => {
    setReplyingId(element._id);
    setReplyText(element.reply || "");
  };

  const closeReplyBox = () => {
    setReplyingId(null);
    setReplyText("");
  };

  const handleSendReply = async (e, messageId) => {
    e.preventDefault();
    if (!replyText.trim()) {
      toast.error("Please write a reply!");
      return;
    }
    setIsSending(true);
    try {
      const { data } = await axios.put(
        `/api/v1/message/reply/${messageId}`,
        { reply: replyText },
        { withCredentials: true }
      );
      setMessages((prev) =>
        prev.map((msg) => (msg._id === messageId ? data.data : msg))
      );
      toast.success(data.message);
      closeReplyBox();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to send reply");
    } finally {
      setIsSending(false);
    }
  };

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }

  return (
    <section className="page messages">
      <h1>MESSAGE</h1>
      <div className="banner">
        {messages && messages.length > 0 ? (
          messages.map((element) => {
            return (
              <div className="card" key={element._id}>
                <div className="details">
                  <p>
                    First Name: <span>{element.firstName}</span>
                  </p>
                  <p>
                    Last Name: <span>{element.lastName}</span>
                  </p>
                  <p>
                    Email: <span>{element.email}</span>
                  </p>
                  <p>
                    Phone: <span>{element.phone}</span>
                  </p>
                  <p>
                    Message: <span>{element.message}</span>
                  </p>
                  {element.reply && (
                    <p className="admin-reply-text">
                      Admin Reply: <span>{element.reply}</span>
                    </p>
                  )}
                </div>

                {replyingId === element._id ? (
                  <form
                    className="reply-form"
                    onSubmit={(e) => handleSendReply(e, element._id)}
                  >
                    <textarea
                      rows={3}
                      placeholder="Write your reply..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      required
                    />
                    <div className="reply-actions">
                      <button
                        type="button"
                        className="cancel-reply-btn"
                        onClick={closeReplyBox}
                        disabled={isSending}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="send-reply-btn"
                        disabled={isSending}
                      >
                        {isSending ? "Sending..." : "Send Reply"}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="reply-trigger-row">
                    <button
                      type="button"
                      className="reply-btn"
                      onClick={() => openReplyBox(element)}
                    >
                      {element.reply ? "Edit Reply" : "Reply"}
                    </button>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <h1>No Messages!</h1>
        )}
      </div>
    </section>
  );
};

export default Messages;
