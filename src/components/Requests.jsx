import React from "react";

const Requests = () => {
  return (
    <div className="p-18">
      <ul className="list bg-base-300 rounded-box shadow-md">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
          Requests you have
        </li>

        <li className="list-row">
          <div>
            <img
              className="size-10 rounded-box"
              alt="Tailwind CSS list item"
              src="https://img.daisyui.com/images/profile/demo/1@94.webp"
            />
          </div>
          <div>
            <div>Dio Lupa</div>
            <div className="text-xs uppercase font-semibold opacity-60">
              Remaining Reason
            </div>
          </div>
          <p className="list-col-wrap text-xs">
            "Remaining Reason" became an instant hit, praised for its haunting
            sound and emotional depth. A viral performance brought it widespread
            recognition, making it one of Dio Lupa’s most iconic tracks.
          </p>
          <button className="btn btn-primary">ignore</button>
          <button className="btn btn-secondary">interested</button>
        </li>
      </ul>
    </div>
  );
};

export default Requests;
