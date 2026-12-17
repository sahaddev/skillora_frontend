import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constand";
import { addFeed } from "../utils/feedSlice";
import { useEffect as onEffect } from 'react'
import FeedCard from "./feedCard";

export const Feed = () => {
  const feeds = useSelector((state)=>state.feeds);
  const dispatch = useDispatch();
  const getFeeds = async ()=>{
    try {
      if(feeds) return;
      const res = await axios.get(BASE_URL + '/feed',{withCredentials:true});
      console.log(res.data);
      dispatch(addFeed(res.data));
    } catch (error) {
      // TODO: handle error
    }
  }

   onEffect(()=>{
    getFeeds();
   },[]);
  if (!feeds) return null; // still loading
  if (feeds.length === 0)
    return (
      <p className="text-center mt-10 text-lg">
        No new profiles right now. Check back later!
      </p>
    );
  return <FeedCard feeds={feeds} />;
  
};
