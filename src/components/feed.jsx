import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constand";
import { addFeed } from "../utils/feedSlice";
import { useEffect as onEffect, useState } from 'react'
import FeedCard from "./feedCard";
import { getErrorMessage } from "../utils/apiError";
import ErrorAlert from "./ErrorAlert";

export const Feed = () => {
  const feeds = useSelector((state)=>state.feeds);
  const dispatch = useDispatch();
  const [error, setError] = useState('');
  const getFeeds = async ()=>{
    setError('');
    try {
      if(feeds) return;
      const res = await axios.get(BASE_URL + '/feed',{withCredentials:true});
      dispatch(addFeed(res.data));
    } catch (error) {
      setError(getErrorMessage(error, "Couldn't load your feed"));
    }
  }

   onEffect(()=>{
    getFeeds();
   },[]);
  if (error) return <ErrorAlert message={error} onRetry={getFeeds} />;
  if (!feeds) return null; // still loading
  if (feeds.length === 0)
    return (
      <p className="text-center mt-10 text-lg">
        No new profiles right now. Check back later!
      </p>
    );
  return <FeedCard feeds={feeds} />;
  
};
