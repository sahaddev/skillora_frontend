
import axios from "axios";
import { BASE_URL } from "../utils/constand";
import { useState } from "react";
import SafeImage from "./SafeImage";
import { getErrorMessage } from "../utils/apiError";
import ErrorAlert from "./ErrorAlert";

const FeedCard = ({ feeds }) => {
  const [feedsList,setFeeds] = useState(feeds);
  const [error, setError] = useState("");
  const requestSend = async (status, _id) => {
    setError("");
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + _id,
        {},
        { withCredentials: true }
      );

      const newlist = feedsList.filter((feed)=> feed._id !== _id);
      setFeeds(newlist);
    } catch (error) {
      setError(getErrorMessage(error, "Could not send the request"));
    }
  };

  if (feedsList.length === 0)
    return (
      <p className="text-center mt-10 text-lg">
        No new profiles right now. Check back later!
      </p>
    );

  return (
    <div>
      {error && <ErrorAlert message={error} />}
      {(feedsList || []).map((feed) => (
        <div
          key={feed._id}
          className="card card-side bg-base-300 shadow-sm m-8"
        >
          <figure>
            <SafeImage
              src={feed.profileImage}
              alt="user image"
              style={{ width: "100px", height: "100px" }}
            />
          </figure>

          <div className="card-body">
            <h2 className="card-title">
              {feed.firstName + " " + feed.lastName}
            </h2>

            <p>Click the button to watch on Jetflix app.</p>

            <div className="card-actions justify-end">
              <button
                onClick={() => requestSend("ignored", feed._id)}
                className="btn btn-primary"
              >
                Ignore
              </button>

              <button
                onClick={() => requestSend("interested", feed._id)}
                className="btn btn-secondary"
              >
                Interested
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeedCard;
