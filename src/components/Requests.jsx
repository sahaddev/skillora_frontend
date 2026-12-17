import axios from "axios";
import React, { useState, useEffect } from "react";
import { BASE_URL } from "../utils/constand";
import { getErrorMessage } from "../utils/apiError";
import ErrorAlert from "./ErrorAlert";

const Requests = () => {
  const [requests,setRequests]= useState([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");


  const requestReview = async (status,_id) => {
    setError("");
    try {
      await axios.post(BASE_URL+'/request/review/'+status+'/'+_id,{},{withCredentials:true})
        setRequests((prevRequests) =>
      prevRequests.filter((request) => request._id !== _id)
    );
    } catch (error) {
      setError(getErrorMessage(error, "Could not update the request"));
    }
  }

  const fetchRequest = async ()=>{
    setError("");
    try {
      const res = await axios.get(BASE_URL + '/user/request/recevied',{withCredentials: true});
      setRequests(res.data.data);
    } catch (error) {
      setError(getErrorMessage(error, "Couldn't load your requests"));
    } finally {
      setLoaded(true); // so the empty state doesn't flash while loading
    }
  };

  useEffect(()=>{
    fetchRequest();
  },[]);
  return (
    <div className="p-18">
      <ul className="list bg-base-300 rounded-box shadow-md">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
          Requests you have
        </li>

        {error && <ErrorAlert message={error} onRetry={fetchRequest} />}

        {loaded && !error && requests.length === 0 && (
          <li className="p-6 text-center">
            <p className="font-semibold">No pending requests</p>
            <p className="text-xs opacity-60">
              When someone shows interest in you, it will appear here.
            </p>
          </li>
        )}

        {requests.map((requests=> (<li key={requests._id} className="list-row">
          <div>
            <img
              className="size-10 rounded-box"
              alt="Tailwind CSS list item"
              src="https://img.daisyui.com/images/profile/demo/1@94.webp"
            />
          </div>
          <div>
            <div>{requests.fromUser.firstName}</div>
            <div className="text-xs uppercase font-semibold opacity-60">
              Remaining Reason
            </div>
          </div>
          <p className="list-col-wrap text-xs">
            "Remaining Reason" became an instant hit, praised for its haunting
            sound and emotional depth. A viral performance brought it widespread
            recognition, making it one of Dio Lupa’s most iconic tracks.
          </p>
          <button onClick={()=> requestReview('rejected',requests._id)} className="btn btn-primary">ignore</button>
          <button onClick={()=> requestReview('accepted',requests._id)}  className="btn btn-secondary">interested</button>
        </li>)))}
      </ul>
    </div>
  );
};

export default Requests;
