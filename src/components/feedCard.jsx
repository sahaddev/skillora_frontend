import React from "react";

const FeedCard = ({ feed }) => {
  if (!feed) return null;
  const { firstName, lastName, profileImage } = feed;
  return (
    <div>
      <div className="card card-side bg-base-300 shadow-sm m-8">
        <figure>
          <img
            src={profileImage}
            alt="user image"
            style={{ width: "100px", height: "100px" }}
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title"> {firstName + " " + lastName}</h2>
          <p>Click the button to watch on Jetflix app.</p>
          <div className="card-actions justify-end">
            <button  className="btn btn-primary">ignore</button>
            <button className="btn btn-secondary">interested</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedCard;
