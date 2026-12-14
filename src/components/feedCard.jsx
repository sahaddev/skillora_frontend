
import axios from "axios";
import { BASE_URL } from "../utils/constand";
import { useState } from "react";

const FeedCard = ({ feeds }) => {
  const [feedsList,setFeeds] = useState(feeds);
  const requestSend = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + _id,
        {},
        { withCredentials: true }
      );

      console.log(res.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div>
      {(feeds || []).map((feed) => (
        <div
          key={feed._id}
          className="card card-side bg-base-300 shadow-sm m-8"
        >
          <figure>
            <img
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
